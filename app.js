/* TradePulse AI — Core Local Analytics, Behavioral Pathology & Coaching Engine */

const I18N = {
  zh: {
    brandSub: "本地隐私 · AI 交易复盘与情绪体检",
    privacyPill: "🔒 100% 浏览器本地解析，交割单永不上传",
    upgradePro: "升级 Pro",
    heroTitle: "找出让你亏钱的“情绪税”，把每一次复盘变成稳定盈利",
    heroDesc:
      "拖入美股券商（IBKR / 富途 / 老虎 / Robinhood）或加密货币交易所（Binance / OKX / Bybit）交割单 CSV，3 秒识别报复性交易、死扛亏损、情绪加仓与时间黑洞。",
    dropTitle: "拖拽 CSV 交割单到此处，或点击上传",
    dropHint: "自动识别 IBKR、富途/Moomoo、老虎、Binance、OKX、Bybit、MT4/MT5 CSV/TSV/HTML、TradingView CSV",
    chooseCsv: "选择本地 CSV",
    loadUsSample: "载入美股/ETF 示例",
    loadCryptoSample: "载入加密货币示例",
    copyShare: "复制社媒分享文案",
    sharePrivacy: "隐私脱敏 (隐藏金额)",
    exportShareCard: "导出体检长图 (.png)",
    shareExported: "分享长图已生成，下载已开始",
    shareExportFailed: "图片导出失败，请重试",
    exportMd: "导出复盘报告 (.md)",
    kpiNetPnl: "净盈亏 (Net PnL)",
    kpiWinRate: "胜率 (Win Rate)",
    kpiProfitFactor: "盈亏比因子 (Profit Factor)",
    kpiExpectancy: "单笔期望收益",
    kpiMaxDD: "最大回撤 (Max DD)",
    kpiScore: "交易纪律健康分",
    whatIfTag: "AI 纪律模拟器 · What-If",
    actualPnlLabel: "实际净收益",
    disciplinedPnlLabel: "管住情绪后收益",
    equityChartTitle: "资金净值曲线对比（实际 vs 纪律模拟）",
    equityChartSub: "实线为实际累计净盈亏，虚线为剔除报复性交易与情绪加仓后的模拟净值",
    legendActual: "实际净值",
    legendSim: "纪律模拟",
    weekdayChartTitle: "星期盈亏分布（时间黑洞扫描）",
    weekdayChartSub: "快速定位你最容易亏钱的交易日",
    diagTitle: "6 大交易情绪与行为偏差体检",
    diagSub: "基于成交时间戳、持仓时长、连续盈亏与仓位波动自动检测",
    coachTitle: "AI 复盘教练行动处方",
    coachSub: "本地即时生成；也可接入兼容 OpenAI 的 API 获取深度心理诊断",
    llmConfigBtn: "接入 LLM API",
    apiBaseLabel: "API Base URL（兼容 OpenAI / DeepSeek / OpenRouter）",
    apiModelLabel: "Model",
    apiKeyLabel: "API Key（仅保存在当前页面内存）",
    runLlmBtn: "生成 LLM 深度教练报告",
    symbolTitle: "标的绩效排行榜",
    symbolSub: "看清哪些品种在帮你赚钱，哪些在持续抽血",
    logTitle: "交割单明细与情绪标签",
    logSub: "自动标记疑似报复性交易、情绪加仓与死扛亏损单",
    filterAll: "全部",
    filterFlagged: "仅看情绪异常单",
    filterLoss: "仅看亏损单",
    filterWin: "仅看盈利单",
    disclaimer:
      "免责声明：TradePulse AI 仅提供历史交易数据统计、复盘可视化与行为模式分析工具，不构成任何证券或加密资产的投资建议。",
    pricingTitle: "升级 TradePulse AI Pro",
    pricingSub: "少犯一次情绪化大亏，就能赚回十年会员费",
    tierFree: "Free 免费版",
    tierPro: "Pro 订阅版",
    tierLifetime: "早鸟终身买断（限量 50 席）",
    popularTag: "最受欢迎",
    f1: "单次最多分析 100 笔交易",
    f2: "基础胜率与净值曲线",
    f3: "100% 本地隐私解析",
    p1: "无限交易笔数 + 多账户聚合",
    p2: "全部 6 大情绪体检 + What-If 模拟",
    p3: "内置 AI 深度复盘教练（无需自备 Key）",
    p4: "云端历史周报追踪 & 高清分享长图",
    l1: "一次付费，永久解锁 Pro 全部权益",
    l2: "优先体验新券商适配器 & 量化信号",
    l3: "适合冷启动阶段快速锁定种子会员",
    currentPlan: "当前版本",
    startPro: "绑定收款链接后启用",
    claimEarly: "抢占早鸟名额",
    weekdays: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
    sevHigh: "高风险",
    sevMed: "需警惕",
    sevOk: "纪律良好",
    thSymbol: "标的",
    thTrades: "笔数",
    thWinRate: "胜率",
    thNetPnl: "净盈亏",
    thFee: "手续费",
    thTime: "开仓时间",
    thSide: "方向",
    thHold: "持仓时长",
    thSize: "成交额",
    thFlags: "行为标签",
    tagRevenge: "报复性交易",
    tagTilt: "情绪加仓",
    tagHold: "死扛亏损",
    tagClean: "纪律正常",
    toastCopied: "社媒复盘分享文案已复制到剪贴板！",
    toastExported: "Markdown 复盘报告已导出！",
    toastParseError: "CSV 解析失败，请检查文件是否包含 symbol（或股票代码）和 pnl（或买卖价）字段。",
    proActiveBadge: "✨ Pro 已激活",
    licenseBoxTitle: "已有 Pro 激活码？输入立即解锁全部功能（无需登录）",
    activateBtn: "立即激活",
    deactivateBtn: "切回免费版",
    unlockProBtn: "🔓 解锁 Pro 查看完整诊断",
    proLockDiagTitle: "Pro 会员深度情绪体检",
    proLockDiagSub: "包含处置效应、过度交易日、时间黑洞与手续费磨损",
    proLockCoachTitle: "Pro 专属 AI 行动处方",
    proLockCoachSub: "自动生成下周风控铁律 + 支持接入自定义大模型深度复盘",
  },
  en: {
    brandSub: "Local-First · AI Trade Journal & Behavioral Audit",
    privacyPill: "🔒 100% Local Browser Parsing — Trades Never Leave Your Device",
    upgradePro: "Upgrade Pro",
    heroTitle: "Uncover the Hidden 'Emotional Tax' Draining Your Trading Account",
    heroDesc:
      "Drop your US broker (IBKR / Futu / Tiger / Robinhood) or Crypto exchange (Binance / OKX / Bybit) CSV to detect revenge trading, tilt sizing, holding losers, and toxic time windows in 3 seconds.",
    dropTitle: "Drag & drop your trade CSV here, or click to upload",
    dropHint: "Auto-detects IBKR, Futu/Moomoo, Tiger, Binance, OKX, Bybit, MT4/MT5 CSV/TSV/HTML, TradingView and standard CSV",
    chooseCsv: "Choose Local CSV",
    loadUsSample: "Load US Stocks / ETF Sample",
    loadCryptoSample: "Load Crypto Sample",
    copyShare: "Copy Social Share Post",
    sharePrivacy: "Privacy Mode (Hide $)",
    exportShareCard: "Export Share Card (.png)",
    shareExported: "Share card ready ? download started",
    shareExportFailed: "Image export failed. Please try again.",
    exportMd: "Export Report (.md)",
    kpiNetPnl: "Net PnL",
    kpiWinRate: "Win Rate",
    kpiProfitFactor: "Profit Factor",
    kpiExpectancy: "Expectancy / Trade",
    kpiMaxDD: "Max Drawdown",
    kpiScore: "Discipline Score",
    whatIfTag: "AI Discipline Simulator · What-If",
    actualPnlLabel: "Actual Net PnL",
    disciplinedPnlLabel: "Disciplined PnL",
    equityChartTitle: "Equity Curve Comparison (Actual vs. Disciplined)",
    equityChartSub: "Solid line = actual net PnL; dashed line = simulated PnL excluding revenge & tilt-oversized trades",
    legendActual: "Actual Equity",
    legendSim: "Disciplined Sim",
    weekdayChartTitle: "PnL by Day of Week (Toxic Window Scan)",
    weekdayChartSub: "Spot which trading days quietly bleed your edge",
    diagTitle: "6 Behavioral & Emotional Pathology Audits",
    diagSub: "Automatically inferred from timestamps, hold durations, loss streaks, and notional sizing",
    coachTitle: "AI Trading Coach Action Prescription",
    coachSub: "Instant local diagnosis; optionally connect any OpenAI-compatible API for deep coaching",
    llmConfigBtn: "Connect LLM API",
    apiBaseLabel: "API Base URL (OpenAI / DeepSeek / OpenRouter Compatible)",
    apiModelLabel: "Model",
    apiKeyLabel: "API Key (kept in memory only)",
    runLlmBtn: "Generate Live LLM Coaching",
    symbolTitle: "Symbol Performance Leaderboard",
    symbolSub: "See which tickers generate alpha vs. quietly drain your account",
    logTitle: "Annotated Trade Log & Behavioral Flags",
    logSub: "Automatically tags suspected revenge entries, tilt sizing spikes, and held losers",
    filterAll: "All",
    filterFlagged: "Flagged Only",
    filterLoss: "Losses Only",
    filterWin: "Wins Only",
    disclaimer:
      "Disclaimer: TradePulse AI provides historical trade statistics, review visualization, and behavioral analytics only. Nothing here constitutes financial or investment advice.",
    pricingTitle: "Upgrade to TradePulse AI Pro",
    pricingSub: "Preventing a single tilt loss pays for 10 years of subscription",
    tierFree: "Free",
    tierPro: "Pro Subscription",
    tierLifetime: "Early-Bird Lifetime (50 Seats)",
    popularTag: "Most Popular",
    f1: "Up to 100 trades per import",
    f2: "Core KPIs & equity curve",
    f3: "100% local browser privacy",
    p1: "Unlimited trades & multi-account sync",
    p2: "All 6 behavioral audits + What-If simulator",
    p3: "Built-in AI Deep Coach (no API key needed)",
    p4: "Weekly cloud progress tracking & share cards",
    l1: "One-time payment, lifetime Pro access",
    l2: "Priority broker adapters & quant signals",
    l3: "Early supporter founding member rate",
    currentPlan: "Current Plan",
    startPro: "Enable Checkout Link",
    claimEarly: "Claim Early-Bird Seat",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    sevHigh: "High Risk",
    sevMed: "Watch",
    sevOk: "Healthy",
    thSymbol: "Symbol",
    thTrades: "Trades",
    thWinRate: "Win Rate",
    thNetPnl: "Net PnL",
    thFee: "Fees",
    thTime: "Entry Time",
    thSide: "Side",
    thHold: "Hold Time",
    thSize: "Notional",
    thFlags: "Behavioral Tags",
    tagRevenge: "Revenge",
    tagTilt: "Tilt Size",
    tagHold: "Held Loser",
    tagClean: "Disciplined",
    toastCopied: "Shareable post copied to clipboard!",
    toastExported: "Markdown review report exported!",
    toastParseError: "Failed to parse CSV. Ensure it includes symbol and pnl (or entry/exit price) columns.",
    proActiveBadge: "✨ Pro Active",
    licenseBoxTitle: "Have a Pro License Key? Unlock all features instantly (no login needed)",
    activateBtn: "Activate",
    deactivateBtn: "Switch to Free",
    unlockProBtn: "🔓 Unlock Pro Audit",
    proLockDiagTitle: "Pro Deep Behavioral Audits",
    proLockDiagSub: "Unlocks Disposition Effect, Overtrading, Toxic Windows & Fee Drag",
    proLockCoachTitle: "Pro AI Action Prescription",
    proLockCoachSub: "Instant personalized risk rules + live OpenAI/DeepSeek/Gemini coach",
  },
};

