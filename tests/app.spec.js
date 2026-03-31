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

test.describe('窗口基础测试', () => {
  test('应用窗口应该正常打开', async () => {
    const title = await window.title();
    expect(title).toBe('Electron Test App');
  });

  test('窗口应该可见', async () => {
    const isVisible = await app.evaluate(async ({ BrowserWindow }) => {
      const mainWindow = BrowserWindow.getAllWindows()[0];
      return mainWindow.isVisible();
    });
    expect(isVisible).toBe(true);
  });

  test('窗口尺寸应该正确', async () => {
    const { width, height } = await app.evaluate(async ({ BrowserWindow }) => {
      const mainWindow = BrowserWindow.getAllWindows()[0];
      const [width, height] = mainWindow.getSize();
      return { width, height };
    });
    expect(width).toBeGreaterThanOrEqual(800);
    expect(height).toBeGreaterThanOrEqual(600);
  });
});

test.describe('页面内容测试', () => {
  test('标题应该正确显示', async () => {
    const heading = await window.locator('h1').textContent();
    expect(heading).toBe('Electron Test App');
  });

  test('版本号应该显示', async () => {
    // 等待版本信息加载
    await window.waitForFunction(() => {
      const el = document.getElementById('version');
      return el && el.textContent && el.textContent.includes('v');
    });
    const versionText = await window.locator('#version').textContent();
    expect(versionText).toMatch(/版本: v\d+\.\d+\.\d+/);
  });

  test('Ping 应该返回 pong', async () => {
    await window.waitForFunction(() => {
      const el = document.getElementById('ping-result');
      return el && el.textContent && el.textContent.includes('pong');
    });
    const pingResult = await window.locator('#ping-result').textContent();
    expect(pingResult).toBe('Ping: pong');
  });
});

test.describe('交互测试', () => {
  test('点击计数器应该递增', async () => {
    const btn = window.locator('#counter-btn');

    // 初始值
    await expect(btn).toHaveText('点击计数: 0');

    // 点击 3 次
    await btn.click();
    await expect(btn).toHaveText('点击计数: 1');

    await btn.click();
    await expect(btn).toHaveText('点击计数: 2');

    await btn.click();
    await expect(btn).toHaveText('点击计数: 3');
  });
});
