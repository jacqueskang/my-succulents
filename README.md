# 多肉植物目录

- `plants.json` 是植物数据源。
- `plants.md` 是从 JSON 生成的 Notebook 检索文档。
- 每个最低/最高温度值需有物种/品种对应的可靠来源；来源保存在 `temperatureSources` 中，没有明确证据时温度留为 `null`。
- `family` 和 `genus` 保存植物的科与属；学名（含种名）保存在 `name` 中。
- `nativeRange` 保存有来源支持的原生分布区；未知时为 `null`。GBIF 的观察/采集地点不直接视为原生分布。
- `winterWaterStop` 表示冬季休眠期间是否需要彻底断水：`true` = 需要，`false` = 不要求彻底断水，`null` = 未核实。`false` 不代表按正常频率浇水。
- `careTip` 保存简短养护建议；未查证前为 `null`，网页会显示“待补充/核实”。
- 温度证据覆盖显示来源覆盖情况：高（每项已填写温度至少两条不同链接来源）、中（每项至少一条）、低（只覆盖部分已填写温度）、未核实（没有已核实来源）；它不自动判断来源间是否一致。
- 巴黎冬季估算仅依据 `minTemp`：≤ -2°C 标记为需防雨/遮蔽，否则建议入室；不估算露天淋雨耐受。缺少 `minTemp` 时待评估。
- 运行 `node scripts/sync-plants-markdown.js` 可手动重新生成 Markdown。

本仓库的 pre-commit hook 会自动生成并暂存更新后的 `plants.md`。新克隆仓库后启用 hook：

```sh
# macOS/Linux：确保 hook 可执行
chmod +x .githooks/pre-commit

git config core.hooksPath .githooks
```
