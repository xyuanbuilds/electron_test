const { test, expect } = require('@playwright/test');
const { launchApp } = require('./helpers');

/** @type {import('@playwright/test').ElectronApplication} */
let app;
/** @type {import('@playwright/test').Page} */
let window;

test.beforeAll(async () => {
  const result = await launchApp();
  app = result.app;
  window = result.window;
});

test.afterAll(async () => {
  if (app) {
    await app.close();
  }
});

test.describe('IPC 通信测试', () => {
  test('get-app-version 应该返回版本号', async () => {
    const version = await app.evaluate(async ({ ipcMain }) => {
      // 通过 electron 主进程 API 获取 app 版本
      const { app } = require('electron');
      return app.getVersion();
    });
    expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  });

  test('ping 应该返回 pong', async () => {
    // 在渲染进程中通过 preload 暴露的 API 进行 IPC 调用
    const result = await window.evaluate(async () => {
      return await window.electronAPI.ping();
    });
    expect(result).toBe('pong');
  });
});

test.describe('跨平台兼容性测试', () => {
  test('应该正确识别当前平台', async () => {
    const platform = await app.evaluate(async () => {
      return process.platform;
    });
    // 当前平台应该是 darwin (macOS) 或 win32 (Windows)
    expect(['darwin', 'win32', 'linux']).toContain(platform);
    console.log(`当前测试平台: ${platform}`);
  });

  test('app.getPath 应该返回有效路径', async () => {
    const userData = await app.evaluate(async ({ app }) => {
      return app.getPath('userData');
    });
    expect(userData).toBeTruthy();
    expect(typeof userData).toBe('string');
    console.log(`userData 路径: ${userData}`);
  });

  test('窗口应该可以最小化和恢复', async () => {
    await app.evaluate(async ({ BrowserWindow }) => {
      const win = BrowserWindow.getAllWindows()[0];
      win.minimize();
    });

    const isMinimized = await app.evaluate(async ({ BrowserWindow }) => {
      const win = BrowserWindow.getAllWindows()[0];
      return win.isMinimized();
    });
    expect(isMinimized).toBe(true);

    // 恢复窗口
    await app.evaluate(async ({ BrowserWindow }) => {
      const win = BrowserWindow.getAllWindows()[0];
      win.restore();
    });

    const isVisible = await app.evaluate(async ({ BrowserWindow }) => {
      const win = BrowserWindow.getAllWindows()[0];
      return win.isVisible();
    });
    expect(isVisible).toBe(true);
  });
});
