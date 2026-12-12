# 多肉植物目录

- `plants.json` 是植物数据源。
- `plants.md` 是从 JSON 生成的 Notebook 检索文档。
- 每个最低/最高温度值需有物种/品种对应的可靠来源，没有明确证据时温度留为 `null`。
- `family` 和 `genus` 保存植物的科与属；学名（含种名）保存在 `name` 中。
- `nativeRange` 保存有来源支持的原生分布区；园艺杂交/栽培品种可标注 `园艺杂交种` 或 `园艺栽培品种`（若可知亲本/原产地可补充括号说明），未知时为 `null`。GBIF 的观察/采集地点不直接视为原生分布。
- `winterWaterStop` 表示冬季休眠期间是否需要彻底断水：`true` = 需要，`false` = 不要求彻底断水，`null` = 未核实。`false` 不代表按正常频率浇水。
- `careTip` 保存简短养护建议；未查证前为 `null`，网页会显示“待补充/核实”。
- 巴黎冬季估算由 `paris-classification.js` 统一分为 5 档：`rainHardy && minTemp ≤ -10°C`（全年露养耐雨）、`≤ -8°C`（防雨阳台过冬）、`-7°C ~ -1°C`（轻霜缓冲，寒潮预警临搬）、`0°C ~ +4°C`（霜前入室冷亮窗台）、`≥ +5°C`（早入室温暖室内）；缺少 `minTemp` 时待评估。
- 运行 `node scripts/sync-plants-markdown.js` 可手动重新生成 Markdown。
- 运行 `node scripts/generate-thumbs.js` 可增量生成/更新 `photos/thumbs/` 下的 WebP 缩略图。
- 运行 `node scripts/validate-plants.js` 可校验 `plants.json`、本地实拍/缩略图一致性与 `app.js` 科属中文映射。

本仓库的 pre-commit hook 会自动生成并暂存更新后的 `plants.md`。新克隆仓库后启用 hook：

```sh
# macOS/Linux：确保 hook 可执行
chmod +x .githooks/pre-commit

git config core.hooksPath .githooks
```
