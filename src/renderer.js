// 显示应用版本
window.electronAPI.getAppVersion().then((version) => {
  document.getElementById("version").textContent = `版本: v${version}`;
});

// 计数器功能
let count = 0;
const btn = document.getElementById("counter-btn");
btn.addEventListener("click", () => {
  count++;
  btn.textContent = `点击计数: ${count}`;
});

// Ping 测试
window.electronAPI.ping().then((result) => {
  document.getElementById("ping-result").textContent = `Ping: ${result}`;
});
