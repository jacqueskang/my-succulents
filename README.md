# 多肉植物目录

- `plants.json` 是植物数据源。
- `plants.md` 是从 JSON 生成的 Notebook 检索文档。
- 运行 `node scripts/sync-plants-markdown.js` 可手动重新生成 Markdown。

本仓库的 pre-commit hook 会自动生成并暂存更新后的 `plants.md`。新克隆仓库后启用 hook：

```sh
# macOS/Linux：确保 hook 可执行
chmod +x .githooks/pre-commit

git config core.hooksPath .githooks
```
