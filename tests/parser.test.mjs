import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const code = readFileSync(new URL('app.js',root),'utf8');
const sandbox = { localStorage:{getItem:()=>null}, document:{addEventListener:()=>{}}, console,
  fetch:()=>{throw Error('Parser must never access network');} };
vm.createContext(sandbox);
vm.runInContext(code,sandbox);
const parse = csv => sandbox.normalizeTrades(sandbox.parseCsvRows(csv));
let passed=0;
function test(name,fn){fn();passed++;console.log(`PASS ${name}`);}
function roundtrip(header,buy,sell,expected=18){const t=parse(`${header}\n${buy}\n${sell}`);assert.equal(t.length,1);assert.equal(t[0].netPnl,expected);assert.equal(t[0].quantity,2);}
test('IBKR Activity sections, signed commissions and metadata',()=>roundtrip('Statement,Header,Field,Value\nStatement,Data,Title,Activity\nTrades,Header,Symbol,Date/Time,Quantity,T. Price,Comm/Fee','Trades,Data,AAPL,"2026-01-01, 10:00:00",2,100,-1','Trades,Data,AAPL,"2026-01-02, 10:00:00",-2,110,-1'));
test('IBKR Flex',()=>roundtrip('Symbol,DateTime,Buy/Sell,Quantity,TradePrice,IBCommission','AAPL,20260101;100000,BUY,2,100,-1','AAPL,20260102;100000,SELL,2,110,-1'));
test('Futu Chinese',()=>roundtrip('\uFEFF股票代码,买卖方向,成交时间,成交数量,成交价格,手续费','AAPL,买入,2026/01/01 10:00:00,2,100,1','AAPL,卖出,2026/01/02 10:00:00,2,110,1'));
test('Moomoo English',()=>roundtrip('Code,Side,Trade Time,Qty,Price,Commission','AAPL,Buy,2026-01-01 10:00:00,2,100,1','AAPL,Sell,2026-01-02 10:00:00,2,110,1'));
test('Tiger Chinese',()=>roundtrip('证券代码,方向,交易时间,数量,成交价,佣金','AAPL,买,2026-01-01 10:00:00,2,100,1','AAPL,卖,2026-01-02 10:00:00,2,110,1'));
test('Binance spot',()=>roundtrip('Date(UTC),Pair,Side,Price,Executed,Fee','2026-01-01 10:00:00,BTCUSDT,BUY,100,2,1','2026-01-02 10:00:00,BTCUSDT,SELL,110,2,1'));
test('Binance futures realized zero is retained',()=>{const t=parse('Time,Symbol,Side,Price,Quantity,Realized Profit,Commission\n1767261600000,BTCUSDT,SELL,110,2,0,1');assert.equal(t[0].netPnl,-1);});
test('OKX signed fee',()=>roundtrip('instId,side,fillTime,fillPx,fillSz,fee','BTC-USDT,buy,1767261600000,100,2,-1','BTC-USDT,sell,1767348000000,110,2,-1'));
test('Bybit Closed P&L already net',()=>{const t=parse('Contracts,Side,Qty,Entry Price,Exit Price,Closed P&L,Opening Fee,Closing Fee,Created Time,Updated Time\nBTCUSDT,Buy,2,100,110,18,1,1,2026-01-01 10:00:00,2026-01-02 10:00:00');assert.equal(t[0].netPnl,18);assert.equal(t[0].fee,2);});
test('Bybit executions',()=>roundtrip('Symbol,Side,ExecTime,ExecPrice,ExecQty,ExecFee','BTCUSDT,Buy,1767261600000,100,2,1','BTCUSDT,Sell,1767348000000,110,2,1'));
for(const [file,count] of [['us_stocks_sample.csv',24],['crypto_trades_sample.csv',20]]) test(file,()=>{
 const csv=readFileSync(new URL('sample-data/'+file,root),'utf8'); const t=parse(csv);assert.equal(t.length,count);
 const lines=csv.trim().split(/\r?\n/).slice(1);const expected=lines.reduce((s,line)=>{const a=line.split(',');return s+Number(a[7])-Math.abs(Number(a[8]));},0);
 assert.ok(Math.abs(t.reduce((s,x)=>s+x.netPnl,0)-expected)<1e-8);
});
test('quoted comma, escaped quote and multiline notes',()=>{const t=parse('symbol,entry_time,quantity,pnl,fee,notes\nAAPL,2026-01-01,2,"1,000",(2),"a,""b""\nc"');assert.equal(t[0].netPnl,998);assert.equal(t[0].notes,'a,"b"\nc');});
test('partial FIFO closes allocate fees',()=>{const t=parse('Symbol,Side,Time,Price,Qty,Fee\nA,BUY,2026-01-01,100,4,4\nA,SELL,2026-01-02,110,2,2\nA,SELL,2026-01-03,120,2,2');assert.equal(t.length,2);assert.equal(t.reduce((s,x)=>s+x.netPnl,0),52);});
test('bad timestamps and unmatched inventory excluded',()=>{assert.equal(parse('Symbol,Side,Time,Price,Qty\nA,BUY,invalid,100,2\nA,BUY,2026-01-01,100,2').length,0);});
test('base asset fee converted at fill price',()=>roundtrip('Date(UTC),Pair,Side,Price,Executed,Fee','2026-01-01 10:00:00,BTCUSDT,BUY,100,2BTC,0.01BTC','2026-01-02 10:00:00,BTCUSDT,SELL,110,2BTC,1USDT'));
test('third currency fee is rejected instead of mispriced',()=>assert.throws(()=>parse('Date(UTC),Pair,Side,Price,Executed,Fee\n2026-01-01 10:00:00,BTCUSDT,BUY,100,2,1BNB')));
test('explicit UTC timestamps preserved',()=>assert.equal(parse('Date(UTC),Symbol,Qty,Pnl\n2026-01-01 10:00:00,A,1,1')[0].entryDate.toISOString(),'2026-01-01T10:00:00.000Z'));
test('IBKR realized P&L is already net',()=>assert.equal(parse('Symbol,DateTime,Quantity,TradePrice,IBCommission,FifoPnlRealized\nA,20260102;100000,-2,110,-1,18')[0].netPnl,18));
test('semicolon and traditional Chinese',()=>roundtrip('股票代碼;買賣方向;成交時間;成交數量;成交價格;手續費','A;買入;2026-01-01;2;100;1','A;賣出;2026-01-02;2;110;1'));
test('MT4 closed CSV: signed commission, swap and non-trade rows',()=>{
 const t=parse('Ticket,Open Time,Type,Size,Item,Price,Close Time,Close Price,Commission,Swap,Profit\n1,2026.01.01 10:00,buy,1,EURUSD,1.1,2026.01.02 10:00,1.2,-3,-2,100\n2,2026.01.01 10:00,balance,0,,0,2026.01.02 10:00,0,0,0,500\n3,2026.01.01 10:00,sell,1,EURUSD,1.1,,,0,0,50');
 assert.equal(t.length,1); assert.equal(t[0].netPnl,95); assert.equal(t[0].grossPnl,98); assert.equal(t[0].fee,3); assert.equal(t[0].holdMinutes,1440);
});
test('MT5 TSV duplicate columns, zero profit, swap, credit and rebates',()=>{
 const t=parse('Time\tPosition\tSymbol\tType\tVolume\tPrice\tTime\tPrice\tCommission\tSwap\tProfit\n2026.01.01 10:00\t1\tXAUUSD\tsell\t2\t2000\t2026.01.02 10:00\t1990\t-4\t3\t20\n2026.01.01 11:00\t2\tEURUSD\tbuy\t1\t1\t2026.01.02 11:00\t1\t1\t-2\t0\n2026.01.01\t3\tEURUSD\tswap\t1\t1\t2026.01.02\t1\t0\t0\t-2\n2026.01.01\t4\tEURUSD\tcredit\t1\t1\t2026.01.02\t1\t0\t0\t500');
 assert.equal(t.length,2); assert.equal(t[0].side,'SHORT'); assert.equal(t[0].exitPrice,1990); assert.equal(t[0].netPnl,19); assert.equal(t[1].netPnl,-1); assert.equal(t[1].fee,-1);
});
const tableRow = cells => '<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>';
test('MT4 HTML statement is inert and excludes open trades',()=>{
 const header=['Ticket','Open Time','Type','Size','Item','Price','S / L','T / P','Close Time','Price','Commission','Taxes','Swap','Profit'];
 const row=['1','2026.01.01 10:00','buy','1','<b>EURUSD</b>','1.1','0','0','2026.01.02 10:00','1.2','-3','0','-2','1&nbsp;000'];
 const t=parse('<html><script>throw Error("must not execute")</script><table>'+tableRow(['Closed Transactions:'])+tableRow(header)+tableRow(row)+tableRow(['Open Trades:'])+tableRow(header)+tableRow(row)+'</table></html>');
 assert.equal(t.length,1); assert.equal(t[0].symbol,'EURUSD'); assert.equal(t[0].netPnl,995);
});
test('MT5 HTML positions and entity decoding',()=>{
 const t=parse('<table>'+tableRow(['Positions'])+tableRow(['Time','Position','Symbol','Type','Volume','Price','Time','Price','Commission','Swap','Profit'])+tableRow(['2026.01.01','1','EUR&#85;SD','sell','1','2','2026.01.02','1','-2','1','10'])+tableRow(['Orders'])+tableRow(['ignored'])+'</table>');
 assert.equal(t.length,1); assert.equal(t[0].netPnl,9); assert.equal(t[0].symbol,'EURUSD');
});
test('TradingView pairs reversed rows without counting entry/cumulative profit',()=>{
 const t=parse('Trade #,Type,Signal,Date/Time,Price USD,Contracts,Profit USD,Cum. Profit USD\n1,Exit long,Close,2026-01-02,110,2,18,500\n1,Entry long,Buy,2026-01-01,100,2,18,500\n2,Entry short,Sell,2026-01-03,110,2,0,500');
 assert.equal(t.length,1); assert.equal(t[0].netPnl,18); assert.equal(t[0].entryPrice,100); assert.equal(t[0].holdMinutes,1440);
});
test('TradingView exit-only USDT, zero pnl and short direction',()=>{
 const t=parse('Trade #,Type,Signal,Date/Time,Price USDT,Size,Profit USDT\n1,Exit short,Close,2026-01-02,100,2,0');
 assert.equal(t.length,1); assert.equal(t[0].netPnl,0); assert.equal(t[0].side,'SHORT');
});
test('TradingView Paper Trading realized P&L is already net',()=>{
 const t=parse('Symbol,Side,Time,Price,Qty,Realized P&L,Commission\nBTCUSDT,Sell,2026-01-02,110,2,18,2');
 assert.equal(t.length,1); assert.equal(t[0].netPnl,18);
});
console.log(`${passed}/${passed} tests passed (100%)`);
