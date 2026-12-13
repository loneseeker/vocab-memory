# 安全政策

## 支持的版本

请尽量使用 GitHub Releases（或自行从源码构建）中的最新版本。

## 报告漏洞

如果你发现安全问题，请**不要**公开提 Issue。

请通过 GitHub 仓库的 **Security → Advisories**（私有也可先建 Draft Advisory），或联系仓库维护者私信说明：

- 影响范围与复现步骤
- 你使用的版本号（关于对话框 / `package.json`）
- 可选的修复建议

我们会尽快确认并在修复后公开致谢（除非你希望匿名）。

## 应用安全相关说明

- 词表与设置默认保存在本机，应用无自有后端。
- 在线查词会向第三方公开接口发送**单词文本**（有道、Free Dictionary API）；详见 [README](./README.md#隐私与第三方服务)。
- 渲染进程启用 `contextIsolation`，未开启 `nodeIntegration`。
