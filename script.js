const translations = {
  "zh-Hant": {
    "nav.about": "關於我",
    "nav.works": "成果",
    "nav.interests": "興趣",
    "nav.contact": "聯絡",
    "theme.toggle": "淺色模式",
    "hero.eyebrow": "玩家一號已登入",
    "hero.name": "林星躍 Nova Pixel",
    "hero.tagline": "像素世界裡的全端冒險者，熱愛打造有速度感、故事感與互動感的數位體驗。",
    "hero.ctaPrimary": "查看成果",
    "hero.ctaSecondary": "聯絡我",
    "hero.statA": "年創作經驗",
    "hero.statB": "個完成專案",
    "hero.statC": "個奇怪點子",
    "about.title": "關於我",
    "about.card1Title": "角色設定",
    "about.card1Body": "我是虛構創作者 Nova Pixel，白天設計介面、夜晚調校動畫節奏，專長是把複雜資訊變成直覺又有趣的互動流程。",
    "about.card2Title": "技能樹",
    "about.card2Body": "擅長前端開發、品牌視覺、動態設計與敘事型網頁。喜歡把使用者旅程當成遊戲關卡逐步推進。",
    "about.card3Title": "工作信條",
    "about.card3Body": "好設計不是堆砌效果，而是讓每個細節都帶著目的前進。我重視節奏、反饋與情緒，讓產品看起來有生命。",
    "works.title": "成果",
    "works.item1Title": "Arcade Shop 改版計畫",
    "works.item1Body": "為潮流電商打造像遊戲主機介面的品牌網站，提升停留時間 38%，並建立可重用的設計模組。",
    "works.item2Title": "Museo Quest 展覽互動頁",
    "works.item2Body": "結合視差、音效提示與任務式導覽，讓線上展覽更像一場探索旅程，活動轉換率提升 27%。",
    "works.item3Title": "Indie Dev 個人品牌包裝",
    "works.item3Body": "從視覺識別、作品集到社群模板整體規劃，協助獨立開發者建立鮮明且一致的線上形象。",
    "interests.title": "興趣",
    "interests.item1": "蒐集復古掌機與像素美術設定集",
    "interests.item2": "為日常靈感製作 lo-fi 與 chiptune 播放清單",
    "interests.item3": "參加 Game Jam，練習在限制內快速創作",
    "interests.item4": "把旅行照片重新繪製成像素場景",
    "contact.title": "聯絡方式",
    "contact.body": "如果你想一起做點新鮮、有節奏感又帶點遊戲魂的專案，歡迎發訊息給我。"
  },
  en: {
    "nav.about": "About",
    "nav.works": "Works",
    "nav.interests": "Interests",
    "nav.contact": "Contact",
    "theme.toggle": "Light Mode",
    "hero.eyebrow": "Player One Logged In",
    "hero.name": "Nova Pixel",
    "hero.tagline": "A full-stack adventurer in a pixel world, crafting digital experiences with momentum, story, and playful interaction.",
    "hero.ctaPrimary": "See Works",
    "hero.ctaSecondary": "Contact Me",
    "hero.statA": "Years of making",
    "hero.statB": "Projects completed",
    "hero.statC": "Odd ideas stored",
    "about.title": "About Me",
    "about.card1Title": "Character Sheet",
    "about.card1Body": "I am the fictional creator Nova Pixel. I design interfaces by day, tune animation rhythm at night, and turn complex information into intuitive and playful flows.",
    "about.card2Title": "Skill Tree",
    "about.card2Body": "My strengths include frontend development, brand visuals, motion design, and narrative web experiences. I like shaping user journeys like game levels.",
    "about.card3Title": "Work Philosophy",
    "about.card3Body": "Good design is not about stacking effects. Every detail should move with purpose. I focus on pacing, feedback, and emotion so products feel alive.",
    "works.title": "Featured Works",
    "works.item1Title": "Arcade Shop Refresh",
    "works.item1Body": "Built a game-console-inspired ecommerce website, increasing average session time by 38% while introducing reusable design modules.",
    "works.item2Title": "Museo Quest Exhibition Page",
    "works.item2Body": "Blended parallax, sound prompts, and mission-style navigation to make an online exhibition feel exploratory, lifting conversions by 27%.",
    "works.item3Title": "Indie Dev Brand Kit",
    "works.item3Body": "Created an end-to-end identity system spanning visual branding, portfolio structure, and social assets for a sharper online presence.",
    "interests.title": "Interests",
    "interests.item1": "Collecting retro handhelds and pixel-art design books",
    "interests.item2": "Curating lo-fi and chiptune playlists for everyday inspiration",
    "interests.item3": "Joining game jams to create quickly within constraints",
    "interests.item4": "Redrawing travel photos as pixel scenes",
    "contact.title": "Contact",
    "contact.body": "If you want to build something fresh, rhythmic, and game-inspired together, send me a message."
  }
};

const root = document.documentElement;
const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("siteNav");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const navLinks = document.querySelectorAll(".nav a");

let currentLang = "zh-Hant";
let currentTheme = "dark";

function applyTranslations(lang) {
  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[lang][key]) {
      node.textContent = translations[lang][key];
    }
  });

  langToggle.textContent = lang === "zh-Hant" ? "EN" : "中文";
  document.title = lang === "zh-Hant" ? "Nova Pixel | 個人網站" : "Nova Pixel | Personal Page";
  root.lang = lang;
  updateThemeButtonLabel();
}

function updateThemeButtonLabel() {
  if (currentLang === "zh-Hant") {
    themeToggle.textContent = currentTheme === "dark" ? "淺色模式" : "深色模式";
  } else {
    themeToggle.textContent = currentTheme === "dark" ? "Light Mode" : "Dark Mode";
  }
}

function toggleLanguage() {
  currentLang = currentLang === "zh-Hant" ? "en" : "zh-Hant";
  applyTranslations(currentLang);
}

function toggleTheme() {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  root.dataset.theme = currentTheme;
  updateThemeButtonLabel();
}

function closeMobileMenu() {
  root.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function toggleMobileMenu() {
  const isOpen = root.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function initAnimations() {
  if (typeof gsap === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".topbar", {
    y: -80,
    opacity: 0,
    duration: 0.8,
    ease: "steps(8)"
  });

  gsap.from(".hero-copy > *", {
    y: 36,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "back.out(1.4)"
  });

  gsap.from(".avatar-card", {
    scale: 0.84,
    rotate: -4,
    opacity: 0,
    duration: 1,
    ease: "elastic.out(1, 0.5)"
  });

  gsap.to(".floating-badges span", {
    y: -10,
    duration: 1.1,
    repeat: -1,
    yoyo: true,
    stagger: 0.14,
    ease: "sine.inOut"
  });

  gsap.to(".avatar-face", {
    y: 8,
    duration: 1.4,
    repeat: -1,
    yoyo: true,
    ease: "steps(6)"
  });

  gsap.utils.toArray(".section").forEach((section) => {
    gsap.from(section.querySelectorAll(".section-head, .card, .project-card, .interest-chip, .contact-card, .contact-copy"), {
      scrollTrigger: {
        trigger: section,
        start: "top 75%"
      },
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: "power2.out"
    });
  });

  gsap.to(".pixel-noise", {
    backgroundPositionX: 24,
    backgroundPositionY: 18,
    duration: 2,
    repeat: -1,
    ease: "steps(6)"
  });
}

langToggle.addEventListener("click", toggleLanguage);
themeToggle.addEventListener("click", toggleTheme);
menuToggle.addEventListener("click", toggleMobileMenu);
navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMobileMenu();
  }
});

applyTranslations(currentLang);
initAnimations();