/* Embedded fallback CSVs so double-clicking index.html (file://) works seamlessly */
const EMBEDDED_SAMPLES = {
  us: `symbol,side,entry_time,exit_time,entry_price,exit_price,quantity,pnl,fee,market,notes
QQQ,LONG,2026-09-01 09:40,2026-09-01 14:20,482.50,487.10,100,460.00,2.50,US_ETF,Breakout above VWAP
NVDA,LONG,2026-09-02 09:35,2026-09-02 11:10,124.20,126.90,200,540.00,3.00,US_STOCK,Trend continuation
TSLA,LONG,2026-09-07 09:33,2026-09-07 10:15,231.00,225.40,120,-672.00,2.80,US_STOCK,Monday open chase
TSLA,SHORT,2026-09-07 10:28,2026-09-07 10:55,225.80,229.60,220,-836.00,3.60,US_STOCK,Revenge flip double size
NVDA,LONG,2026-09-07 11:12,2026-09-07 15:45,127.80,124.50,240,-792.00,3.80,US_STOCK,Held loser hoping bounce
SPY,LONG,2026-09-09 10:15,2026-09-10 15:30,558.00,563.40,100,540.00,2.50,US_ETF,Pullback swing
AAPL,LONG,2026-09-11 10:05,2026-09-11 13:40,221.50,224.20,150,405.00,2.60,US_STOCK,Clean range breakout
AMD,LONG,2026-09-14 09:36,2026-09-14 14:50,154.00,148.90,150,-765.00,2.70,US_STOCK,Monday gap chase held too long
AMD,LONG,2026-09-14 15:05,2026-09-14 15:52,149.20,146.80,260,-624.00,3.90,US_STOCK,Revenge averaging down
QQQ,LONG,2026-09-16 10:30,2026-09-17 15:00,479.00,486.20,100,720.00,2.50,US_ETF,Planned trend entry
META,LONG,2026-09-18 10:00,2026-09-18 14:10,534.00,541.50,60,450.00,2.40,US_STOCK,Earnings drift
NVDA,LONG,2026-09-21 09:34,2026-09-21 10:05,129.50,126.10,160,-544.00,2.90,US_STOCK,Monday open FOMO
NVDA,LONG,2026-09-21 10:20,2026-09-21 11:45,126.40,123.70,280,-756.00,4.20,US_STOCK,Revenge tilt oversizing
GLD,LONG,2026-09-23 11:00,2026-09-25 14:30,242.00,246.80,150,720.00,2.60,US_ETF,Safe haven momentum
SPY,LONG,2026-09-24 10:20,2026-09-24 15:10,564.10,568.30,110,462.00,2.50,US_ETF,Disciplined pullback
QQQ,LONG,2026-09-28 09:45,2026-09-28 15:30,488.20,484.10,140,-574.00,2.70,US_ETF,Monday chop held all day
TSLA,LONG,2026-09-28 15:40,2026-09-28 15:58,236.00,233.40,200,-520.00,3.20,US_STOCK,Revenge end-of-day gamble
AAPL,LONG,2026-09-30 10:15,2026-10-01 15:00,225.00,229.80,140,672.00,2.60,US_STOCK,Swing support bounce
NVDA,LONG,2026-10-02 10:30,2026-10-03 14:40,125.00,130.60,150,840.00,2.80,US_STOCK,Clean breakout with stop
QQQ,LONG,2026-10-06 10:05,2026-10-06 14:55,485.00,490.50,110,605.00,2.50,US_ETF,Follow plan
GLD,LONG,2026-10-08 10:40,2026-10-09 15:15,247.20,251.00,150,570.00,2.60,US_ETF,ETF rotation trend
SPY,LONG,2026-10-12 09:38,2026-10-12 13:55,571.00,567.80,140,-448.00,2.70,US_ETF,Monday whipsaw
MSFT,LONG,2026-10-14 10:15,2026-10-15 15:20,420.00,428.50,80,680.00,2.50,US_STOCK,Disciplined swing
NVDA,LONG,2026-10-16 10:20,2026-10-16 14:45,132.00,136.20,140,588.00,2.70,US_STOCK,Trend follow`,
  crypto: `symbol,side,entry_time,exit_time,entry_price,exit_price,quantity,pnl,fee,market,notes
BTCUSDT,LONG,2026-10-01 09:10,2026-10-01 16:30,63200,64550,0.35,472.50,22.40,CRYPTO,4H breakout trend
ETHUSDT,LONG,2026-10-02 10:20,2026-10-02 18:10,2580,2665,5.0,425.00,18.20,CRYPTO,Followed plan
SOLUSDT,LONG,2026-10-03 23:15,2026-10-04 00:40,152.00,147.20,60,-288.00,14.50,CRYPTO,Late-night FOMO
SOLUSDT,SHORT,2026-10-04 00:52,2026-10-04 01:35,147.50,151.10,120,-432.00,28.90,CRYPTO,Revenge 2x size
DOGEUSDT,LONG,2026-10-04 01:48,2026-10-04 02:20,0.1180,0.1125,65000,-357.50,26.10,CRYPTO,Tilt scalp chasing loss
BTCUSDT,LONG,2026-10-04 02:35,2026-10-04 03:10,64100,63680,0.60,-252.00,38.40,CRYPTO,Overtrading midnight
ETHUSDT,LONG,2026-10-04 03:20,2026-10-04 04:05,2630,2602,8.0,-224.00,25.50,CRYPTO,Fatigue entry
BTCUSDT,LONG,2026-10-06 11:00,2026-10-07 14:20,63800,65400,0.35,560.00,22.60,CRYPTO,Calm daytime setup
SOLUSDT,LONG,2026-10-08 09:45,2026-10-08 17:10,149.00,156.50,55,412.50,15.80,CRYPTO,Clean EMA pullback
AVAXUSDT,LONG,2026-10-09 14:00,2026-10-10 08:30,27.80,26.10,220,-374.00,12.40,CRYPTO,No stop loss held overnight
ETHUSDT,LONG,2026-10-11 10:15,2026-10-12 09:00,2610,2725,4.5,517.50,17.90,CRYPTO,Planned swing
BTCUSDT,LONG,2026-10-13 23:40,2026-10-14 00:25,65900,65100,0.45,-360.00,29.50,CRYPTO,Late-night breakout fakeout
BTCUSDT,LONG,2026-10-14 00:38,2026-10-14 01:15,65250,64400,0.85,-722.50,55.20,CRYPTO,Revenge martingale
SOLUSDT,LONG,2026-10-15 10:30,2026-10-16 12:00,154.00,163.20,50,460.00,15.90,CRYPTO,Trend follow
BTCUSDT,LONG,2026-10-17 09:30,2026-10-18 15:00,65000,67100,0.38,798.00,24.80,CRYPTO,Weekly breakout
ETHUSDT,LONG,2026-10-19 11:20,2026-10-19 19:00,2710,2790,4.8,384.00,19.10,CRYPTO,Disciplined trade
DOGEUSDT,LONG,2026-10-20 22:50,2026-10-21 04:30,0.1290,0.1210,55000,-440.00,21.00,CRYPTO,Meme chase held loser
BTCUSDT,LONG,2026-10-22 10:00,2026-10-23 16:40,66800,68500,0.35,595.00,23.50,CRYPTO,Trend continuation
SOLUSDT,LONG,2026-10-24 09:40,2026-10-24 18:20,164.00,171.80,50,390.00,16.80,CRYPTO,Planned momentum
ETHUSDT,LONG,2026-10-26 10:15,2026-10-27 11:00,2770,2865,4.5,427.50,18.90,CRYPTO,Followed system`,
};

const LICENSE_STORAGE_KEY = "tradepulse_pro_license_v1";
const LICENSE_SALT = "TP2026_SOLO_AI_SECRET_V1";

function fnv1aChecksumHex(payload) {
  let hash = 0x811c9dc5;
  const input = `${payload}:${LICENSE_SALT}`;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return (hash & 0xff).toString(16).toUpperCase().padStart(2, "0");
}

function validateLicenseKey(rawKey) {
  const key = String(rawKey || "").trim().toUpperCase();
  const match = /^TP-PRO-([A-Z0-9]{4})-([A-Z0-9]{4})-([0-9A-F]{2})$/.exec(key);
  if (!match) return false;
  const payload = `TP-PRO-${match[1]}-${match[2]}`;
  return fnv1aChecksumHex(payload) === match[3];
}

function loadSavedProState() {
  try {
    const saved = localStorage.getItem(LICENSE_STORAGE_KEY);
    return saved && validateLicenseKey(saved) ? saved : "";
  } catch {
    return "";
  }
}

const state = {
  lang: "zh",
  datasetName: "",
  trades: [],
  analysis: null,
  filter: "all",
  customCoachText: null,
  licenseKey: loadSavedProState(),
  isPro: Boolean(loadSavedProState()),
};

const t = (key) => I18N[state.lang][key] || key;

