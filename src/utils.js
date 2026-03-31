/**
 * 可独立测试的业务逻辑模块
 * 这些函数不依赖 Electron API，可以用 Vitest 进行单元测试
 */

/**
 * 根据平台返回默认窗口配置
 * @param {string} platform - 'darwin' | 'win32' | 'linux'
 * @returns {{ width: number, height: number, titleBarStyle: string }}
 */
function getWindowConfig(platform) {
  const base = { width: 800, height: 600 };

  if (platform === "darwin") {
    return { ...base, titleBarStyle: "hiddenInset" };
  }
  if (platform === "win32") {
    return { ...base, titleBarStyle: "default" };
  }
  return { ...base, titleBarStyle: "default" };
}

/**
 * 格式化版本号字符串
 * @param {string} version - 语义化版本号，如 '1.0.0'
 * @returns {string}
 */
function formatVersion(version) {
  if (!version || typeof version !== "string") {
    return "未知版本";
  }
  const parts = version.split(".");
  if (parts.length !== 3 || parts.some((p) => isNaN(Number(p)))) {
    return "无效版本号";
  }
  return `v${version}`;
}

/**
 * 验证 IPC 频道名是否合法
 * @param {string} channel - IPC 频道名
 * @returns {boolean}
 */
function isValidChannel(channel) {
  const allowedChannels = ["get-app-version", "ping", "get-system-info"];
  return allowedChannels.includes(channel);
}

/**
 * 生成系统信息摘要
 * @param {{ platform: string, arch: string, version: string }} info
 * @returns {string}
 */
function getSystemSummary(info) {
  const platformNames = {
    darwin: "macOS",
    win32: "Windows",
    linux: "Linux",
  };
  const platformName = platformNames[info.platform] || info.platform;
  return `${platformName} (${info.arch}) - ${formatVersion(info.version)}`;
}

/**
 * 计算窗口居中位置
 * @param {{ screenWidth: number, screenHeight: number, windowWidth: number, windowHeight: number }} params
 * @returns {{ x: number, y: number }}
 */
function calculateCenterPosition({
  screenWidth,
  screenHeight,
  windowWidth,
  windowHeight,
}) {
  return {
    x: Math.round((screenWidth - windowWidth) / 2),
    y: Math.round((screenHeight - windowHeight) / 2),
  };
}

module.exports = {
  getWindowConfig,
  formatVersion,
  isValidChannel,
  getSystemSummary,
  calculateCenterPosition,
};
