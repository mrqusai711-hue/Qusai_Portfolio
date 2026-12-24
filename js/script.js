document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const languageToggle = document.getElementById("languageToggle");
  const backToTop = document.getElementById("backToTop");
  const progressLine = document.getElementById("progressLine");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  // القائمة المتنقلة
  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // الوضع الليلي والنهاري
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") body.classList.add("light");
  themeToggle.textContent = body.classList.contains("light") ? "☾" : "☼";
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");
    const theme = body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("portfolio-theme", theme);
    themeToggle.textContent = theme === "light" ? "☾" : "☼";
  });

  // تبديل العربية والإنجليزية
  function setLanguage(lang) {
    const isEnglish = lang === "en";
    body.dir = isEnglish ? "ltr" : "rtl";
    body.lang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = body.dir;
    document.querySelectorAll("[data-ar][data-en]").forEach(el => {
      el.innerHTML = isEnglish ? el.dataset.en : el.dataset.ar;
    });
    languageToggle.textContent = isEnglish ? "AR" : "EN";
    localStorage.setItem("portfolio-language", lang);
    document.title = isEnglish
      ? "Qusai Waddah Al-Hudhaifi | IT Student"
      : "قصي وضاح الحذيفي | مطور ومهتم بالتقنية";
    const nameInput = document.getElementById("name");
    const messageInput = document.getElementById("message");
    if (nameInput) nameInput.placeholder = isEnglish ? "Your name" : "اسمك";
    if (messageInput) messageInput.placeholder = isEnglish ? "Write your message here..." : "اكتب رسالتك هنا...";
  }
  let currentLanguage = localStorage.getItem("portfolio-language") || "ar";
  setLanguage(currentLanguage);
  languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "ar" ? "en" : "ar";
    setLanguage(currentLanguage);
  });

  // تأثير الكتابة
  const typedText = document.getElementById("typedText");
  const words = {
    ar: ["تطوير الويب", "تطبيقات الهاتف", "الأنظمة الخلفية", "حل المشكلات"],
    en: ["Web Development", "Mobile Apps", "Backend Systems", "Problem Solving"]
  };
  let wordIndex = 0, charIndex = 0, deleting = false;
  function typeLoop() {
    const list = words[currentLanguage];
    const word = list[wordIndex % list.length];
    charIndex += deleting ? -1 : 1;
    typedText.textContent = word.substring(0, charIndex);
    let delay = deleting ? 45 : 85;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1300; }
    else if (deleting && charIndex === 0) { deleting = false; wordIndex++; delay = 350; }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  // ظهور العناصر عند التمرير
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .skill-panel").forEach(el => revealObserver.observe(el));

  // شريط تقدم الصفحة وزر العودة للأعلى وتحديد القسم النشط
  const sections = [...document.querySelectorAll("main section[id]")];
  window.addEventListener("scroll", () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressLine.style.width = `${progress}%`;
    backToTop.classList.toggle("show", window.scrollY > 550);
    let active = "home";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) active = section.id;
    });
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${active}`);
    });
  }, { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // نموذج تجريبي لا يرسل البيانات إلى بريد أو خادم
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = document.getElementById("formFeedback");
    feedback.textContent = currentLanguage === "ar"
      ? "تم التحقق من الحقول تجريبياً. اربط النموذج بخدمة إرسال لتلقي الرسائل فعلياً."
      : "Form validated in demo mode. Connect a form service to receive messages.";
    contactForm.reset();
  });
});
