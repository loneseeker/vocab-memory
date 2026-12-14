# 单词记忆纸 / Vocab Memory

把查词结果排成 **可打印的记忆纸**，按第 1、3、5 天复习打勾。

Turn dictionary lookups into **printable vocabulary sheets** with review checkboxes for days 1, 3, and 5.

查词 → 勾选释义 → 预览排版 → 导出 PDF。支持普通、难记两种纸型，也可以生成看义写词练习。

Look up a word → Select its meanings → Preview the layout → Export a PDF. Create standard and difficult-word sheets, or turn a list into a spelling exercise.

> **平台**：目前提供 Windows x64 便携版和安装包。macOS 和 Linux 可尝试从源码运行。
>
> **Platform:** Windows x64 portable and installer builds are available. On macOS and Linux, you can try running from source.

[下载 Windows 安装包或便携版](https://github.com/loneseeker/vocab-memory/releases/latest) · [Download for Windows](https://github.com/loneseeker/vocab-memory/releases/latest)

## 界面预览 / Preview

![单词记忆纸主界面 / Vocab Memory preview](docs/screenshots/main.png)

## 功能 / Features

- **交互式查词。** 支持有道、Free Dictionary API、自定义在线接口和本地 ECDICT、CSV 或 JSON 词库。<br>
  **Interactive dictionary lookup.** Use Youdao, Free Dictionary API, a custom online provider, or a local ECDICT, CSV, or JSON dictionary.
- **可打印的排版。** 调整纸张、列数、字号和页边距，生成普通、难词或拼写练习。<br>
  **Printable layouts.** Adjust paper size, columns, type size, and margins. Create standard sheets, difficult-word sheets, or spelling exercises.
- **导入与导出。** 导入文本、CSV、TSV、Word 文件或剪贴板词表。可导出 CSV 和带答案页的 PDF。<br>
  **Import and export.** Import text, CSV, TSV, Word files, or clipboard lists. Export CSV or print-ready PDFs with optional answer pages.
- **本地数据与备份。** 词表和设置保存在本机，可以整库备份和恢复。<br>
  **Local data and backups.** Word lists and settings stay on your device, with full backup and restore.

## 快速开始 / Getting started

从源码启动需要 Node.js 22.12 或更高版本，以及 npm。

Running from source requires Node.js 22.12 or later and npm.

```sh
npm ci
npm start
```

首次启动时，先在双语弹窗中选择简体中文或 English，再进入欢迎引导。之后可在「设置 → 显示 → 界面语言」中切换。空记忆纸可以直接导入示例词。

On first launch, choose Simplified Chinese or English in the bilingual dialog to continue to the welcome guide. You can switch later in **Settings → Display → Interface language**. You can load sample words from an empty sheet.

在 Windows x64 上可运行以下命令打包。

Use the following commands to build on Windows x64.

```sh
npm run dist
npm run dist:portable
npm run dist:setup
```

构建产物位于 `release/`。应用内「帮助 → 检查更新」会打开项目的 GitHub Releases。

Build outputs go to `release/`. In the app, **Help → Check for updates** opens GitHub Releases.

## 本地词库 / Local dictionaries

打开「设置 → 词典」，将来源切换到本地词库，再选择词库文件。

Open **Settings → Dictionary**, select **Local dictionary**, and choose a file.

| 格式 / Format | 说明 / Details |
| --- | --- |
| `.db` / `.sqlite` | [ECDICT](https://github.com/skywind3000/ECDICT) 的 `stardict` 表。<br>The `stardict` table from ECDICT. |
| `.csv` | 需要 `word` 列，可附 `phonetic` / `translation` / `definition`。<br>Requires a `word` column. Phonetics, translations, and definitions are optional. |
| `.json` | 支持以单词为键的对象或词条数组。<br>Accepts an object keyed by word or an array of entries. See [sample-dict.json](./examples/sample-dict.json). |

可按需开启在线回退。完整 ECDICT SQLite 词库体积较大，首次加载可能占用较多内存。

Online fallback is optional. The full ECDICT SQLite dictionary is large and may use a significant amount of memory on first load.

## 导入与导出 / Import and export

右侧工具栏支持从文件或剪贴板导入。普通词表可每行或每列放一个单词。CSV / TSV 带备注等额外列时，请将单词列命名为 `word` 或「单词」。未查到释义的词可稍后集中补填、重试或跳过。

Use the preview toolbar to import a file or paste from the clipboard. Plain lists can use one word per line or cell. When CSV or TSV files contain notes or other fields, label the word column `word` or `单词`. Review missing meanings in one place, where you can edit, retry, or skip individual entries.

「导出预设」提供期末突击、每日背诵和拼写版。每日背诵的分组和列数会同步到预览。拼写版保留释义并把单词留白。「导出选项」还可以附加空白单词练习和答案页。词条筛选只影响预览，PDF 导出当前整张记忆纸。

**Presets** include Exam review, Daily practice, and Spelling practice. Daily practice shows the configured batches and columns in the preview. Spelling practice keeps the meanings and blanks out the words. **Export options** can add spelling exercises and answer pages. Filtering affects the preview only. The PDF contains the full current sheet.

CSV 默认导出以下列，可在设置中调整。

CSV export uses the following columns by default. You can change them in Settings.

```text
word,phoneticUk,phoneticUs,meaning
```

## 备份与隐私 / Backups and privacy

「设置 → 数据」可以备份或恢复记忆纸、难词标记、待处理词、设置和自定义字体。确认恢复前，应用会列出纸张和词条数量，并在本地保留恢复前的备份。外部词典文件需要单独备份。

Use **Settings → Data** to back up or restore sheets, difficult-word marks, pending imports, settings, and custom fonts. Before replacing current data, the app shows how many sheets and words are in the selected backup and keeps a copy of the previous data. Back up external dictionary files separately.

词表保存在本机。本应用没有后台服务。在线查词会将输入的单词发往所选的有道、Free Dictionary API 或自定义接口。本地词库默认关闭在线回退，试听发音仍可能向有道请求音频。请勿将私人词表或备份提交到公开仓库。

Word lists are stored locally. The app has no backend. Online lookups send the queried word to Youdao, Free Dictionary API, or your selected custom provider. Local dictionaries default to offline lookup. Pronunciation playback can still request audio from Youdao. Keep private word lists and backups out of public repositories.

更多说明见 [SECURITY.md](./SECURITY.md)。

See [SECURITY.md](./SECURITY.md) for details.

## 开发与贡献 / Development and contributing

推送和 Pull Request 会运行 Windows 冒烟检查及 Electron 回归测试。手动运行 **Windows checks** 还可构建产物，并在干净的 Windows runner 上验证便携版和安装包。

Pushes and pull requests run Windows smoke checks and Electron regression tests. Manually running **Windows checks** also builds and verifies the portable app and installer on a clean Windows runner.

贡献说明、行为准则和第三方组件见 [CONTRIBUTING.md](./CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) 和 [NOTICE](./NOTICE)。

For contribution instructions, community guidelines, and third-party components, see [CONTRIBUTING.md](./CONTRIBUTING.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and [NOTICE](./NOTICE).

## 许可 / License

本项目使用 [MIT](./LICENSE) 许可证。第三方数据遵循各自许可。仓库不附带完整词典数据。

The project is licensed under [MIT](./LICENSE). Third-party data remains subject to its own license. Full dictionary data is not bundled.
