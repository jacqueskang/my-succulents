# 多肉植物目录

- `plants.json` 是语言无关的植物核心数据源（不再存放重复的 `zh`、`nativeRange`、`careTip` 文本）。
- 多语言文案（中文 / 法语 / 英语）集中在 `locales/zh.json`、`locales/fr.json`、`locales/en.json` 中，前端通过 jsDelivr CDN 加载 `i18next` 与 `i18next-browser-languagedetector`（锁定版本并启用 SHA-384 SRI 校验）。
- `plants.md` 是从 `plants.json` 与 `locales/zh.json` 自动生成的 Notebook 检索文档。
- 每个最低/最高温度值需有物种/品种对应的可靠来源，没有明确证据时温度留为 `null`。
- `family` 和 `genus` 保存植物的科与属（中文映射位于 `locales/zh.json` 的 `families` / `genera`）；拉丁学名保存在 `name` 中。
- 俗名采用稀疏字典存放于 `locales/{zh,fr,en}.json` 的 `names["<id>"]` 中（`zh` 必填；`fr` / `en` 仅收录真正有通用俗名的品种）。
- `origins` 保存有来源支持的 ISO 国家/地区码（如 `"ZA"`、`"MX"`，渲染时由浏览器原生 `Intl.DisplayNames` 自动输出三语地名）或非国家代码（`hybrid`、`cultivar`、`selection`、`region:*`）；可选的 `originSub` 保存二级产地备注键。
- `winterWaterStop` 表示冬季休眠期间是否需要彻底断水：`true` = 需要，`false` = 不要求彻底断水，`null` = 未核实。`false` 不代表按正常频率浇水。
- 养护建议由 `care-generator.js` 根据 `light`、`season`、`minTemp`、`winterWaterStop`、`family`/`genus` 与可选的特殊习性标签 `traits` 自动生成三语表达。
- 巴黎冬季估算由 `paris-classification.js` 统一分为 5 档：`rainHardy && minTemp ≤ -8°C`（全年露养耐雨）、`≤ -8°C`（防雨阳台过冬）、`-7°C ~ -1°C`（轻霜缓冲，寒潮预警临搬）、`0°C ~ +4°C`（霜前入室冷亮窗台）、`≥ +5°C`（早入室温暖室内）；缺少 `minTemp` 时待评估。
- 运行 `node scripts/sync-plants-markdown.js` 可手动重新生成 Markdown。
- 运行 `node scripts/generate-thumbs.js` 可增量生成/更新 `photos/thumbs/` 下的 WebP 缩略图。
- 运行 `node scripts/validate-plants.js` 可校验 `plants.json`、本地实拍/缩略图一致性与三语 `locales/*.json` 键完整性。

本仓库的 pre-commit hook 会自动校验并暂存更新后的 `plants.md`。新克隆仓库后启用 hook：

```sh
# macOS/Linux：确保 hook 可执行
chmod +x .githooks/pre-commit

git config core.hooksPath .githooks
```
