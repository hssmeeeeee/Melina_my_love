// افکت کوچک و سبک برای صفحه‌ی اصلی
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => link.style.opacity = ".75");
  });
});
