/* =========================================================
   巩源一 · 个人作品集 —— 交互脚本
   原生 JavaScript，无任何依赖
   ========================================================= */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- 主题切换 ---------------- */
  var themeToggle = doc.getElementById("themeToggle");
  var themeMeta = doc.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("gy-theme", theme);
    } catch (e) {}
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#f4f7fd" : "#080b16");
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "切换到深色主题" : "切换到浅色主题"
      );
    }
  }

  if (themeMeta) {
    themeMeta.setAttribute("content", currentTheme() === "light" ? "#f4f7fd" : "#080b16");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  /* ---------------- 移动端导航 ---------------- */
  var navToggle = doc.getElementById("navToggle");
  var siteNav = doc.getElementById("siteNav");

  function setNav(open) {
    doc.body.classList.toggle("nav-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setNav(!doc.body.classList.contains("nav-open"));
    });
  }

  if (siteNav) {
    siteNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });
  }

  doc.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && doc.body.classList.contains("nav-open")) {
      setNav(false);
      if (navToggle) navToggle.focus();
    }
  });

  var wideQuery = window.matchMedia("(min-width: 861px)");
  function handleWideChange(event) {
    if (event.matches) setNav(false);
  }
  if (wideQuery.addEventListener) wideQuery.addEventListener("change", handleWideChange);
  else if (wideQuery.addListener) wideQuery.addListener(handleWideChange);

  /* ---------------- 滚动：导航栏样式 / 回到顶部 ---------------- */
  var header = doc.getElementById("siteHeader");
  var toTop = doc.getElementById("toTop");

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop || 0;
    if (header) header.classList.toggle("is-stuck", y > 8);
    if (toTop) toTop.classList.toggle("is-visible", y > 520);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- 导航高亮当前区块 ---------------- */
  var navLinks = Array.prototype.slice.call(
    doc.querySelectorAll('.site-nav a[href^="#"]')
  );
  var navSections = navLinks
    .map(function (link) {
      return doc.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    navSections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------------- 滚动入场动画 ---------------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      var siblings = el.parentElement
        ? Array.prototype.slice
            .call(el.parentElement.children)
            .filter(function (child) {
              return child.classList.contains("reveal");
            })
        : [];
      var index = siblings.indexOf(el);
      var delay = Math.min(Math.max(index, 0) * 70, 280);
      el.style.setProperty("--reveal-delay", delay + "ms");
      revealObserver.observe(el);
    });
  }
  /* ---------------- 作品集筛选 ---------------- */
  var filterButtons = Array.prototype.slice.call(doc.querySelectorAll(".filter-btn"));
  var projectCards = Array.prototype.slice.call(
    doc.querySelectorAll("#projectsGrid .project-card")
  );
  var filterStatus = doc.getElementById("filterStatus");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      var shown = 0;

      filterButtons.forEach(function (btn) {
        var isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      projectCards.forEach(function (card) {
        /* data-cat 支持多个分类：用空格或逗号分隔，例如 data-cat="app oss" */
        var cats = (card.getAttribute("data-cat") || "").split(/[\s,]+/);
        var match = filter === "all" || cats.indexOf(filter) !== -1;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          shown += 1;
          card.classList.add("is-visible");
        }
      });

      if (filterStatus) {
        filterStatus.textContent = "已显示 " + shown + " 个项目";
      }
    });
  });

  /* ---------------- 复制邮箱 ---------------- */
  var toast = doc.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function legacyCopy(text) {
    var area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();

    var ok = false;
    try {
      ok = doc.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    doc.body.removeChild(area);
    return ok;
  }

  var copyBtn = doc.getElementById("copyEmail");

  if (copyBtn) {
    var copyLabel = copyBtn.querySelector(".btn-label");
    var copyUse = copyBtn.querySelector("use");
    var copyUseHref = copyUse ? copyUse.getAttribute("href") : null;
    var copyLabelText = copyLabel ? copyLabel.textContent : "";
    var copyTimer = null;

    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "gongyuanyi@example.com";

      function onCopied() {
        showToast("邮箱已复制：" + email);
        if (copyLabel) copyLabel.textContent = "已复制";
        if (copyUse && copyUseHref) copyUse.setAttribute("href", "#i-check");
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          if (copyLabel) copyLabel.textContent = copyLabelText;
          if (copyUse && copyUseHref) copyUse.setAttribute("href", copyUseHref);
        }, 2000);
      }

      function onFailed() {
        showToast("自动复制失败，请手动选中邮箱地址复制");
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(onCopied, function () {
          if (legacyCopy(email)) onCopied();
          else onFailed();
        });
      } else if (legacyCopy(email)) {
        onCopied();
      } else {
        onFailed();
      }
    });
  }

  /* ---------------- 数字滚动 ---------------- */
  var counters = Array.prototype.slice.call(
    doc.querySelectorAll(".stats strong[data-count]")
  );

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1100;
    var startTime = null;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) window.requestAnimationFrame(step);
    }

    el.textContent = "0";
    window.requestAnimationFrame(step);
  }

  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          counterObserver.unobserve(entry.target);
          animateCount(entry.target);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ---------------- 页脚年份 ---------------- */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

})();
