import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // 单元测试目录
    include: ["tests/unit/**/*.{test,spec}.{js,ts}"],
    // 排除 Playwright E2E 测试
    exclude: ["tests/*.spec.js", "node_modules"],
    // 测试环境
    environment: "node",
    // 报告器
    reporters: ["verbose"],
    // 覆盖率配置
    coverage: {
      provider: "v8",
      include: ["src/**/*.js"],
      exclude: ["src/main.js", "src/preload.js", "src/renderer.js"],
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "./coverage",
    },
  },
});
