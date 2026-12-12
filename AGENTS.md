# Workspace Rules (`我的植物`)

## Terminal & Google DriveFS (`G:\`)
- This workspace lives on Google DriveFS (`G:\我的云端硬盘\我的植物`), which is inaccessible inside the standard Windows sandbox (`Access denied` / `Permission denied` / `MODULE_NOT_FOUND`).
- **User preference**: Do **not** waste a turn trying sandboxed first for terminal commands that read/write `G:\` (e.g., `git`, `node`, `python`, `Copy-Item`, `Remove-Item`, `Get-ChildItem`) or access external networks (`amazon.fr`, `api.inaturalist.org`). Run them directly with `BypassSandbox: true`.
- Keep pure local/scratch commands that do not touch `G:\` or the network inside the sandbox.
- Never run parallel `edit_file` calls on the same file on `G:\` (DriveFS sync race can drop edits); edit the same file sequentially.

## Catalog Conventions
- Source of truth is `plants.json`; after editing `plants.json`, regenerate `plants.md` with `node "g:\我的云端硬盘\我的植物\scripts\sync-plants-markdown.js"`.
- Never renumber or change existing plant `id`s; new plants append at `max(id) + 1`.