function fmtMoney(v) {
  const sign = v > 0 ? "+" : v < 0 ? "-" : "";
  return `${sign}$${Math.abs(v).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return "--";
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hrs = minutes / 60;
  if (hrs < 24) return `${hrs.toFixed(1)}h`;
  return `${(hrs / 24).toFixed(1)}d`;
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
}

/* Client-only CSV adapters. No dependencies or network access. */
const headerKey = (v) => String(v).normalize('NFKC').replace(/^\uFEFF/, '').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
function detectCsvBroker(headers) {
  const has = (...names) => names.some(n => headers.includes(headerKey(n)));
  if (has('Trade #') && has('Type','Signal')) return 'TRADINGVIEW';
  if (has('Realized P&L') && has('Symbol','Ticker')) return 'TRADINGVIEW_PAPER';
  if (has('Ticket','Position','Deal') && has('Type') && has('Profit')) return 'METATRADER';
  if (has('IBCommission','Comm/Fee','ClientAccountID')) return 'IBKR';
  if (has('instId','fillPx','feeCcy')) return 'OKX';
  if (has('Closed P&L','ExecPrice','ExecFee','Contracts')) return 'BYBIT';
  if (has('Date(UTC)','Executed','Realized Profit','Commission Asset')) return 'BINANCE';
  if (has('证券代码','證券代碼','佣金')) return 'TIGER';
  if (has('股票代码','股票代碼','Code','Trade Time')) return 'FUTU';
  return 'STANDARD';
}
const CSV_FIELDS = {
  symbol: ['symbol','ticker','pair','instrument','instId','code','contract','contracts','证券代码','證券代碼','股票代码','股票代碼','代码','代碼','合约','合約','交易对','交易對'],
  side: ['side','buy/sell','direction','action','方向','买卖方向','買賣方向','买卖','買賣','操作'],
  time: ['entry_time','open time','tradeTime','date/time','date time','date(utc)','time(utc)','trade time','trade time(utc+8)','filled time','fill time','fill time(utc)','execution time','execTime','fillTime','created time','date','time','timestamp','成交时间','成交時間','成交日期','交易时间','交易時間'],
  close: ['exit_time','close time','closed time','updated time','平仓时间','平倉時間'],
  price: ['entry_price','entry price','avg entry price','avg. entry price','tradePrice','t. price','price','average price','avgPrice','fillPx','execPrice','成交价格','成交價格','成交均价','成交均價','成交价','成交價','价格'],
  exit: ['exit_price','exit price','avg exit price','avg. exit price','close price','平仓价','卖出价'],
  qty: ['quantity','qty','size','shares','amount','volume','filled','executed','tradeQuantity','filled qty','filled quantity','成交股数','fillSz','execQty','closed size','成交数量','成交數量','数量','數量'],
  pnl: ['pnl','realized pnl','realized profit','realizedPnl','fifo pnl realized','profit','p/l','returnusd','已实现盈亏','已實現盈虧','实现盈亏','盈亏','平仓盈亏'],
  net: ['netpnl','net profit','closed pnl','closed p&l','净盈亏','淨盈虧'],
  fee: ['fee','fees','commission','ibCommission','comm/fee','trading fee','execFee','手续费','手續費','佣金','交易费用','总费用'],
};
function pickField(row, candidates) {
  for (const c of candidates) {
    const v = row[headerKey(c)] ?? row[c];
    if (v !== undefined && String(v).trim() !== '') return v;
  }
  return '';
}
function parseCsvRows(text) {
  text = String(text).replace(/^\uFEFF/, '');
  if (/^\s*</.test(text) && /<(?:html|table|tr)\b/i.test(text)) return parseStatementRows(text);
  const first = text.split(/\r?\n/).find(x => /[,;\t]/.test(x)) || '';
  const delimiter = first.includes('\t') ? '\t' : first.includes(';') && !first.includes(',') ? ';' : ',';
  const records = []; let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (!quoted && (c === delimiter || c === '\n' || c === '\r')) {
      row.push(cell.trim()); cell = '';
      if (c !== delimiter) { records.push(row); row = []; if (c === '\r' && text[i+1] === '\n') i++; }
    } else cell += c;
  }
  if (quoted) throw new Error('Unclosed CSV quote');
  if (cell || row.length) { row.push(cell.trim()); records.push(row); }
  let headers = null, section = ''; const result = [];
  for (const values of records) {
    const keys = values.map(headerKey);
    if (detectCsvBroker(keys) === 'TRADINGVIEW' || detectCsvBroker(keys) === 'METATRADER' || keys.some(k => CSV_FIELDS.symbol.map(headerKey).includes(k)) &&
        keys.some(k => [...CSV_FIELDS.qty,...CSV_FIELDS.pnl,...CSV_FIELDS.net].map(headerKey).includes(k))) {
      const seen = new Set();
      headers = keys.map(k => { const next = seen.has(k) ? k + '2' : k; seen.add(k); return next; });
      section = values[1] === 'Header' ? values[0] : ''; continue;
    }
    if (!headers || !values.some(Boolean)) continue;
    if (section && (values[0] !== section || values[1] !== 'Data')) continue;
    if (/^(total|subtotal|总计|合计)$/i.test(values[0])) continue;
    const obj = Object.create(null);
    headers.forEach((h,i) => { if (h) obj[h] = values[i] ?? ''; });
    obj.csvbroker = detectCsvBroker(headers);
    // Preserve the explicit UTC offset from export headers.
    for (let i = 0; i < headers.length; i++) {
      const offset = /utc(\d+)?$/.exec(headers[i]);
      if (!offset || !obj[headers[i]]) continue;
      const value = obj[headers[i]];
      if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}/.test(value) && !/(Z|[+-]\d{2}:?\d{2})$/.test(value)) {
        obj[headers[i]] += offset[1] ? `+${offset[1].padStart(2,'0')}:00` : 'Z';
      }
    }
    result.push(obj);
  }
  return result;
}
// Treat statement markup only as text: never execute scripts or load resources.
function parseStatementRows(html) {
  const clean = value => value.replace(/<[^>]*>/g, '').replace(/&(#x[0-9a-f]+|#\d+|nbsp|amp|lt|gt|quot|apos);/gi, (_, entity) => {
    const named = {nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"};
    if (entity[0] !== '#') return named[entity.toLowerCase()];
    const n = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2),16) : Number(entity.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
  }).trim();
  const records = [];
  let closed = true;
  const inert = html.replace(/<!--[^]*?-->/g,'').replace(/<(script|style)\b[^>]*>[^]*?<\/\1\s*>/gi,'');
  for (const match of inert.matchAll(/<tr\b[^>]*>([^]*?)<\/tr\s*>/gi)) {
    const cells = Array.from(match[1].matchAll(/<t[dh]\b[^>]*>([^]*?)<\/t[dh]\s*>/gi), m => clean(m[1]));
    if (cells.length === 1) {
      if (/open trades|working orders|open positions|orders|deals/i.test(cells[0])) closed = false;
      if (/closed transactions|closed trades|positions/i.test(cells[0]) && !/open positions/i.test(cells[0])) closed = true;
    }
    if (closed && cells.length > 1) records.push(cells.map(c => '"' + c.replace(/"/g,'""') + '"').join(','));
  }
  return parseCsvRows(records.join('\n'));
}

function adaptExportRows(rows) {
  const output = [], groups = new Map();
  const value = (r,...keys) => pickField(r,keys);
  const number = (r,...keys) => csvNumber(value(r,...keys));
  for (const r of rows) {
    if (r.csvbroker === 'METATRADER') {
      const type = value(r,'type').toLowerCase();
      if (!/^(buy|sell)$/.test(type)) continue;
      const close = value(r,'close time','time2');
      if (!parseDateSafe(close)) continue; // Open positions are not realized trades.
      const profit = number(r,'profit');
      if (!Number.isFinite(profit)) continue;
      const commission = number(r,'commission') || 0, swap = number(r,'swap') || 0;
      const taxes = Math.abs(number(r,'taxes') || 0);
      const fee = -commission + taxes; // MT cash flows are signed; positive values are rebates.
      output.push({symbol:value(r,'symbol','item'),side:type,entrytime:value(r,'open time','time'),
        exittime:close,entryprice:value(r,'price','open price'),exitprice:value(r,'close price','price2'),
        quantity:value(r,'size','volume'),netpnl:String(profit+swap+commission-taxes),fee:String(fee),
        mtfee:true,market:'METATRADER',notes:value(r,'comment')});
    } else if (r.csvbroker === 'TRADINGVIEW') {
      const id = value(r,'trade #'), symbol = value(r,'symbol','ticker') || 'TRADINGVIEW';
      const key = symbol+'|'+id;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(r);
    } else if (r.csvbroker === 'TRADINGVIEW_PAPER') {
      const net = number(r,'realized P&L');
      if (Number.isFinite(net)) output.push({...r,netpnl:String(net)});
    } else output.push(r);
  }
  for (const group of groups.values()) {
    const entry = group.find(r => /^entry\b/i.test(value(r,'type')));
    const exit = group.find(r => /^exit\b/i.test(value(r,'type')));
    if (!exit) continue;
    const start = entry || exit;
    const price = r => value(r,...Object.keys(r).filter(k => /^price/.test(k)));
    const pnl = number(exit,'net profit USD','net profit USDT','profit USD','profit USDT','profit','pnl','net profit');
    if (!Number.isFinite(pnl)) continue;
    output.push({symbol:value(exit,'symbol','ticker') || 'TRADINGVIEW',side:/short/i.test(value(start,'type'))?'SHORT':'LONG',
      entrytime:value(start,'date/time','time'),exittime:value(exit,'date/time','time'),
      entryprice:price(start),exitprice:price(exit),quantity:value(exit,'contracts','size','position size (qty)') || value(start,'contracts','size','position size (qty)'),
      netpnl:String(pnl),market:'TRADINGVIEW',notes:value(exit,'signal')});
  }
  return output;
}
function parseDateSafe(value) {
  if (!value) return null;
  let s = String(value).trim();
  s = s.replace(/^(\d{4})\.(\d{2})\.(\d{2})/, '$1-$2-$3');
  if (/^\d{10,16}$/.test(s)) {
    let n = Number(s); if (s.length === 10) n *= 1000; if (s.length === 16) n /= 1000;
    const d = new Date(n); return Number.isNaN(+d) ? null : d;
  }
  s = s.replace(/^(\d{4})(\d{2})(\d{2});/, '$1-$2-$3T').replace(/(\d{4})[年/](\d{1,2})[月/](\d{1,2})日?/, '$1-$2-$3').replace(/T(\d{2})(\d{2})(\d{2})$/, 'T$1:$2:$3').replace(', ', ' ').replace(/\s+UTC$/, 'Z');
  s = s.replace(/^(\d{4})-(\d{1,2})-(\d{1,2})/, (_,y,m,d) => `${y}-${m.padStart(2,'0')}-${d.padStart(2,'0')}`);
  s = s.replace(' ', 'T');
  const d = new Date(s); return Number.isNaN(+d) ? null : d;
}
function csvNumber(value) {
  const s = String(value).trim().replace(/,/g,'').replace(/(\d)[\s\u00a0]+(?=\d{3}(?:\D|$))/g,'$1').replace(/[−]/g,'-').replace(/(?<=\d)\s*[A-Za-z]+$/, '');
  if (!s || s === '--') return NaN;
  const n = Number(s.replace(/^\((.*)\)$/, '-$1'));
  return Number.isFinite(n) ? n : NaN;
}
function normalizeTrades(rawRows) {
  rawRows = adaptExportRows(rawRows);
  const trades = [], books = new Map();
  const get = (r,k) => pickField(r,CSV_FIELDS[k]);
  const num = (r,k) => csvNumber(get(r,k));
  const rows = rawRows.map(r => ({r,date:parseDateSafe(get(r,'time') || get(r,'close'))})).filter(x=>x.date).sort((a,b)=>a.date-b.date);
  function emit(symbol,side,entryDate,exitDate,entryPrice,exitPrice,quantity,grossPnl,fee,r) {
    trades.push({symbol,side,entryDate,exitDate,entryTimeStr:entryDate.toISOString(),entryPrice,exitPrice,quantity,
      grossPnl,fee,netPnl:grossPnl-fee,notional:entryPrice*quantity,holdMinutes:Math.max(1,(exitDate-entryDate)/60000),
      market:pickField(r,['market','exchange','broker','currency'])||'GENERAL',notes:pickField(r,['notes','comment','strategy','tag']),flags:[]});
  }
  for (const {r,date} of rows) {
    const symbol = get(r,'symbol').trim().toUpperCase(); if (!symbol || /^(total|subtotal|合计|总计)/i.test(symbol)) continue;
    const sideRaw = get(r,'side').toUpperCase();
    const signedQty = num(r,'qty'), quantity = Math.abs(signedQty);
    const side = /SELL|SHORT|卖|賣|空/.test(sideRaw) || (!sideRaw && signedQty<0) ? 'SHORT':'LONG';
    const price = num(r,'price'), exit = num(r,'exit');
    let fee = num(r,'fee'); if (!Number.isFinite(fee)) fee = 0;
    // IBKR/OKX use signed cash flows; other exports express charges as positive costs.
    if (r.ibcommission !== undefined || r.commfee !== undefined || r.instid !== undefined) fee = -fee;
    else if (!r.mtfee) fee = Math.abs(fee);
    if (r.openingfee !== undefined || r.closingfee !== undefined) fee = Math.abs(csvNumber(r.openingfee)||0)+Math.abs(csvNumber(r.closingfee)||0);
    let net = num(r,'net'), gross = num(r,'pnl');
    const ibkr = r.ibcommission !== undefined || r.commfee !== undefined;
    if (ibkr && Number.isFinite(gross)) { net = gross; gross = NaN; }
    // IBKR execution rows report zero realized P&L for opening fills.
    if (ibkr && net === 0 && !/C/.test(pickField(r,['open/close indicator','code']))) {
      net = NaN;
    }
    const feeAsset = (pickField(r,['fee coin','fee currency','feeCcy','commissionAsset']) ||
      /[A-Za-z]+$/.exec(get(r,'fee'))?.[0] || '').toUpperCase();
    const pair = symbol.replace(/[-/]/g,'').replace(/SWAP$/, '');
    const quote = ['USDT','USDC','USD','BTC','ETH','EUR','HKD'].find(q=>pair.endsWith(q));
    const base = quote ? pair.slice(0,-quote.length) : '';
    if (feeAsset && quote && feeAsset !== quote) {
      if (feeAsset === base && price > 0) fee *= price;
      else throw new Error('Fee currency requires a local conversion: '+feeAsset);
    }
    if (Number.isFinite(net) || Number.isFinite(gross) || Number.isFinite(exit)) {
      if (!Number.isFinite(quantity) || !quantity) continue;
      const p = Number.isFinite(price)?price:0, e = Number.isFinite(exit)?exit:p;
      emit(symbol,side,date,parseDateSafe(get(r,'close'))||date,p,e,quantity,
        Number.isFinite(net)?net+fee:Number.isFinite(gross)?gross:(side==='SHORT'?p-e:e-p)*quantity,fee,r);
      continue;
    }
    // Execution exports have no P&L: match partial closes FIFO, leaving open lots out of analytics.
    if (!(price>0) || !(quantity>0) || !sideRaw && r.commfee === undefined && r.ibcommission === undefined) continue;
    const account = pickField(r,['account','accountId','clientAccountID','currency','positionSide']);
    const key = `${account}|${symbol}`; const lots = books.get(key)||[]; books.set(key,lots);
    let remaining = quantity;
    while (remaining>1e-12 && lots.length && lots[0].side!==side) {
      const lot=lots[0], q=Math.min(remaining,lot.qty);
      emit(symbol,lot.side,lot.date,date,lot.price,price,q,(lot.side==='LONG'?price-lot.price:lot.price-price)*q,lot.unitFee*q+fee*q/quantity,r);
      remaining-=q; lot.qty-=q; if(lot.qty<1e-12) lots.shift();
    }
    if (remaining>1e-12) lots.push({side,qty:remaining,price,date,unitFee:fee/quantity});
  }
  return trades.sort((a,b)=>a.entryDate-b.entryDate);
}


/* Core Quantitative & Behavioral Pathology Engine */
function analyzeTrades(trades) {
  const n = trades.length;
  const medianNotional = (() => {
    const arr = trades.map((x) => x.notional).sort((a, b) => a - b);
    const mid = Math.floor(arr.length / 2);
    return arr.length % 2 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
  })();

  let grossProfit = 0;
  let grossLoss = 0;
  let totalFees = 0;
  let wins = 0;
  let losses = 0;
  let winHoldSum = 0;
  let lossHoldSum = 0;

  // First pass: tag behavioral flags
  let prevExit = null;
  let prevWasLoss = false;
  let prevNotional = medianNotional;

  const dayCounts = {};
  const dayPnl = {};
  const weekdayPnl = [0, 0, 0, 0, 0, 0, 0];
  const weekdayCounts = [0, 0, 0, 0, 0, 0, 0];
  const lateNightTrades = [];

  for (const tr of trades) {
    tr.flags = [];
    const dayKey = tr.entryDate.toISOString().slice(0, 10);
    dayCounts[dayKey] = (dayCounts[dayKey] || 0) + 1;
    dayPnl[dayKey] = (dayPnl[dayKey] || 0) + tr.netPnl;

    const wd = tr.entryDate.getDay();
    weekdayPnl[wd] += tr.netPnl;
    weekdayCounts[wd] += 1;

    const hr = tr.entryDate.getHours();
    if (hr >= 22 || hr <= 4) lateNightTrades.push(tr);

    // 1. Revenge trading: re-entry <= 45 min after a losing exit
    if (prevWasLoss && prevExit) {
      const gapMin = (tr.entryDate.getTime() - prevExit.getTime()) / 60000;
      if (gapMin >= 0 && gapMin <= 45) {
        tr.flags.push("revenge");
      }
    }

    // 2. Tilt sizing: notional spikes > 1.45x previous trade OR > 1.5x median right after a loss
    if (prevWasLoss && (tr.notional >= prevNotional * 1.45 || tr.notional >= medianNotional * 1.55)) {
      tr.flags.push("tilt");
    }

    totalFees += tr.fee;
    if (tr.netPnl > 0) {
      wins++;
      grossProfit += tr.netPnl;
      winHoldSum += tr.holdMinutes;
    } else if (tr.netPnl < 0) {
      losses++;
      grossLoss += Math.abs(tr.netPnl);
      lossHoldSum += tr.holdMinutes;
    }

    prevExit = tr.exitDate;
    prevWasLoss = tr.netPnl < 0;
    prevNotional = tr.notional;
  }

  const avgWinHold = wins ? winHoldSum / wins : 0;
  const avgLossHold = losses ? lossHoldSum / losses : 0;

  // Tag held losers (losers held significantly longer than average winner or > 4h losing trade)
  for (const tr of trades) {
    if (tr.netPnl < 0 && avgWinHold > 0 && tr.holdMinutes > Math.max(avgWinHold * 1.35, 180)) {
      tr.flags.push("hold");
    }
  }

  // Equity curves (Actual vs Disciplined What-If)
  let actualCum = 0;
  let simCum = 0;
  let peak = 0;
  let maxDD = 0;
  const actualCurve = [0];
  const simCurve = [0];

  let revengeCount = 0;
  let revengePnl = 0;
  let tiltCount = 0;
  let tiltPnl = 0;
  let emotionalTax = 0;

  for (const tr of trades) {
    actualCum += tr.netPnl;
    actualCurve.push(actualCum);
    if (actualCum > peak) peak = actualCum;
    const dd = peak - actualCum;
    if (dd > maxDD) maxDD = dd;

    const isRevenge = tr.flags.includes("revenge");
    const isTilt = tr.flags.includes("tilt");
    if (isRevenge) {
      revengeCount++;
      revengePnl += tr.netPnl;
    }
    if (isTilt) {
      tiltCount++;
      tiltPnl += tr.netPnl;
    }

    // What-If simulation: skip revenge trades; scale tilt trades back to median notional
    if (isRevenge) {
      emotionalTax += Math.max(0, -tr.netPnl);
    } else if (isTilt && tr.notional > medianNotional) {
      const ratio = medianNotional / tr.notional;
      const adjusted = tr.netPnl * ratio;
      simCum += adjusted;
      if (adjusted > tr.netPnl) emotionalTax += adjusted - tr.netPnl;
    } else {
      simCum += tr.netPnl;
    }
    simCurve.push(simCum);
  }

  const netPnl = actualCum;
  const winRate = n ? (wins / n) * 100 : 0;
  const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? 99 : 0;
  const avgWin = wins ? grossProfit / wins : 0;
  const avgLoss = losses ? grossLoss / losses : 0;
  const avgRR = avgLoss > 0 ? avgWin / avgLoss : 0;
  const expectancy = n ? netPnl / n : 0;

  // Overtrading days (>= 3 trades/day)
  const overtradeDays = Object.entries(dayCounts).filter(([, c]) => c >= 3);
  const overtradePnl = overtradeDays.reduce((s, [k]) => s + dayPnl[k], 0);

  // Worst weekday
  let worstWd = -1;
  let worstWdVal = Infinity;
  weekdayPnl.forEach((val, idx) => {
    if (weekdayCounts[idx] > 0 && val < worstWdVal) {
      worstWdVal = val;
      worstWd = idx;
    }
  });

  // Late night stats
  const lateNightPnl = lateNightTrades.reduce((s, x) => s + x.netPnl, 0);

  // Fee drag
  const feeRatio = grossProfit > 0 ? (totalFees / grossProfit) * 100 : 0;

  // Discipline Score (0 - 100)
  let score = 100;
  if (revengeCount > 0) score -= Math.min(30, revengeCount * 7 + (revengePnl < 0 ? 8 : 0));
  if (tiltCount > 0) score -= Math.min(25, tiltCount * 6 + (tiltPnl < 0 ? 6 : 0));
  if (avgLossHold > avgWinHold * 1.15 && losses >= 2) score -= 12;
  if (overtradeDays.length > 0 && overtradePnl < 0) score -= 12;
  if (lateNightTrades.length >= 2 && lateNightPnl < 0) score -= 10;
  if (feeRatio > 15) score -= 8;
  score = Math.max(18, Math.min(98, Math.round(score)));

  // Symbol Leaderboard
  const symMap = {};
  for (const tr of trades) {
    if (!symMap[tr.symbol]) {
      symMap[tr.symbol] = { symbol: tr.symbol, count: 0, wins: 0, netPnl: 0, fees: 0 };
    }
    symMap[tr.symbol].count++;
    if (tr.netPnl > 0) symMap[tr.symbol].wins++;
    symMap[tr.symbol].netPnl += tr.netPnl;
    symMap[tr.symbol].fees += tr.fee;
  }
  const symbols = Object.values(symMap).sort((a, b) => b.netPnl - a.netPnl);

  return {
    n,
    wins,
    losses,
    netPnl,
    simPnl: simCum,
    emotionalTax: Math.max(0, simCum - netPnl),
    grossProfit,
    grossLoss,
    totalFees,
    feeRatio,
    winRate,
    profitFactor,
    avgWin,
    avgLoss,
    avgRR,
    expectancy,
    maxDD,
    avgWinHold,
    avgLossHold,
    revengeCount,
    revengePnl,
    tiltCount,
    tiltPnl,
    overtradeDaysCount: overtradeDays.length,
    overtradePnl,
    worstWd,
    worstWdVal,
    weekdayPnl,
    weekdayCounts,
    lateNightCount: lateNightTrades.length,
    lateNightPnl,
    actualCurve,
    simCurve,
    score,
    symbols,
  };
}

function buildDiagnostics(a) {
  const zh = state.lang === "zh";
  const wdNames = t("weekdays");

  const d1Sev = a.revengeCount >= 2 && a.revengePnl < 0 ? "high" : a.revengeCount >= 1 ? "med" : "ok";
  const d2Sev = a.tiltCount >= 2 && a.tiltPnl < 0 ? "high" : a.tiltCount >= 1 ? "med" : "ok";
  const holdRatio = a.avgWinHold > 0 ? a.avgLossHold / a.avgWinHold : 1;
  const d3Sev = holdRatio >= 1.35 && a.losses >= 2 ? "high" : holdRatio >= 1.05 ? "med" : "ok";
  const d4Sev = a.overtradeDaysCount > 0 && a.overtradePnl < 0 ? "high" : a.overtradeDaysCount > 0 ? "med" : "ok";
  const toxicBad = (a.worstWd >= 0 && a.worstWdVal < -300) || (a.lateNightCount >= 2 && a.lateNightPnl < 0);
  const d5Sev = toxicBad ? "high" : a.worstWdVal < 0 ? "med" : "ok";
  const d6Sev = a.feeRatio >= 18 ? "high" : a.feeRatio >= 8 ? "med" : "ok";

  return [
    {
      name: zh ? "1. 报复性交易 (Revenge Trading)" : "1. Revenge Trading",
      sev: d1Sev,
      stat: zh
        ? `检测到 ${a.revengeCount} 笔亏损后 45 分钟内急躁反手/重开，合计盈亏 ${fmtMoney(a.revengePnl)}`
        : `Detected ${a.revengeCount} rapid re-entries within 45m of a loss (${fmtMoney(a.revengePnl)})`,
      tip: zh
        ? "铁律建议：单笔止损后强制锁屏冷却 60 分钟，切断情绪上头回路。"
        : "Rule: Enforce a mandatory 60-min cooldown after any stop-loss.",
    },
    {
      name: zh ? "2. 情绪加仓 / 马丁失控 (Tilt Sizing)" : "2. Tilt Position Sizing",
      sev: d2Sev,
      stat: zh
        ? `检测到 ${a.tiltCount} 笔亏损后仓位暴增（>1.45x），合计盈亏 ${fmtMoney(a.tiltPnl)}`
        : `Detected ${a.tiltCount} oversized trades (>1.45x) immediately after a loss (${fmtMoney(a.tiltPnl)})`,
      tip: zh
        ? "铁律建议：单笔风险严格固定在总资金 1%–2%，亏损后次笔仓位减半而非翻倍。"
        : "Rule: Cap per-trade risk at 1–2% and cut size in half after a loss.",
    },
    {
      name: zh ? "3. 处置效应（死扛亏损 / 拿不住盈利）" : "3. Disposition Effect (Hold Ratio)",
      sev: d3Sev,
      stat: zh
        ? `盈利单均持仓 ${fmtDuration(a.avgWinHold)} vs 亏损单均持仓 ${fmtDuration(a.avgLossHold)}`
        : `Avg Winner Hold ${fmtDuration(a.avgWinHold)} vs Avg Loser Hold ${fmtDuration(a.avgLossHold)}`,
      tip: zh
        ? holdRatio > 1.1
          ? "你倾向于早早落袋为安却死扛亏损单，建议开仓即挂硬止损与移动止盈。"
          : "持仓结构健康，继续保持截断亏损、让利润奔跑的习惯。"
        : holdRatio > 1.1
          ? "Losers are held longer than winners. Pre-place hard stops and trailing takes."
          : "Healthy hold ratio — you cut losers faster than winners.",
    },
    {
      name: zh ? "4. 过度交易疲劳 (Overtrading Days)" : "4. Overtrading Fatigue",
      sev: d4Sev,
      stat: zh
        ? `共有 ${a.overtradeDaysCount} 个高频交易日（单日 ≥3 笔），这些天合计 ${fmtMoney(a.overtradePnl)}`
        : `${a.overtradeDaysCount} high-frequency days (≥3 trades/day), net ${fmtMoney(a.overtradePnl)}`,
      tip: zh
        ? "铁律建议：设置每日最大开仓次数（如 ≤2 笔）与日亏损熔断线。"
        : "Rule: Set a hard cap of max 2 trades/day and a daily loss kill-switch.",
    },
    {
      name: zh ? "5. 时间黑洞（毒性时段扫描）" : "5. Toxic Time Window",
      sev: d5Sev,
      stat:
        a.lateNightCount >= 2 && a.lateNightPnl < 0
          ? zh
            ? `深夜（22:00–04:00）共 ${a.lateNightCount} 笔，合计 ${fmtMoney(a.lateNightPnl)}；最差交易日：${wdNames[a.worstWd]} (${fmtMoney(a.worstWdVal)})`
            : `Late-night (22:00–04:00): ${a.lateNightCount} trades (${fmtMoney(a.lateNightPnl)}); worst day: ${wdNames[a.worstWd]} (${fmtMoney(a.worstWdVal)})`
          : zh
            ? `最差表现日：${a.worstWd >= 0 ? wdNames[a.worstWd] : "--"}，累计盈亏 ${a.worstWd >= 0 ? fmtMoney(a.worstWdVal) : "--"}`
            : `Worst weekday: ${a.worstWd >= 0 ? wdNames[a.worstWd] : "--"} (${a.worstWd >= 0 ? fmtMoney(a.worstWdVal) : "--"})`,
      tip: zh
        ? "铁律建议：直接拉黑持续亏钱的时段（如周一早盘前 30 分钟或深夜盘）。"
        : "Rule: Blacklist bleeding sessions (e.g., Monday first 30m or late-night chop).",
    },
    {
      name: zh ? "6. 手续费磨损 (Fee Drag)" : "6. Fee & Friction Drag",
      sev: d6Sev,
      stat: zh
        ? `累计手续费 $${a.totalFees.toFixed(2)}，占总毛利的 ${a.feeRatio.toFixed(1)}%`
        : `Total fees $${a.totalFees.toFixed(2)}, consuming ${a.feeRatio.toFixed(1)}% of gross profit`,
      tip: zh
        ? a.feeRatio > 10
          ? "摩擦成本偏高，建议减少短线吃单、改用限价挂单（Maker）并降低交易频率。"
          : "手续费占比可控，继续保持低频高质量出手。"
        : a.feeRatio > 10
          ? "Friction is eating your edge. Use limit/maker orders and lower frequency."
          : "Fee drag is well-controlled.",
    },
  ];
}

/* SVG Equity Curve (Actual vs Simulated Disciplined) */
function renderEquityChart(a) {
  const wrap = document.getElementById("equityChartContainer");
  const W = 680;
  const H = 250;
  const pad = { top: 20, right: 20, bottom: 28, left: 62 };
  const allVals = [...a.actualCurve, ...a.simCurve, 0];
  let minV = Math.min(...allVals);
  let maxV = Math.max(...allVals);
  if (maxV === minV) {
    maxV += 100;
    minV -= 100;
  }
  const span = maxV - minV;
  minV -= span * 0.08;
  maxV += span * 0.08;

  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const len = Math.max(1, a.actualCurve.length - 1);

  const xOf = (i) => pad.left + (i / len) * innerW;
  const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * innerH;

  const pathOf = (arr) =>
    arr.map((v, i) => `${i === 0 ? "M" : "L"}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");

  const zeroY = yOf(0);
  const ticks = 4;
  let gridSvg = "";
  for (let i = 0; i <= ticks; i++) {
    const val = minV + ((maxV - minV) * i) / ticks;
    const y = yOf(val);
    gridSvg += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#1f2b42" stroke-dasharray="3 3" />`;
    gridSvg += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="#8b9bb4" font-size="11">${fmtMoney(val)}</text>`;
  }

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img">
      ${gridSvg}
      <line x1="${pad.left}" y1="${zeroY}" x2="${W - pad.right}" y2="${zeroY}" stroke="#475569" stroke-width="1.2" />
      <path d="${pathOf(a.simCurve)}" fill="none" stroke="#10b981" stroke-width="2.4" stroke-dasharray="6 4" />
      <path d="${pathOf(a.actualCurve)}" fill="none" stroke="#22d3ee" stroke-width="2.6" />
      <circle cx="${xOf(len)}" cy="${yOf(a.actualCurve[len])}" r="4.5" fill="#22d3ee" />
      <circle cx="${xOf(len)}" cy="${yOf(a.simCurve[len])}" r="4.5" fill="#10b981" />
    </svg>
  `;
}

/* SVG Weekday PnL Bar Chart */
function renderWeekdayChart(a) {
  const wrap = document.getElementById("weekdayChartContainer");
  const W = 440;
  const H = 250;
  const pad = { top: 20, right: 16, bottom: 32, left: 56 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;

  const vals = a.weekdayPnl;
  const maxAbs = Math.max(100, ...vals.map((v) => Math.abs(v))) * 1.15;
  const yOf = (v) => pad.top + ((maxAbs - v) / (2 * maxAbs)) * innerH;
  const zeroY = yOf(0);
  const labels = t("weekdays");
  const barW = innerW / 7 - 12;

  let bars = "";
  vals.forEach((v, idx) => {
    const x = pad.left + (idx * innerW) / 7 + 6;
    const y = v >= 0 ? yOf(v) : zeroY;
    const h = Math.max(2, Math.abs(yOf(v) - zeroY));
    const fill = v >= 0 ? "#10b981" : "#f43f5e";
    bars += `
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="4" fill="${fill}" opacity="0.88" />
      <text x="${x + barW / 2}" y="${H - 10}" text-anchor="middle" fill="#8b9bb4" font-size="11">${labels[idx]}</text>
    `;
  });

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img">
      <line x1="${pad.left}" y1="${yOf(maxAbs * 0.85)}" x2="${W - pad.right}" y2="${yOf(maxAbs * 0.85)}" stroke="#1f2b42" stroke-dasharray="3 3" />
      <line x1="${pad.left}" y1="${yOf(-maxAbs * 0.85)}" x2="${W - pad.right}" y2="${yOf(-maxAbs * 0.85)}" stroke="#1f2b42" stroke-dasharray="3 3" />
      <line x1="${pad.left}" y1="${zeroY}" x2="${W - pad.right}" y2="${zeroY}" stroke="#475569" stroke-width="1.2" />
      <text x="${pad.left - 8}" y="${yOf(maxAbs * 0.85) + 4}" text-anchor="end" fill="#8b9bb4" font-size="10">${fmtMoney(maxAbs * 0.85)}</text>
      <text x="${pad.left - 8}" y="${zeroY + 4}" text-anchor="end" fill="#8b9bb4" font-size="10">$0</text>
      <text x="${pad.left - 8}" y="${yOf(-maxAbs * 0.85) + 4}" text-anchor="end" fill="#8b9bb4" font-size="10">${fmtMoney(-maxAbs * 0.85)}</text>
      ${bars}
    </svg>
  `;
}

function openPricingModal() {
  const modal = document.getElementById("pricingModal");
  const notice = document.getElementById("checkoutNotice");
  if (notice) notice.classList.add("hidden");
  if (modal) modal.classList.remove("hidden");
}

function syncProUI() {
  const badge = document.getElementById("proStatusBadge");
  const deactBtn = document.getElementById("deactivateKeyBtn");
  const keyInput = document.getElementById("licenseKeyInput");
  if (badge) badge.classList.toggle("hidden", !state.isPro);
  if (deactBtn) deactBtn.classList.toggle("hidden", !state.isPro);
  if (keyInput && state.isPro && !keyInput.value) {
    keyInput.value = state.licenseKey;
  }
}

function renderCoachPrescription(a) {
  const el = document.getElementById("coachContent");
  if (!state.isPro) {
    el.innerHTML = `
      <div class="pro-locked-card" style="min-height: 190px; border-radius: 10px;">
        <div class="pro-blur">
          <div class="coach-rule"><strong>${t("proLockCoachTitle")}</strong><div>Your personalized weekly execution rules and risk guardrails based on detected behavioral leaks.</div></div>
          <div class="coach-rule"><strong>Session Firewall</strong><div>Strict cutoff windows and position sizing adjustments tailored to your historical win/loss edge.</div></div>
        </div>
        <div class="pro-lock-overlay">
          <div class="lock-title">🔒 ${t("proLockCoachTitle")}</div>
          <div class="lock-sub">${t("proLockCoachSub")}</div>
          <button class="btn btn-primary small-btn" onclick="openPricingModal()">${t("unlockProBtn")}</button>
        </div>
      </div>
    `;
    return;
  }
  if (state.customCoachText) {
    el.innerHTML = `<div class="coach-rule" style="white-space:pre-wrap">${escapeHtml(state.customCoachText)}</div>`;
    return;
  }
  const zh = state.lang === "zh";
  const wdNames = t("weekdays");
  const topWinner = a.symbols[0];
  const topLoser = a.symbols[a.symbols.length - 1];

  const rules = zh
    ? [
        {
          title: "处方 1｜先砍掉最大的“情绪失血点”",
          body:
            a.emotionalTax > 0
              ? `仅报复性交易（${a.revengeCount} 笔）与情绪加仓（${a.tiltCount} 笔）就让你多付了 ${fmtMoney(-a.emotionalTax)} 的情绪税。只要管住手，你的净收益将直接从 ${fmtMoney(a.netPnl)} 提升至 ${fmtMoney(a.simPnl)}！`
              : "你的情绪控制表现优秀，几乎没有检测到明显的报复性或情绪加仓行为，继续保持机械执行。",
        },
        {
          title: "处方 2｜时间与频率防火墙",
          body:
            a.lateNightCount >= 2 && a.lateNightPnl < 0
              ? `深夜盘（22:00–04:00）累计亏损 ${fmtMoney(a.lateNightPnl)}，建议开启硬件级纪律：22:00 后禁止任何手动开仓。`
              : `你在 ${a.worstWd >= 0 ? wdNames[a.worstWd] : "特定交易日"} 表现最弱（${fmtMoney(a.worstWdVal)}），建议该交易日仓位减半或直接观望，且单日最多开仓 2 笔。`,
        },
        {
          title: "处方 3｜聚焦赚钱品种，淘汰抽血标的",
          body:
            topWinner && topLoser && topWinner.symbol !== topLoser.symbol
              ? `核心盈利来源是 ${topWinner.symbol}（${fmtMoney(topWinner.netPnl)}），而最大回撤拖累来自 ${topLoser.symbol}（${fmtMoney(topLoser.netPnl)}）。下周将 80% 注意力集中到高胜率品种，暂停交易拖累标的。`
              : "继续积累更多样本后，定期按标的维度做末位淘汰。",
        },
      ]
    : [
        {
          title: "Prescription 1 | Cut the #1 Emotional Leak First",
          body:
            a.emotionalTax > 0
              ? `Revenge trades (${a.revengeCount}) and tilt oversizing (${a.tiltCount}) cost you ${fmtMoney(-a.emotionalTax)} in avoidable emotional tax. Eliminating just those lifts your net PnL from ${fmtMoney(a.netPnl)} to ${fmtMoney(a.simPnl)}.`
              : "Excellent execution discipline — minimal revenge or tilt sizing detected.",
        },
        {
          title: "Prescription 2 | Session & Frequency Firewall",
          body:
            a.lateNightCount >= 2 && a.lateNightPnl < 0
              ? `Late-night trades (22:00–04:00) lost ${fmtMoney(a.lateNightPnl)}. Lock trading access after 22:00.`
              : `Your weakest weekday is ${a.worstWd >= 0 ? wdNames[a.worstWd] : "N/A"} (${fmtMoney(a.worstWdVal)}). Cut risk by 50% on that day and cap daily trades at 2.`,
        },
        {
          title: "Prescription 3 | Double Down on Your Edge Tickers",
          body:
            topWinner && topLoser && topWinner.symbol !== topLoser.symbol
              ? `${topWinner.symbol} drives your alpha (${fmtMoney(topWinner.netPnl)}), while ${topLoser.symbol} drains it (${fmtMoney(topLoser.netPnl)}). Pause the bottom ticker for 2 weeks.`
              : "Keep logging trades to separate alpha tickers from chop tickers.",
        },
      ];

  el.innerHTML = rules
    .map((r) => `<div class="coach-rule"><strong>${r.title}</strong><div>${r.body}</div></div>`)
    .join("");
}

function renderSymbolTable(a) {
  const wrap = document.getElementById("symbolTableWrap");
  const rows = a.symbols
    .map((s) => {
      const wr = s.count ? ((s.wins / s.count) * 100).toFixed(0) : 0;
      const cls = s.netPnl >= 0 ? "pos" : "neg";
      return `<tr>
        <td><strong>${escapeHtml(s.symbol)}</strong></td>
        <td>${s.count}</td>
        <td>${wr}%</td>
        <td class="${cls}"><strong>${fmtMoney(s.netPnl)}</strong></td>
        <td class="muted">$${s.fees.toFixed(2)}</td>
      </tr>`;
    })
    .join("");

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>${t("thSymbol")}</th>
          <th>${t("thTrades")}</th>
          <th>${t("thWinRate")}</th>
          <th>${t("thNetPnl")}</th>
          <th>${t("thFee")}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function renderTradeTable() {
  const wrap = document.getElementById("tradeTableWrap");
  const filtered = state.trades.filter((tr) => {
    if (state.filter === "flagged") return tr.flags.length > 0;
    if (state.filter === "loss") return tr.netPnl < 0;
    if (state.filter === "win") return tr.netPnl > 0;
    return true;
  });

  const rows = filtered
    .map((tr) => {
      const cls = tr.netPnl >= 0 ? "pos" : "neg";
      const tags =
        tr.flags.length === 0
          ? `<span class="tag tag-clean">${t("tagClean")}</span>`
          : tr.flags
              .map((f) => {
                if (f === "revenge") return `<span class="tag tag-revenge">🔥 ${t("tagRevenge")}</span>`;
                if (f === "tilt") return `<span class="tag tag-tilt">⚠️ ${t("tagTilt")}</span>`;
                return `<span class="tag tag-hold">⏳ ${t("tagHold")}</span>`;
              })
              .join("");

      return `<tr>
        <td class="muted">${escapeHtml(tr.entryTimeStr)}</td>
        <td><strong>${escapeHtml(tr.symbol)}</strong></td>
        <td>${tr.side}</td>
        <td>${fmtDuration(tr.holdMinutes)}</td>
        <td class="muted">$${Math.round(tr.notional).toLocaleString("en-US")}</td>
        <td class="${cls}"><strong>${fmtMoney(tr.netPnl)}</strong></td>
        <td>${tags}</td>
      </tr>`;
    })
    .join("");

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>${t("thTime")}</th>
          <th>${t("thSymbol")}</th>
          <th>${t("thSide")}</th>
          <th>${t("thHold")}</th>
          <th>${t("thSize")}</th>
          <th>${t("thNetPnl")}</th>
          <th>${t("thFlags")}</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderAll() {
  applyI18n();
  if (!state.analysis) return;

  const a = state.analysis;
  const zh = state.lang === "zh";

  document.getElementById("datasetStrip").classList.remove("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  document.getElementById("datasetName").textContent = state.datasetName;
  document.getElementById("datasetMeta").textContent = zh
    ? `共 ${a.n} 笔已平仓交易 · 标的数 ${a.symbols.length}`
    : `${a.n} closed trades · ${a.symbols.length} symbols`;

  // KPIs
  const netEl = document.getElementById("kpiNetPnl");
  netEl.textContent = fmtMoney(a.netPnl);
  netEl.className = `kpi-value ${a.netPnl >= 0 ? "pos" : "neg"}`;
  document.getElementById("kpiFeeSub").textContent = zh
    ? `含手续费 $${a.totalFees.toFixed(2)}`
    : `After $${a.totalFees.toFixed(2)} fees`;

  document.getElementById("kpiWinRate").textContent = `${a.winRate.toFixed(1)}%`;
  document.getElementById("kpiWinCount").textContent = `${a.wins}W / ${a.losses}L`;

  const pfEl = document.getElementById("kpiProfitFactor");
  pfEl.textContent = a.profitFactor >= 99 ? "∞" : a.profitFactor.toFixed(2);
  pfEl.className = `kpi-value ${a.profitFactor >= 1.3 ? "pos" : a.profitFactor >= 1 ? "warn" : "neg"}`;
  document.getElementById("kpiAvgRR").textContent = zh
    ? `均盈/均亏 = ${a.avgRR.toFixed(2)}`
    : `Avg W/L = ${a.avgRR.toFixed(2)}`;

  const expEl = document.getElementById("kpiExpectancy");
  expEl.textContent = fmtMoney(a.expectancy);
  expEl.className = `kpi-value ${a.expectancy >= 0 ? "pos" : "neg"}`;
  document.getElementById("kpiTotalTrades").textContent = zh ? `样本量 ${a.n} 笔` : `${a.n} trades`;

  const ddEl = document.getElementById("kpiMaxDD");
  ddEl.textContent = `-$${a.maxDD.toFixed(2)}`;
  ddEl.className = "kpi-value neg";
  document.getElementById("kpiHoldSub").textContent = zh
    ? `赢/亏均持仓 ${fmtDuration(a.avgWinHold)} / ${fmtDuration(a.avgLossHold)}`
    : `Hold W/L ${fmtDuration(a.avgWinHold)} / ${fmtDuration(a.avgLossHold)}`;

  const scoreEl = document.getElementById("kpiScore");
  scoreEl.textContent = `${a.score} / 100`;
  scoreEl.className = `kpi-value ${a.score >= 80 ? "pos" : a.score >= 60 ? "warn" : "neg"}`;
  document.getElementById("kpiScoreGrade").textContent =
    a.score >= 80
      ? zh
        ? "等级 A · 高度纪律化"
        : "Grade A · Disciplined"
      : a.score >= 60
        ? zh
          ? "等级 B · 存在情绪漏损"
          : "Grade B · Moderate Leak"
        : zh
          ? "等级 C · 急需情绪止血"
          : "Grade C · High Tilt Risk";

  // What-If Emotional Tax Banner
  document.getElementById("actualPnlVal").textContent = fmtMoney(a.netPnl);
  document.getElementById("actualPnlVal").className = a.netPnl >= 0 ? "pos" : "neg";
  document.getElementById("disciplinedPnlVal").textContent = fmtMoney(a.simPnl);
  document.getElementById("disciplinedPnlVal").className = a.simPnl >= 0 ? "pos" : "neg";

  if (a.emotionalTax > 50) {
    document.getElementById("taxHeadline").textContent = zh
      ? `你为“报复性交易 + 情绪加仓”多支付了 $${a.emotionalTax.toFixed(2)} 的情绪税！`
      : `You paid $${a.emotionalTax.toFixed(2)} in avoidable Emotional Tax!`;
    document.getElementById("taxDetail").textContent = zh
      ? `你的核心选股/方向判断本身是赚钱的；只要去掉被 AI 标红的 ${a.revengeCount + a.tiltCount} 次情绪失控动作，账户曲线会彻底反转。`
      : `Your core strategy has edge — removing just the flagged revenge & tilt actions dramatically lifts your equity curve.`;
  } else {
    document.getElementById("taxHeadline").textContent = zh
      ? `恭喜！当前账本未检测到严重情绪税（情绪损耗仅 $${a.emotionalTax.toFixed(2)}）`
      : `Great discipline! Minimal Emotional Tax detected ($${a.emotionalTax.toFixed(2)})`;
    document.getElementById("taxDetail").textContent = zh
      ? `继续保持机械化执行，接下来重点关注盈亏比优化与仓位复利管理。`
      : `Stay mechanical and focus next on optimizing reward-to-risk and compounding.`;
  }

  renderEquityChart(a);
  renderWeekdayChart(a);

  // Diagnostics (Free shows top 2; Pro unlocks all 6)
  const diags = buildDiagnostics(a);
  document.getElementById("diagnosticsGrid").innerHTML = diags
    .map((d, idx) => {
      const badge = d.sev === "high" ? t("sevHigh") : d.sev === "med" ? t("sevMed") : t("sevOk");
      const locked = !state.isPro && idx >= 2;
      if (locked) {
        return `<div class="diag-item sev-${d.sev} pro-locked-card">
          <div class="diag-top">
            <div class="diag-name">${d.name}</div>
            <span class="sev-badge">PRO</span>
          </div>
          <div class="pro-blur">
            <div class="diag-stat">${d.stat}</div>
            <div class="diag-tip">${d.tip}</div>
          </div>
          <div class="pro-lock-overlay">
            <button class="btn btn-primary small-btn" onclick="openPricingModal()">${t("unlockProBtn")}</button>
          </div>
        </div>`;
      }
      return `<div class="diag-item sev-${d.sev}">
        <div class="diag-top">
          <div class="diag-name">${d.name}</div>
          <span class="sev-badge">${badge}</span>
        </div>
        <div class="diag-stat">${d.stat}</div>
        <div class="diag-tip">${d.tip}</div>
      </div>`;
    })
    .join("");

  syncProUI();
  renderCoachPrescription(a);
  renderSymbolTable(a);
  renderTradeTable();
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[state.lang][key]) {
      el.textContent = I18N[state.lang][key];
    }
  });
}

function loadCsvText(csvText, name) {
  let trades = [];
  try {
    const rows = parseCsvRows(csvText);
    trades = normalizeTrades(rows);
  } catch (err) {
    showToast((err && err.message) || t("toastParseError"));
    return;
  }
  if (!trades.length) {
    showToast(t("toastParseError"));
    return;
  }
  const freeCap = (window.TRADEPULSE_CONFIG && window.TRADEPULSE_CONFIG.FREE_MAX_TRADES) || 100;
  if (!state.isPro && trades.length > freeCap) {
    trades = trades.slice(-freeCap);
    showToast(
      state.lang === "zh"
        ? `免费版已分析最近 ${freeCap} 笔交易；激活 Pro 可分析无限笔数！`
        : `Free plan analyzed the latest ${freeCap} trades. Unlock Pro for unlimited trades!`
    );
  }
  state.datasetName = name;
  state.trades = trades;
  state.analysis = analyzeTrades(trades);
  state.customCoachText = null;
  renderAll();
}

async function loadSample(type) {
  const filePath = type === "us" ? "sample-data/us_stocks_sample.csv" : "sample-data/crypto_trades_sample.csv";
  const label =
    type === "us"
      ? state.lang === "zh"
        ? "美股 & ETF 示例交割单 (24 笔)"
        : "US Stocks & ETF Sample (24 trades)"
      : state.lang === "zh"
        ? "加密货币示例交割单 (20 笔)"
        : "Crypto Futures/Spot Sample (20 trades)";
  try {
    const res = await fetch(filePath);
    if (!res.ok) throw new Error("fetch fallback");
    const txt = await res.text();
    loadCsvText(txt, label);
  } catch {
    loadCsvText(EMBEDDED_SAMPLES[type], label);
  }
}

function generateMarkdownReport() {
  const a = state.analysis;
  const diags = buildDiagnostics(a);
  const zh = state.lang === "zh";
  const lines = [
    `# TradePulse AI ${zh ? "交易复盘与情绪体检报告" : "Trade Review & Behavioral Audit"}`,
    `- **Dataset**: ${state.datasetName}`,
    `- **Trades**: ${a.n} (${a.wins}W / ${a.losses}L, Win Rate ${a.winRate.toFixed(1)}%)`,
    `- **Actual Net PnL**: ${fmtMoney(a.netPnl)} | **Disciplined What-If PnL**: ${fmtMoney(a.simPnl)}`,
    `- **Avoidable Emotional Tax**: $${a.emotionalTax.toFixed(2)}`,
    `- **Profit Factor**: ${a.profitFactor.toFixed(2)} | **Max Drawdown**: -$${a.maxDD.toFixed(2)} | **Discipline Score**: ${a.score}/100`,
    "",
    `## ${zh ? "6 大情绪与行为偏差体检" : "6 Behavioral Audits"}`,
    ...diags.map((d) => `- **${d.name}** [${d.sev.toUpperCase()}]: ${d.stat}\n  - ${d.tip}`),
    "",
    `> Generated locally by TradePulse AI. Not financial advice.`,
  ];
  return lines.join("\n");
}

async function runLiveLlmCoach() {
  if (!state.analysis) return;
  const baseUrl = document.getElementById("llmBaseUrl").value.trim();
  const model = document.getElementById("llmModel").value.trim();
  const apiKey = document.getElementById("llmApiKey").value.trim();
  if (!apiKey) {
    showToast(state.lang === "zh" ? "请先填写 API Key" : "Please enter an API Key first");
    return;
  }

  const btn = document.getElementById("runLlmCoachBtn");
  const prevLabel = btn.textContent;
  btn.disabled = true;
  btn.textContent = state.lang === "zh" ? "AI 教练分析中..." : "Generating coaching...";

  const summary = generateMarkdownReport();
  const systemPrompt =
    state.lang === "zh"
      ? "你是一位顶级对冲基金交易心理与风控教练。根据用户的交割单复盘数据，给出犀利、具体、可立即执行的3条风控铁律与下周行动清单（严禁给出个股买卖建议）。"
      : "You are an institutional trading psychology and risk coach. Based on the trader's audit data, provide 3 sharp, actionable risk rules and a next-week execution checklist. Never give ticker buy/sell advice.";

  try {
    const res = await fetch(baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: summary },
        ],
        temperature: 0.4,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error("Empty LLM response");
    state.customCoachText = content;
    renderCoachPrescription(state.analysis);
    showToast(state.lang === "zh" ? "LLM 深度教练报告已生成！" : "Live LLM coaching generated!");
  } catch (err) {
    showToast(`LLM Error: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = prevLabel;
  }
}

/* Wire Events */
document.addEventListener("DOMContentLoaded", () => {
  const fileInput = document.getElementById("csvFileInput");
  const dropZone = document.getElementById("dropZone");

  document.getElementById("uploadBtn").addEventListener("click", () => fileInput.click());
  document.getElementById("loadUsSampleBtn").addEventListener("click", () => loadSample("us"));
  document.getElementById("loadCryptoSampleBtn").addEventListener("click", () => loadSample("crypto"));

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => loadCsvText(reader.result, file.name);
    reader.readAsText(file);
  });

  ["dragenter", "dragover"].forEach((evt) =>
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.add("drag-over");
    })
  );
  ["dragleave", "drop"].forEach((evt) =>
    dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropZone.classList.remove("drag-over");
    })
  );
  dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => loadCsvText(reader.result, file.name);
    reader.readAsText(file);
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderAll();
  });

  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.getAttribute("data-filter");
      renderTradeTable();
    });
  });

  document.getElementById("copyShareBtn").addEventListener("click", async () => {
    if (!state.analysis) return;
    const a = state.analysis;
    const post =
      state.lang === "zh"
        ? `用 TradePulse AI 跑完最近 ${a.n} 笔交易体检，直接破防了：\n• 实际净盈亏：${fmtMoney(a.netPnl)}（胜率 ${a.winRate.toFixed(1)}%）\n• 交易纪律健康分：${a.score}/100\n• 仅报复性交易(${a.revengeCount}笔) + 情绪加仓(${a.tiltCount}笔)就让我多交了 $${a.emotionalTax.toFixed(2)} 情绪税！\n• 如果管住手，账户本应是：${fmtMoney(a.simPnl)}\n果然交易最大的对手不是市场，是自己。 #交易复盘 #量化交易`
        : `Just ran an AI behavioral audit on my last ${a.n} trades with TradePulse AI:\n• Actual Net PnL: ${fmtMoney(a.netPnl)} (${a.winRate.toFixed(1)}% WR)\n• Discipline Score: ${a.score}/100\n• Avoidable Emotional Tax (revenge + tilt sizing): $${a.emotionalTax.toFixed(2)}\n• Disciplined What-If PnL: ${fmtMoney(a.simPnl)}\nMy strategy wasn't broken — my emotions were. #TradingJournal #RiskManagement`;
    try {
      await navigator.clipboard.writeText(post);
      showToast(t("toastCopied"));
    } catch {
      showToast(post.slice(0, 80) + "...");
    }
  });

  document.getElementById("exportShareCardBtn").addEventListener("click", exportShareCard);

  document.getElementById("exportReportBtn").addEventListener("click", () => {
    if (!state.analysis) return;
    if (!state.isPro) {
      openPricingModal();
      showToast(state.lang === "zh" ? "导出完整复盘报告为 Pro 会员专属功能" : "Full Markdown report export is a Pro feature");
      return;
    }
    const md = generateMarkdownReport();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TradePulse_Audit_${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t("toastExported"));
  });

  document.getElementById("toggleLlmDrawerBtn").addEventListener("click", () => {
    if (!state.isPro) {
      openPricingModal();
      return;
    }
    document.getElementById("llmDrawer").classList.toggle("hidden");
  });
  document.getElementById("runLlmCoachBtn").addEventListener("click", runLiveLlmCoach);

  // Pricing Modal & Pro License Activation
  const modal = document.getElementById("pricingModal");
  const notice = document.getElementById("checkoutNotice");
  const keyInput = document.getElementById("licenseKeyInput");
  const feedback = document.getElementById("licenseFeedback");

  document.getElementById("openPricingBtn").addEventListener("click", openPricingModal);
  document.getElementById("closePricingBtn").addEventListener("click", () => modal.classList.add("hidden"));
  document.getElementById("keepFreeBtn").addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.getElementById("activateKeyBtn").addEventListener("click", () => {
    const raw = (keyInput.value || "").trim().toUpperCase();
    if (validateLicenseKey(raw)) {
      state.isPro = true;
      state.licenseKey = raw;
      try {
        localStorage.setItem(LICENSE_STORAGE_KEY, raw);
      } catch {}
      feedback.className = "license-feedback small pos";
      feedback.textContent =
        state.lang === "zh" ? "✅ Pro 激活成功！全部高级体检与报告导出已解锁。" : "✅ Pro activated! All audits & report exports unlocked.";
      renderAll();
      setTimeout(() => modal.classList.add("hidden"), 900);
    } else {
      feedback.className = "license-feedback small neg";
      feedback.textContent =
        state.lang === "zh"
          ? "❌ 激活码格式或校验失败，请检查（格式如 TP-PRO-XXXX-XXXX-XX）。"
          : "❌ Invalid license key. Expected format: TP-PRO-XXXX-XXXX-XX.";
    }
  });

  document.getElementById("deactivateKeyBtn").addEventListener("click", () => {
    state.isPro = false;
    state.licenseKey = "";
    keyInput.value = "";
    try {
      localStorage.removeItem(LICENSE_STORAGE_KEY);
    } catch {}
    feedback.className = "license-feedback small muted";
    feedback.textContent = state.lang === "zh" ? "已切换回免费版视图。" : "Switched back to Free plan.";
    renderAll();
  });

  const handleCheckout = (tier) => {
    const cfg = window.TRADEPULSE_CONFIG || {};
    const url =
      tier === "pro"
        ? state.lang === "zh"
          ? cfg.PRO_CHECKOUT_CN || cfg.PRO_CHECKOUT_EN
          : cfg.PRO_CHECKOUT_EN || cfg.PRO_CHECKOUT_CN
        : state.lang === "zh"
          ? cfg.LIFETIME_CHECKOUT_CN || cfg.LIFETIME_CHECKOUT_EN
          : cfg.LIFETIME_CHECKOUT_EN || cfg.LIFETIME_CHECKOUT_CN;
    if (url) {
      window.open(url, "_blank", "noopener");
      return;
    }
    notice.textContent =
      state.lang === "zh"
        ? "💡 老板提示：把爱发电/面包多或 LemonSqueezy 的商品链接填入 products/trade-pulse-ai/config.js，点这里就会直接跳转收钱页面！（现在可先在上方输入框粘贴测试激活码体验 Pro 解锁）"
        : "💡 Owner Tip: Add your LemonSqueezy / Gumroad checkout URL in products/trade-pulse-ai/config.js to enable live checkout! (You can test Pro unlock right above using a generated license key.)";
    notice.classList.remove("hidden");
  };
  document.getElementById("checkoutProBtn").addEventListener("click", () => handleCheckout("pro"));
  document.getElementById("checkoutLifeBtn").addEventListener("click", () => handleCheckout("lifetime"));

  syncProUI();
  // Auto-load US Stocks sample on initial visit so user sees value immediately
  loadSample("us");
});

