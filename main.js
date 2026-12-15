/* ==========================================================
   联大·拾光 —— 交互脚本
   原生 JavaScript（ES6+），无任何第三方依赖
   ========================================================== */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 主题切换 ---------- */
  const root = document.documentElement;
  const themeBtn = $(".theme-toggle");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("campus-theme", theme);
    } catch (e) {
      /* 隐私模式下忽略存储异常 */
    }
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "切换到浅色模式" : "切换到深色模式"
      );
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  /* ---------- 2. 移动端导航 ---------- */
  const navToggle = $(".nav-toggle");
  const navLinks = $(".nav-links");

  if (navToggle && navLinks) {
    const setNav = (open) => {
      navLinks.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
      navToggle.innerHTML = open
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    };

    navToggle.addEventListener("click", () => {
      setNav(!navLinks.classList.contains("is-open"));
    });

    $$("a", navLinks).forEach((a) => a.addEventListener("click", () => setNav(false)));

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* ---------- 3. 顶部导航滚动状态 ---------- */
  const header = $(".site-header");
  const toTop = $(".to-top");

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 12);
    if (toTop) toTop.classList.toggle("is-visible", y > 560);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  /* ---------- 4. 滚动出现动画 ---------- */
  const revealItems = $$(".reveal");

  if (revealItems.length) {
    if (!("IntersectionObserver" in window) || prefersReduced) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---------- 5. 数字滚动 ---------- */
  const counters = $$("[data-count]");

  function animateCount(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (counters.length && "IntersectionObserver" in window && !prefersReduced) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => countObserver.observe(el));
  } else {
    counters.forEach((el) => {
      el.textContent = el.dataset.count + (el.dataset.suffix || "");
    });
  }

  /* ---------- 6. 活动倒计时 ---------- */
  const countdown = $("[data-countdown]");

  if (countdown) {
    const target = new Date(countdown.dataset.countdown).getTime();
    const cells = {
      days: $("[data-unit='days']", countdown),
      hours: $("[data-unit='hours']", countdown),
      minutes: $("[data-unit='minutes']", countdown),
      seconds: $("[data-unit='seconds']", countdown),
    };

    const pad = (n) => String(n).padStart(2, "0");

    function updateCountdown() {
      const diff = target - Date.now();

      if (diff <= 0) {
        Object.values(cells).forEach((cell) => {
          if (cell) cell.textContent = "00";
        });
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (cells.days) cells.days.textContent = pad(days);
      if (cells.hours) cells.hours.textContent = pad(hours);
      if (cells.minutes) cells.minutes.textContent = pad(minutes);
      if (cells.seconds) cells.seconds.textContent = pad(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ---------- 7. 活动筛选 ---------- */
  const filterBtns = $$(".filter-btn");
  const activityCards = $$("[data-category]");
  const emptyTip = $(".empty-tip");

  if (filterBtns.length && activityCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;

        filterBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });

        let visible = 0;
        activityCards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
          if (match) {
            visible += 1;
            card.style.animation = "none";
            void card.offsetWidth; // 触发重绘，重放动画
            card.style.animation = "fadeUp 0.45s var(--ease) both";
          }
        });

        if (emptyTip) emptyTip.classList.toggle("is-visible", visible === 0);
      });
    });
  }

  /* ---------- 8. 表单校验 ---------- */
  const form = $("[data-form]");

  if (form) {
    const success = $(".form-success", form.parentElement) || $(".form-success");

    const rules = {
      name: (v) => v.trim().length >= 2 || "请填写真实姓名（至少 2 个字）",
      sid: (v) => /^\d{8,12}$/.test(v.trim()) || "学号应为 8-12 位数字",
      activity: (v) => v !== "" || "请选择要报名的活动",
      contact: (v) =>
        /^1[3-9]\d{9}$/.test(v.trim()) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ||
        "请填写正确的手机号或邮箱",
    };

    function validateField(input) {
      const rule = rules[input.name];
      if (!rule) return true;

      const result = rule(input.value);
      const field = input.closest(".field");
      const error = field ? $(".field__error", field) : null;

      if (result === true) {
        if (field) field.classList.remove("has-error");
        if (error) error.textContent = "";
        return true;
      }

      if (field) field.classList.add("has-error");
      if (error) error.textContent = result;
      return false;
    }

    $$("input, select", form).forEach((input) => {
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", () => {
        const field = input.closest(".field");
        if (field && field.classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const inputs = $$("input, select", form).filter((i) => rules[i.name]);
      const valid = inputs.map(validateField).every(Boolean);

      if (!valid) {
        const firstError = $(".has-error input, .has-error select", form);
        if (firstError) firstError.focus();
        return;
      }

      const name = $("#name", form) ? $("#name", form).value.trim() : "同学";
      if (success) {
        success.textContent = `报名成功，${name}！我们会在活动前 1 天通过你留下的联系方式提醒你。`;
        success.classList.add("is-visible");
        success.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }
      form.reset();
    });
  }

  /* ---------- 9. FAQ 折叠 ---------- */
  $$(".faq-item").forEach((item) => {
    const btn = $(".faq-q", item);
    const panel = $(".faq-a", item);

    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const open = item.classList.contains("is-open");

      $$(".faq-item").forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          const q = $(".faq-q", other);
          const a = $(".faq-a", other);
          if (q) q.setAttribute("aria-expanded", "false");
          if (a) a.style.maxHeight = "0px";
        }
      });

      item.classList.toggle("is-open", !open);
      btn.setAttribute("aria-expanded", String(!open));
      panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
    });
  });

  /* ---------- 10. 页脚年份 ---------- */
  $$("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
