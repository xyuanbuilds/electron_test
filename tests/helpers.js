const { _electron: electron } = require("@playwright/test");
const path = require("path");

/**
 * 启动 Electron 应用并返回 app 和 firstWindow
 * @returns {Promise<{ app: import('@playwright/test').ElectronApplication, window: import('@playwright/test').Page }>}
 */
async function launchApp() {
  const app = await electron.launch({
    args: [path.join(__dirname, "..", "src", "main.js")],
    env: {
      ...process.env,
      NODE_ENV: "test",
    },
  });

  const window = await app.firstWindow();
  // 等待页面加载完成
  await window.waitForLoadState("domcontentloaded");
  return { app, window };
}

module.exports = { launchApp };
