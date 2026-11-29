// ---------- ヘッダーの影（スクロールしたら付ける） ----------
const header = document.querySelector(".header");

function updateHeaderShadow() {
  if (window.scrollY > 0) {
    header.classList.add("is-scrolled");
  } else {
    header.classList.remove("is-scrolled");
  }
}

window.addEventListener("scroll", updateHeaderShadow);
updateHeaderShadow(); // 読み込んだときにも一度チェックする

// ---------- ふわっと表示 ----------
const fadeItems = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-show");
        observer.unobserve(entry.target); // 一度表示したら見張るのをやめる
      }
    });
  },
  { threshold: 0.2 } // 要素が20%見えたら表示する
);

fadeItems.forEach((item) => {
  observer.observe(item);
});

// ---------- スマホのメニュー ----------
const menuBtn = document.querySelector(".header-menu-btn");
const nav = document.querySelector(".header-nav");

function closeMenu() {
  nav.classList.remove("is-open");
  menuBtn.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "メニューを開く");
}

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuBtn.classList.toggle("is-open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
});

// メニューのリンクを押したら閉じる
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});
