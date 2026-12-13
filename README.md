# 单词记忆纸

把查词结果排成 **可打印的记忆纸**（1 / 3 / 5 天勾选），而不是数字闪卡。

查词 → 勾选释义 → 双栏（可调）预览 → 导出 PDF。支持普通 / 难记 / 看义写词三种纸型。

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

```bash
npm install
npm start
```

打包（Windows）：

```bash
npm run dist          # 便携目录 + NSIS
npm run dist:portable # 仅便携目录
```

## 配置仓库地址（上传 GitHub 后）

1. 创建仓库（可先 **Private**），推送代码。  
2. 编辑 `package.json`：把 `repository.url` / `homepage` / `bugs.url` 里的 `OWNER` 换成你的 GitHub 用户名或组织名。  
3. 应用内「帮助 → 检查更新 / 项目主页」会自动使用该地址。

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

**导入**（侧栏「导入」或「导入剪贴板」）：每行或每列一个单词即可，支持 `.txt` / `.csv` / `.tsv` / `.docx` 与剪贴板文本。音标与释义按当前词典自动查询；未查到的词在预览中标红，可点击修改。

**导出 CSV** 默认列（设置里可勾选）：

```text
word,phoneticUk,phoneticUs,meaning
```

## 隐私与第三方服务

- 词表与设置保存在 **本机**，本应用无自有后端、不会上传词表。
- **在线查词**时，输入的单词会请求第三方公开接口：
  - [Free Dictionary API](https://dictionaryapi.dev/)（英英）
  - 有道词典公开接口 `dict.youdao.com`（汉义 / 音标 / 发音）
- 本地词库模式默认不联网；若开启回退在线，或试听发音，仍可能访问有道。
- 请勿将含隐私的词表提交到公开仓库。

详见应用菜单 **帮助 → 隐私与第三方服务**，以及 [SECURITY.md](./SECURITY.md)。

## 与同类工具的区别

| | 本项目 | 典型默写生成器 | Anki / 打字练习 |
| --- | --- | --- | --- |
| 主交付物 | 可打印记忆纸 + PDF | 默写卷 | 数字复习 / 打字 |
| 查词 | 应用内交互勾选 | 常需自备词表 | 另说 |
| 复习形态 | 纸面 1/3/5 勾选 | 默写 | SRS / 键盘 |

## 开发与贡献

见 [CONTRIBUTING.md](./CONTRIBUTING.md)、[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

第三方组件说明见 [NOTICE](./NOTICE)。

## 许可

[MIT](./LICENSE)

第三方数据：ECDICT 等请遵循其各自许可；本仓库不附带词典数据文件。
