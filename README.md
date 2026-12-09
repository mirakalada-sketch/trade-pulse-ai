# TradePulse AI — 引擎 A（MVP #1）

中英双语、本地隐私优先的 **AI 交易复盘与情绪体检微 SaaS**。

## 核心亮点
- **零服务器成本启动**：纯静态架构，可直接 0 元部署到 Cloudflare Pages / Vercel / GitHub Pages。
- **100% 本地隐私卖点**：交割单 CSV 在用户浏览器本地解析，打消交易员上传敏感数据的顾虑。
- **6 大情绪与行为偏差检测**：报复性交易、情绪加仓（Tilt Sizing）、处置效应（死扛亏损）、过度交易日、时间黑洞、手续费磨损。
- **高传播性王炸功能**：**What-If 纪律模拟器**，用双曲线直观展示“如果你管住手，账户本应多赚多少钱（情绪税）”，一键复制小红书/X 爆款复盘文案。
- **双引擎打通**：可直接导入 `quant-engine/data/paper_trades.csv` 为你的自用量化模拟盘做体检。

## 本地运行
```powershell
python -m http.server 8080 --directory products/trade-pulse-ai
```
打开 `http://localhost:8080`。

## 10 分钟免费公网上线步骤（Cloudflare Pages）
1. 将 `products/trade-pulse-ai` 推送到 GitHub 仓库（或直接拖拽该文件夹到 Cloudflare Pages 控制台）。
2. 绑定你的自定义域名。
3. 在 `app.js` 的 `checkoutProBtn` / `checkoutLifeBtn` 中填入你的 **LemonSqueezy（海外美元收款）** 与 **国内收款入口** 链接，即刻开始冷启动变现。
# CSV import verification

Run `node tests/parser.test.mjs` from the repository root (Node.js, no packages required).

The browser parser detects IBKR Flex/Activity Trades, Futu/Moomoo, Tiger,
Binance spot/futures, OKX and Bybit execution/Closed P&L headers, as well as
the original standard CSV samples. Simplified/traditional Chinese and English
column aliases are supported. CSV parsing, normalization and FIFO matching are
entirely local; importing a file never uploads its contents.

Execution-only exports are matched FIFO by account/currency/position side and
symbol. Partial closes allocate both entry and exit fees proportionally. Open
inventory is excluded. Include the complete opening history for accurate results.
Reported net P&L (including IBKR realized and Bybit Closed P&L) is not charged
commission a second time. Generic `pnl` and Binance realized profit are gross.

Supported formatting includes UTF-8 BOM, quoted commas/newlines/escaped quotes,
CRLF, tabs/semicolons, signed commissions, accounting parentheses, grouped
numbers, asset suffixes, ISO timestamps, Unix seconds/milliseconds/microseconds,
IBKR compact dates and explicit UTC/UTC+8 headers. Invalid timestamps are skipped;
dates without an offset use the browser's local timezone.

Base-asset fees are converted at the execution price; quote-asset fees are used
directly. Third-asset fees (for example BNB on BTCUSDT) require conversion before
import and are rejected rather than silently assigned an incorrect value.
No exchange-rate service is called. Import one reporting currency at a time:
the existing dashboard displays dollar labels and does not perform FX conversion.
Inverse/coin-margined execution-only contracts need a broker-provided realized
P&L column; linear FIFO price differences are not inverse-contract accounting.


MT4/MT5 closed-position CSV/TSV and HTML Detailed Statements are supported, including signed commission and swap. Balance, credit and open-position rows are excluded. TradingView Strategy Tester/List of Trades CSV pairs Entry/Exit rows by trade number; reported P&L is already net. Exit-only rows are accepted. Without a symbol column, trades use TRADINGVIEW. Imports remain browser-local with no dependencies or network calls.
