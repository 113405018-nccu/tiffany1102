const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// 手機版導覽選單：點擊按鈕展開／收合
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// 點選導覽連結後，自動收起手機版選單
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// 自動更新頁尾年份
document.getElementById("year").textContent = new Date().getFullYear();