/* A strict presentation boundary: never copy diagnostics, filenames or trade notes
   into this model. Both the renderer and its tests consume these safe fields. */
function buildShareCardModel(analysis, opts = {}) {
  const a = analysis;
  const zh = (opts.lang || state.lang) === "zh";
  const privacyMode = opts.privacyMode !== false;
  const finite = v => Number.isFinite(v) ? v : 0;
  const actual = (a.actualCurve?.length ? a.actualCurve : [0]).map(finite);
  const simulated = (a.simCurve?.length ? a.simCurve : [0]).map(finite);
  // Shared absolute-PnL scale, not starting capital: works with losses and zero PnL.
  const scale = Math.max(1, finite(a.grossProfit) + finite(a.grossLoss));
  const curve = values => values.map(v => privacyMode ? 100 + v / scale * 100 : v);
  const lift = (finite(a.simPnl) - finite(a.netPnl)) / scale * 100;
  const signedPercent = v => `${v > 0 ? "+" : ""}${v.toFixed(1)}%`;
  const candidates = [
    ["Revenge Trading", "报复性交易", a.revengeCount, Math.max(0, -finite(a.revengePnl)), "Take a cooldown after losses.", "亏损后设置强制冷静期。"],
    ["Tilt Sizing", "情绪加仓", a.tiltCount, Math.max(0, -finite(a.tiltPnl)), "Keep position sizes consistent.", "保持仓位规模一致。"],
    ["Disposition Effect", "处置效应", a.avgWinHold > 0 && a.avgLossHold > a.avgWinHold * 1.15 ? a.losses : 0, finite(a.grossLoss), "Pre-plan exits before entry.", "入场前制定离场计划。"],
    ["Overtrading", "过度交易", a.overtradeDaysCount, Math.max(0, -finite(a.overtradePnl)), "Set a daily trade limit.", "设定每日交易次数上限。"],
    ["Toxic Window", "毒性时段", finite(a.worstWdVal) < 0 ? a.weekdayCounts?.[a.worstWd] : 0, Math.max(0, -finite(a.worstWdVal)), "Review your weakest weekday.", "复盘表现最弱的交易日。"],
    ["Fee Drag", "手续费磨损", a.feeRatio >= 8 ? a.n : 0, Math.max(0, finite(a.totalFees)), "Reduce friction and trading frequency.", "降低摩擦成本与交易频率。"],
  ].filter(c => c[2] > 0).sort((x, y) => y[3] - x[3]);
  const top = candidates[0];
  return {
    privacyMode, lang: zh ? "zh" : "en", score: Math.max(0, Math.min(100, finite(a.score))),
    title: zh ? "TradePulse AI · 交易情绪体检报告" : "TradePulse AI · Behavioral Audit",
    scoreLabel: zh ? "交易纪律评分" : "Discipline Score",
    privacyLabel: privacyMode ? (zh ? "隐私模式已开启 · 金额已隐藏" : "PRIVACY ON · AMOUNTS HIDDEN") : (zh ? "隐私模式已关闭 · 含金额" : "PRIVACY OFF · AMOUNTS VISIBLE"),
    kpis: [
      { label: zh ? "总交易笔数" : "Total Trades", value: String(a.n) },
      { label: zh ? "胜率" : "Win Rate", value: `${finite(a.winRate).toFixed(1)}%` },
      { label: zh ? "盈亏比因子" : "Profit Factor", value: a.profitFactor >= 99 ? "∞" : finite(a.profitFactor).toFixed(2) },
      { label: zh ? "净收益" : "Net Result", value: privacyMode ? (zh ? "已脱敏" : "Masked") : fmtMoney(finite(a.netPnl)) },
    ],
    whatIfLabel: zh ? "纪律模拟净收益" : "What-If Disciplined Net P&L",
    whatIfValue: privacyMode ? `${zh ? "相对提升" : "What-If Lift"}: ${signedPercent(lift)}` : fmtMoney(finite(a.simPnl)),
    liftNote: zh ? "提升以累计绝对盈亏为基准；模拟不代表未来收益。" : "Lift uses total absolute P&L; simulation is not a forecast.",
    leakLabel: zh ? "首要行为漏洞 · 按负面盈亏影响排序" : "TOP BEHAVIORAL LEAK · RANKED BY NEGATIVE P&L IMPACT",
    leak: top ? {
      title: top[zh ? 1 : 0], count: `${top[2]} ${zh ? "笔 / 日（依类别）" : "trades / days (by category)"}`,
      insight: `${top[zh ? 5 : 4]} ${privacyMode ? `${zh ? "相对影响" : "Relative impact"}: ${(top[3] / scale * 100).toFixed(1)}%` : `${zh ? "负面盈亏规模" : "Negative P&L exposure"}: ${fmtMoney(-top[3])}`}`,
    } : { title: zh ? "未检测到明显漏洞" : "No significant leak detected", count: "0", insight: zh ? "继续积累样本，保持纪律。" : "Keep logging trades and following your rules." },
    chartTitle: zh ? "实际 vs 纪律模拟" : "Actual vs What-If Disciplined",
    chartNote: privacyMode ? (zh ? "相对盈亏指数 · 起点 100 · 非账户收益率" : "Relative P&L index · starts at 100 · not account returns") : (zh ? "累计净盈亏" : "Cumulative Net P&L"),
    actualLabel: zh ? "实际曲线" : "Actual Curve", simulatedLabel: zh ? "纪律模拟曲线" : "What-If Disciplined Curve",
    actualCurve: curve(actual), simCurve: curve(simulated),
    footer: "mirakalada-sketch.github.io/trade-pulse-ai",
    disclaimer: "100% Local Privacy · Educational Analytics Only (Not Financial Advice)",
  };
}

