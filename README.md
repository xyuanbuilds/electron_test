# Electron Test — 跨平台测试环境

一个完整的 Electron 应用测试环境，支持在 **macOS** 和 **Windows** 上同时运行自动化测试。

## 技术栈

| 组件                 | 用途                                |
| -------------------- | ----------------------------------- |
| **Electron**         | 桌面应用框架                        |
| **Playwright**       | E2E 自动化测试（原生支持 Electron） |
| **GitHub Actions**   | 跨平台 CI/CD                        |
| **electron-builder** | 跨平台打包构建                      |

## 项目结构

```
electron_test/
├── src/
│   ├── main.js         # Electron 主进程
│   ├── preload.js      # 预加载脚本 (IPC 桥接)
│   ├── index.html      # 渲染进程页面
│   └── renderer.js     # 渲染进程逻辑
├── tests/
│   ├── helpers.js      # 测试工具函数
│   ├── app.spec.js     # 应用 UI / 窗口测试
│   └── ipc.spec.js     # IPC 通信 & 跨平台测试
├── .github/
│   └── workflows/
│       └── test.yml    # GitHub Actions 跨平台 CI
├── playwright.config.js
└── package.json
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动应用（开发）

```bash
npm start
```

### 运行测试

```bash
npm test
```

### 查看测试报告

```bash
npx playwright show-report
```

## 跨平台 CI

推送到 `main` 分支或提交 PR 时，GitHub Actions 会自动在以下平台运行测试：

- **macOS** (`macos-latest`)
- **Windows** (`windows-latest`)

每次运行会生成：

- HTML 测试报告（作为 Artifact 上传）
- 失败时的截图（作为 Artifact 上传）

## 测试覆盖范围

### app.spec.js — 应用基础测试

- ✅ 窗口正常打开
- ✅ 窗口可见性
- ✅ 窗口尺寸
- ✅ 页面标题 & 内容
- ✅ 版本号显示
- ✅ IPC Ping/Pong
- ✅ 按钮点击交互

### ipc.spec.js — 通信 & 平台测试

- ✅ IPC 消息传递
- ✅ 平台识别
- ✅ 系统路径获取
- ✅ 窗口最小化 / 恢复

## 添加新测试

在 `tests/` 目录下创建 `*.spec.js` 文件：

```javascript
const { test, expect } = require("@playwright/test");
const { launchApp } = require("./helpers");

let app, window;

test.beforeAll(async () => {
  ({ app, window } = await launchApp());
});

test.afterAll(async () => {
  await app?.close();
});

test("我的新测试", async () => {
  // 测试渲染进程
  const text = await window.locator("h1").textContent();
  expect(text).toBe("Electron Test App");

  // 测试主进程
  const platform = await app.evaluate(() => process.platform);
  console.log(`运行在: ${platform}`);
});
```
