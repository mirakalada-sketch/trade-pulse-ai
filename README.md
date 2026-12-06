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
