# 贡献指南

感谢关注「单词记忆纸」。参与前请阅读 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

## 开发

```bash
npm install
npm start
```

打包（**仅 Windows x64**）：

```bash
npm run dist
```

便携版数据默认写在可执行文件旁的 `data/words.json`。开发时写在项目根目录 `data/`。

新增或升级 `dependencies` 后请跑一次 `npm run dist:portable`，确认 asar 内含 `sql.js` / `jszip` 等生产依赖。

## 上传 GitHub 后

把 `package.json` 中 `repository` / `homepage` / `bugs` 的 `OWNER` 换成真实用户名，应用内「检查更新」「项目主页」才会指向你的仓库。

## 范围

本项目专注 **可打印的单词记忆纸**（查词 → 排版 → 预览 → PDF），不是 Anki / 打字练习替代品。新功能请尽量贴合「纸面复习」场景。

## 提交建议

- 保持改动聚焦；UI 变更请说明验收方式（桌面预览 / 导出 PDF）。
- 不要提交 `data/words.json`、个人词库或 `release/` 产物。
- 本地 ECDICT 等大型词典文件不要放进仓库。
- 安全问题请走 [SECURITY.md](./SECURITY.md)，不要公开 Issue。

## 许可

贡献代码默认按 MIT 授权，与仓库 `LICENSE` 一致。
