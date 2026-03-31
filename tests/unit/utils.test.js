import { describe, it, expect } from "vitest";
const {
  getWindowConfig,
  formatVersion,
  isValidChannel,
  getSystemSummary,
  calculateCenterPosition,
} = require("../../src/utils");

describe("getWindowConfig", () => {
  it("macOS 应返回 hiddenInset 标题栏", () => {
    const config = getWindowConfig("darwin");
    expect(config).toEqual({
      width: 800,
      height: 600,
      titleBarStyle: "hiddenInset",
    });
  });

  it("Windows 应返回 default 标题栏", () => {
    const config = getWindowConfig("win32");
    expect(config).toEqual({
      width: 800,
      height: 600,
      titleBarStyle: "default",
    });
  });

  it("Linux 应返回 default 标题栏", () => {
    const config = getWindowConfig("linux");
    expect(config.titleBarStyle).toBe("default");
  });

  it("所有平台宽度和高度应相同", () => {
    const platforms = ["darwin", "win32", "linux"];
    platforms.forEach((p) => {
      const config = getWindowConfig(p);
      expect(config.width).toBe(800);
      expect(config.height).toBe(600);
    });
  });
});

describe("formatVersion", () => {
  it("应正确格式化版本号", () => {
    expect(formatVersion("1.0.0")).toBe("v1.0.0");
    expect(formatVersion("12.3.45")).toBe("v12.3.45");
  });

  it('空值应返回"未知版本"', () => {
    expect(formatVersion("")).toBe("未知版本");
    expect(formatVersion(null)).toBe("未知版本");
    expect(formatVersion(undefined)).toBe("未知版本");
  });

  it('非法版本号应返回"无效版本号"', () => {
    expect(formatVersion("abc")).toBe("无效版本号");
    expect(formatVersion("1.0")).toBe("无效版本号");
    expect(formatVersion("1.0.0.0")).toBe("无效版本号");
    expect(formatVersion("a.b.c")).toBe("无效版本号");
  });
});

describe("isValidChannel", () => {
  it("合法频道应返回 true", () => {
    expect(isValidChannel("get-app-version")).toBe(true);
    expect(isValidChannel("ping")).toBe(true);
    expect(isValidChannel("get-system-info")).toBe(true);
  });

  it("非法频道应返回 false", () => {
    expect(isValidChannel("unknown-channel")).toBe(false);
    expect(isValidChannel("")).toBe(false);
    expect(isValidChannel("exec-command")).toBe(false);
  });
});

describe("getSystemSummary", () => {
  it("macOS 信息应正确格式化", () => {
    const summary = getSystemSummary({
      platform: "darwin",
      arch: "arm64",
      version: "1.0.0",
    });
    expect(summary).toBe("macOS (arm64) - v1.0.0");
  });

  it("Windows 信息应正确格式化", () => {
    const summary = getSystemSummary({
      platform: "win32",
      arch: "x64",
      version: "2.1.0",
    });
    expect(summary).toBe("Windows (x64) - v2.1.0");
  });

  it("Linux 信息应正确格式化", () => {
    const summary = getSystemSummary({
      platform: "linux",
      arch: "x64",
      version: "3.0.1",
    });
    expect(summary).toBe("Linux (x64) - v3.0.1");
  });

  it("未知平台应直接显示平台名", () => {
    const summary = getSystemSummary({
      platform: "freebsd",
      arch: "x64",
      version: "1.0.0",
    });
    expect(summary).toBe("freebsd (x64) - v1.0.0");
  });
});

describe("calculateCenterPosition", () => {
  it("应计算正确的居中位置", () => {
    const pos = calculateCenterPosition({
      screenWidth: 1920,
      screenHeight: 1080,
      windowWidth: 800,
      windowHeight: 600,
    });
    expect(pos).toEqual({ x: 560, y: 240 });
  });

  it("窗口与屏幕同尺寸时位置应为 (0, 0)", () => {
    const pos = calculateCenterPosition({
      screenWidth: 800,
      screenHeight: 600,
      windowWidth: 800,
      windowHeight: 600,
    });
    expect(pos).toEqual({ x: 0, y: 0 });
  });

  it("奇数差值应正确四舍五入", () => {
    const pos = calculateCenterPosition({
      screenWidth: 1921,
      screenHeight: 1081,
      windowWidth: 800,
      windowHeight: 600,
    });
    expect(pos.x).toBe(561); // (1921-800)/2 = 560.5 → 561
    expect(pos.y).toBe(241); // (1081-600)/2 = 240.5 → 241
  });
});