function renderShareCardCanvas(analysis, opts = {}) {
  const m = buildShareCardModel(analysis, opts);
  const canvas = document.createElement("canvas");
  // Fixed export resolution is independent of screen size and device pixel ratio.
  canvas.width = 1200; canvas.height = 1500;
  const c = canvas.getContext("2d");
  if (!c) throw new Error("Canvas unavailable");
  const text = (s, x, y, size = 24, color = "#E6EDF7", weight = 400, maxWidth = 1080) => {
    c.font = `${weight} ${size}px system-ui, 'Microsoft YaHei', sans-serif`;
    c.fillStyle = color; c.fillText(s, x, y, maxWidth);
  };
  const box = (x,y,w,h) => { c.fillStyle = "#131B2E"; c.beginPath(); c.roundRect(x,y,w,h,20); c.fill(); };
  c.fillStyle = "#0B1020"; c.fillRect(0,0,1200,1500);
  c.fillStyle = "#3B82F6"; c.fillRect(0,0,1200,8);
  box(56,50,68,68); text("TP",68,96,32,"#10B981",800);
  text("TRADEPULSE AI",144,96,30,"#E6EDF7",800);
  text(m.title,56,170,38,"#E6EDF7",700,1088);
  text(m.privacyLabel,56,215,20,"#10B981",600);
  box(56,250,1088,190);
  text(m.scoreLabel,88,307,25,"#8B9BB4");
  text(`${m.score} / 100`,88,387,64,"#E6EDF7",800);
  c.lineWidth = 14; c.strokeStyle = "#25324A"; c.beginPath(); c.arc(1034,345,63,0,Math.PI*2); c.stroke();
  c.strokeStyle = m.score >= 80 ? "#10B981" : m.score >= 60 ? "#F59E0B" : "#EF4444";
  c.beginPath(); c.arc(1034,345,63,-Math.PI/2,-Math.PI/2 + Math.PI*2*m.score/100); c.stroke();
  text(String(m.score),998,359,38,"#E6EDF7",800,80);
  m.kpis.forEach((k,i) => { const x=56+i*277; box(x,464,257,136); text(k.label,x+18,505,20,"#8B9BB4",400,221); text(k.value,x+18,565,34,"#E6EDF7",700,221); });
  text(m.whatIfLabel,56,647,23,"#8B9BB4");
  text(m.whatIfValue,56,695,38,"#10B981",700);
  text(m.liftNote,56,733,19,"#8B9BB4");
  box(56,765,1088,190);
  text(m.leakLabel,80,802,18,"#F59E0B",700,1040);
  text(m.leak.title,80,856,34,"#E6EDF7",700,760);
  text(m.leak.count,855,856,20,"#F59E0B",600,260);
  text(m.leak.insight,80,911,23,"#8B9BB4",400,1035);
  text(m.chartTitle,56,1008,30,"#E6EDF7",700);
  text(m.chartNote,56,1043,19,"#8B9BB4");
  const values = [...m.actualCurve,...m.simCurve];
  const lo = Math.min(...values), hi = Math.max(...values), span = hi-lo || 1;
  const y = v => 1290-(v-lo)/span*175;
  for(let i=0;i<=4;i++) {
    const value=lo+span*i/4, yy=y(value);
    c.strokeStyle="#25324A"; c.lineWidth=1; c.beginPath(); c.moveTo(180,yy); c.lineTo(1120,yy); c.stroke();
    text(m.privacyMode ? value.toFixed(1) : fmtMoney(value),56,yy+6,18,"#8B9BB4",400,116);
  }
  const line = (points,color,dashed) => {
    c.strokeStyle=color; c.lineWidth=5; c.setLineDash(dashed ? [12,8] : []); c.beginPath();
    points.forEach((v,i) => { const x=180+i/Math.max(1,points.length-1)*940; if(i) c.lineTo(x,y(v)); else c.moveTo(x,y(v)); }); c.stroke(); c.setLineDash([]);
  };
  line(m.simCurve,"#10B981",true); line(m.actualCurve,"#3B82F6",false);
  text("— " + m.actualLabel,180,1340,21,"#3B82F6");
  text("– – " + m.simulatedLabel,540,1340,21,"#10B981");
  text(m.footer,56,1418,25,"#E6EDF7",600);
  text(m.disclaimer,56,1460,20,"#8B9BB4");
  return canvas;
}

async function exportShareCard() {
  if (!state.analysis) return;
  const button = document.getElementById("exportShareCardBtn");
  const opts = { lang: state.lang, privacyMode: document.getElementById("sharePrivacyToggle").checked };
  button.disabled = true;
  try {
    if (document.fonts?.ready) await document.fonts.ready;
    const canvas = renderShareCardCanvas(state.analysis, opts);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("PNG encoding failed");
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "tradepulse-audit-card.png";
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t("shareExported"));
  } catch {
    showToast(t("shareExportFailed"));
  } finally {
    button.disabled = false;
  }
}
