# 单词记忆纸

把查词结果排成 **可打印的记忆纸**（1 / 3 / 5 天勾选），而不是数字闪卡。

查词 → 勾选释义 → 双栏（可调）预览 → 导出 PDF。支持普通、难记两种纸型，可用「拼写版」导出看义写词练习。

> **平台**：目前仅官方支持 **Windows x64** 打包与日常使用。macOS / Linux 可自行尝试 `electron .`，但未提供安装包脚本。

## 界面预览

![主界面预览](docs/screenshots/main.png)

## 功能

- 交互式查词：默认在线（有道公开接口 + Free Dictionary API）
- 可选 **本地词库**：ECDICT `stardict.db` / CSV，或简易 JSON
- 纸张尺寸、列数、字号、页边距可调；自定义纸张
- 导入：文本 / CSV / Word / 剪贴板；导出 CSV（列可配置）与 PDF（乱序、答案页）
- 便携数据：可写目录下旁路 `data/words.json`

## 快速开始

从源码启动需要 Node.js 22.12 或更高版本，以及 npm。

```bash
npm ci
npm start
```

首次启动会弹出简短欢迎引导（也可随时打开 **帮助 → 使用说明**）。空记忆纸上有「一键导入示例词」。

打包（Windows x64）：

```bash
npm run dist          # 便携目录 + NSIS 安装包
npm run dist:portable # 仅便携目录
npm run dist:setup    # 仅 NSIS 安装包
```

产物在 `release/`：`单词记忆纸-便携版/` 与 `安装包/*-Setup-*.exe`。

## 仓库

- 源码：https://github.com/loneseeker/vocab-memory  
- 应用内「帮助 → 检查更新 / 项目主页」读取 `package.json` 的 `repository.url`。

## 本地词库

在 **设置 → 词典来源** 选择「本地词库」，并指定文件：

| 格式 | 说明 |
| --- | --- |
| `.db` / `.sqlite` | [ECDICT](https://github.com/skywind3000/ECDICT) 的 `stardict` 表 |
| `.csv` | 含 `word` 列；可选 `phonetic` / `translation` / `definition` |
| `.json` | `{ "word": { "phonetic", "meaningsZh", "meaningsEn" } }` 或数组 |

可开启「本地未命中时回退在线」。完整 ECDICT sqlite 体积很大，首次加载会占用较多内存。

示例见 [`examples/sample-dict.json`](./examples/sample-dict.json)。

## 导入 / 导出

右侧预览工具栏的「导出预设」提供默认、期末突击、每日背诵和拼写版。选择「每日背诵」后可设置每份词数和列数。选择「默认」可撤回预设。「拼写版」会把主稿的单词留白。「导出选项」可以另外附上 0–200 页空白单词练习，保留释义并按本次导出的词序取词。超过一轮可用页数时从头重复，再附答案页（如已勾选）。

每日背诵的每份词数和列数会同步到预览。单份内容超出纸面时会续到下一页。词条筛选只影响屏幕上的预览，PDF 仍导出当前整张记忆纸。

**导入**（侧栏「导入」或「导入剪贴板」）：支持 `.txt` / `.csv` / `.tsv` / `.docx` 与剪贴板文本。纯词表可每行或每列放一个单词。CSV / TSV 带备注等额外列时，请把单词列的表头设为 `word` 或「单词」。音标与释义按当前词典自动查询；未查到的词在预览中标红，可点击修改。

**导出 CSV** 默认列（设置里可勾选）：

```text
word,phoneticUk,phoneticUs,meaning
```

CSV 用于交换词表。用「设置 → 数据」备份全部记忆纸、难词标记、待处理的导入词、设置和自定义字体，也可直接打开数据目录。恢复前会显示纸张和词条数量，并自动在数据目录的 `backups/` 中保存恢复前的数据。外部词典文件需另外备份，换电脑后可在词典设置中重新选址。

批量导入会先加入查到的词。「待处理的导入词」可以集中填写释义、逐词重试或跳过。稍后可从对应记忆纸的「处理失败词」按钮继续。

## 隐私与第三方服务

- 词表与设置保存在 **本机**，本应用无自有后端、不会上传词表。
- **在线查词**时，输入的单词会请求第三方公开接口：
  - [Free Dictionary API](https://dictionaryapi.dev/)（英英）
  - 有道词典公开接口 `dict.youdao.com`（汉义 / 音标 / 发音）
  - 自定义接口会收到查词请求，请选择你信任的服务。
- 新配置的本地词库默认关闭在线回退，已保存的回退偏好会保留。启用回退后，未命中的单词会发往所选在线接口。试听发音仍可能请求有道。
- 请勿将含隐私的词表提交到公开仓库。

详见应用菜单 **帮助 → 隐私与第三方服务**，以及 [SECURITY.md](./SECURITY.md)。

## 与同类工具的区别

| | 本项目 | 典型默写生成器 | Anki / 打字练习 |
| --- | --- | --- | --- |
| 主交付物 | 可打印记忆纸 + PDF | 默写卷 | 数字复习 / 打字 |
| 查词 | 应用内交互勾选 | 常需自备词表 | 另说 |
| 复习形态 | 纸面 1/3/5 勾选 | 默写 | SRS / 键盘 |

## 开发与贡献

推送和 Pull Request 会运行 Windows 冒烟检查及 Electron 回归测试。发布前可在 GitHub Actions 手动运行 **Windows checks**，构建产物并在临时目录启动便携版和静默安装后的应用。

见 [CONTRIBUTING.md](./CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

第三方组件说明见 [NOTICE](./NOTICE)。

## 许可

[MIT](./LICENSE)

第三方数据：ECDICT 等请遵循其各自许可；本仓库不附带词典数据文件。
