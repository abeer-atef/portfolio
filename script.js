/* =============================================
   PORTFOLIO SCRIPT
   Full Stack Developer Portfolio
   ============================================= */

"use strict";

/* ── DOM READY ── */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHeroCanvas();
  initSkillsCanvas();
  initCarousel();
  initAOS();
  initCounters();
  initTerminal();
  initSkillBars();
  initContactForm();
  initScrollTop();
  initNavToggle();
});

/* =============================================
   NAVBAR
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
    updateActiveNav();
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          // Close mobile menu
          document.querySelector(".nav-links").classList.remove("open");
        }
      }
    });
  });

  function updateActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }
}

/* =============================================
   MOBILE NAV TOGGLE
   ============================================= */
function initNavToggle() {
  const toggle = document.getElementById("navToggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggle) return;

  toggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const spans = toggle.querySelectorAll("span");
    if (navLinks.classList.contains("open")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity = "";
      spans[2].style.transform = "";
    }
  });
}

/* =============================================
   HERO CANVAS — PARTICLE / NETWORK ANIMATION
   ============================================= */
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let width, height;
  let particles = [];
  let animFrame;

  const CONFIG = {
    particleCount: 120,
    maxDist: 160,
    speed: 0.5,
    nodeRadius: 2.5,
    lineOpacity: 0.25,
    colors: {
      blue:   "0, 212, 255",
      purple: "168, 85, 247",
    },
  };

  function resize() {
    width  = canvas.width  = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x   = Math.random() * width;
      this.y   = Math.random() * height;
      this.vx  = (Math.random() - 0.5) * CONFIG.speed;
      this.vy  = (Math.random() - 0.5) * CONFIG.speed;
      this.r   = Math.random() * CONFIG.nodeRadius + 0.5;
      this.type = Math.random() > 0.5 ? "blue" : "purple";
      this.alpha = Math.random() * 0.6 + 0.3;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -10) this.x = width  + 10;
      if (this.x > width  + 10) this.x = -10;
      if (this.y < -10) this.y = height + 10;
      if (this.y > height + 10) this.y = -10;
    }

    draw() {
      const color = CONFIG.colors[this.type];
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);

      const grd = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.r * 4
      );
      grd.addColorStop(0, `rgba(${color}, ${this.alpha})`);
      grd.addColorStop(1, `rgba(${color}, 0)`);

      ctx.fillStyle = grd;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.maxDist) {
          const opacity = (1 - dist / CONFIG.maxDist) * CONFIG.lineOpacity;
          const colorA  = CONFIG.colors[a.type];
          const colorB  = CONFIG.colors[b.type];

          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(${colorA}, ${opacity})`);
          grad.addColorStop(1, `rgba(${colorB}, ${opacity})`);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function drawNeonTrails() {
    const time = Date.now() * 0.001;

    for (let t = 0; t < 3; t++) {
      const offset = (t * Math.PI * 2) / 3;
      const xAmp   = width  * 0.3;
      const yAmp   = height * 0.2;
      const x1 = width  * 0.5 + Math.sin(time * 0.4 + offset) * xAmp;
      const y1 = height * 0.5 + Math.cos(time * 0.3 + offset) * yAmp;
      const x2 = width  * 0.5 + Math.sin(time * 0.5 + offset + 1) * xAmp * 0.6;
      const y2 = height * 0.5 + Math.cos(time * 0.4 + offset + 1) * yAmp * 0.6;

      const color = t % 2 === 0 ? CONFIG.colors.blue : CONFIG.colors.purple;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(
        width * 0.5 + Math.sin(time * 0.2 + t) * 100,
        height * 0.5 + Math.cos(time * 0.2 + t) * 80,
        x2, y2
      );
      ctx.strokeStyle = `rgba(${color}, 0.06)`;
      ctx.lineWidth   = 2;
      ctx.stroke();
    }
  }

  function animate() {
    animFrame = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);

    // Dark gradient bg overlay
    const bg = ctx.createRadialGradient(
      width * 0.5, height * 0.4, 0,
      width * 0.5, height * 0.4, width * 0.6
    );
    bg.addColorStop(0, "rgba(15,10,30, 0.3)");
    bg.addColorStop(1, "rgba(5, 5, 15, 0.3)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    drawNeonTrails();
    drawConnections();
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
  }

  function init() {
    resize();
    initParticles();
    if (animFrame) cancelAnimationFrame(animFrame);
    animate();
  }

  window.addEventListener("resize", () => {
    resize();
    initParticles();
  });

  init();
}

/* =============================================
   SKILLS CANVAS — INTERCONNECTED NETWORK
   ============================================= */
function initSkillsCanvas() {
  const canvas = document.getElementById("skillsCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height, animFrame;

  const nodes = [];
  const NODE_COUNT = 18;

  function resize() {
    width  = canvas.width  = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  class NetworkNode {
    constructor() {
      this.x  = Math.random() * width;
      this.y  = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r  = Math.random() * 3 + 1;
      this.color = Math.random() > 0.5 ? "0,212,255" : "168,85,247";
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width)  this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, 0.7)`;
      ctx.shadowColor = `rgba(${this.color}, 0.8)`;
      ctx.shadowBlur  = 8;
      ctx.fill();
      ctx.shadowBlur  = 0;
    }
  }

  function initNodes() {
    nodes.length = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push(new NetworkNode());
    }
  }

  function drawLines() {
    const MAX_DIST = 180;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx   = nodes[i].x - nodes[j].x;
        const dy   = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.3;
          const grad  = ctx.createLinearGradient(
            nodes[i].x, nodes[i].y,
            nodes[j].x, nodes[j].y
          );
          grad.addColorStop(0, `rgba(${nodes[i].color}, ${alpha})`);
          grad.addColorStop(1, `rgba(${nodes[j].color}, ${alpha})`);
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = grad;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    animFrame = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);
    drawLines();
    nodes.forEach((n) => { n.update(); n.draw(); });
  }

  function init() {
    resize();
    initNodes();
    if (animFrame) cancelAnimationFrame(animFrame);
    animate();
  }

  window.addEventListener("resize", () => { resize(); initNodes(); });
  init();
}

/* =============================================
   CAROUSEL (ACHIEVEMENTS)
   ============================================= */
function initCarousel() {
  const track    = document.getElementById("carouselTrack");
  const prevBtn  = document.getElementById("prevBtn");
  const nextBtn  = document.getElementById("nextBtn");
  const dotsWrap = document.getElementById("carouselDots");

  if (!track || !prevBtn || !nextBtn) return;

  const cards       = track.querySelectorAll(".cert-card");
  const totalCards  = cards.length;
  let   currentIdx  = 0;
  let   autoTimer;
  let   cardWidth   = 0;
  let   gap         = 24;
  let   visibleCount = 1;

  /* Build dots */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    const dotCount = totalCards - visibleCount + 1;
    for (let i = 0; i <= dotCount - 1 && i < totalCards; i++) {
      const dot = document.createElement("button");
      dot.classList.add("carousel-dot");
      dot.setAttribute("aria-label", `Slide ${i + 1}`);
      if (i === currentIdx) dot.classList.add("active");
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIdx);
    });
  }

  function getMetrics() {
    const wrapW = track.parentElement.offsetWidth;
    if (wrapW >= 900) {
      visibleCount = 2;
    } else {
      visibleCount = 1;
    }
    // Card width = (wrapW - gaps) / visible
    cardWidth = (wrapW - gap * (visibleCount - 1)) / visibleCount;
  }

  function setCardWidths() {
    cards.forEach((card) => {
      card.style.minWidth = `${cardWidth}px`;
    });
  }

  function getMaxIdx() {
    return Math.max(0, totalCards - visibleCount);
  }

  function goTo(idx) {
    const maxIdx  = getMaxIdx();
    currentIdx    = Math.max(0, Math.min(idx, maxIdx));
    const offset  = currentIdx * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
    updateDots();
  }

  function goNext() {
    const maxIdx = getMaxIdx();
    goTo(currentIdx < maxIdx ? currentIdx + 1 : 0);
  }

  function goPrev() {
    const maxIdx = getMaxIdx();
    goTo(currentIdx > 0 ? currentIdx - 1 : maxIdx);
  }

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(goNext, 4000);
  }

  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }

  function init() {
    getMetrics();
    setCardWidths();
    buildDots();
    goTo(0);
    startAuto();
  }

  prevBtn.addEventListener("click", () => { goPrev(); startAuto(); });
  nextBtn.addEventListener("click", () => { goNext(); startAuto(); });

  track.addEventListener("mouseenter", stopAuto);
  track.addEventListener("mouseleave", startAuto);

  /* Touch/swipe support */
  let touchStartX = 0;
  let touchEndX   = 0;

  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAuto();
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goNext() : goPrev();
    }
    startAuto();
  }, { passive: true });

  window.addEventListener("resize", () => {
    getMetrics();
    setCardWidths();
    buildDots();
    goTo(currentIdx);
  });

  init();
}

/* =============================================
   AOS — SCROLL REVEAL
   ============================================= */
function initAOS() {
  const elements = document.querySelectorAll("[data-aos]");
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("aos-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* =============================================
   ANIMATED COUNTERS
   ============================================= */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-count]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute("data-count"), 10);
    const duration = 1800;
    const step     = duration / target;
    let   current  = 0;

    const timer = setInterval(() => {
      current++;
      el.textContent = current;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      }
    }, step);
  }
}

/* =============================================
   TERMINAL TYPEWRITER
   ============================================= */
function initTerminal() {
  const el = document.getElementById("terminalText");
  if (!el) return;

  const lines = [
    "node server.js --env production",
    "git commit -m 'feat: add clinic auth'",
    "npm run build:angular",
    "mongosh --eval 'db.patients.find()'",
    "tsc --watch",
    "dotnet run --project ClinicAPI",
    "docker-compose up -d",
    "SELECT * FROM Users ORDER BY score DESC",
  ];

  let lineIdx  = 0;
  let charIdx  = 0;
  let deleting = false;
  let pause    = false;

  function type() {
    const current = lines[lineIdx];

    if (pause) {
      setTimeout(type, 1200);
      pause = false;
      return;
    }

    if (!deleting) {
      // Typing
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        pause    = true;
        deleting = true;
      }
      setTimeout(type, 70);
    } else {
      // Deleting
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        lineIdx  = (lineIdx + 1) % lines.length;
      }
      setTimeout(type, 35);
    }
  }

  // Start after short delay
  setTimeout(type, 1000);
}

/* =============================================
   SKILL PROGRESS BARS
   ============================================= */
function initSkillBars() {
  const bars = document.querySelectorAll(".bar-fill[data-width]");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar     = entry.target;
          const width   = bar.getAttribute("data-width");
          // Small delay so CSS transition triggers after paint
          requestAnimationFrame(() => {
            setTimeout(() => {
              bar.style.width = `${width}%`;
            }, 100);
          });
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((bar) => {
    bar.style.width = "0%";
    observer.observe(bar);
  });
}

/* =============================================
   CONTACT FORM
   ============================================= */
function initContactForm() {
  const form   = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name    = form.querySelector("#name").value.trim();
    const email   = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showStatus("error", "⚠ Please fill in all required fields.");
      return;
    }

    if (!isValidEmail(email)) {
      showStatus("error", "⚠ Please enter a valid email address.");
      return;
    }

    // Simulate sending (replace with real endpoint)
    const btn = form.querySelector(".btn-send");
    btn.disabled = true;
    btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';

    await simulateSend(1500);

    btn.disabled = false;
    btn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';

    form.reset();
    showStatus("success", "✓ Message sent! I'll get back to you soon.");

    setTimeout(() => {
      status.style.display = "none";
      status.className     = "form-status";
    }, 5000);
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showStatus(type, message) {
    status.className     = `form-status ${type}`;
    status.textContent   = message;
    status.style.display = "block";
  }

  function simulateSend(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /* Glow on input focus */
  const inputs = form.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.parentElement.classList.add("focused");
    });
    input.addEventListener("blur", () => {
      input.parentElement.classList.remove("focused");
    });
  });
}

/* =============================================
   SCROLL TO TOP BUTTON
   ============================================= */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =============================================
   SKILL PILLS — HOVER RIPPLE EFFECT
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  const pills = document.querySelectorAll(".skill-pill");

  pills.forEach((pill) => {
    pill.addEventListener("mouseenter", function (e) {
      const ripple   = document.createElement("span");
      const rect     = pill.getBoundingClientRect();
      const size     = Math.max(rect.width, rect.height);
      const x        = e.clientX - rect.left - size / 2;
      const y        = e.clientY - rect.top  - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width:  ${size}px;
        height: ${size}px;
        left:   ${x}px;
        top:    ${y}px;
        background: radial-gradient(circle, rgba(0,212,255,0.15), transparent);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.5s ease-out forwards;
        pointer-events: none;
        z-index: 0;
      `;

      pill.style.position = "relative";
      pill.style.overflow = "hidden";
      pill.appendChild(ripple);

      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  /* Inject ripple keyframe */
  if (!document.getElementById("rippleStyle")) {
    const style       = document.createElement("style");
    style.id          = "rippleStyle";
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(2.5); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
});

/* =============================================
   SERVICE CARDS — MOUSE TRACK GLOW
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  const serviceCards = document.querySelectorAll(".service-card");

  serviceCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = ((e.clientX - rect.left) / rect.width)  * 100;
      const y     = ((e.clientY - rect.top)  / rect.height) * 100;
      const glow  = card.querySelector(".service-glow");
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,255,0.1) 0%, transparent 65%)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      const glow = card.querySelector(".service-glow");
      if (glow) {
        glow.style.background = `radial-gradient(circle at 50% 0%, rgba(0,212,255,0.07) 0%, transparent 70%)`;
      }
    });
  });
});

/* =============================================
   PROJECT CARDS — TILT EFFECT
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  const projectCards = document.querySelectorAll(".project-card");
  const TILT_MAX = 6;

  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect   = card.getBoundingClientRect();
      const xPct   = (e.clientX - rect.left) / rect.width  - 0.5;
      const yPct   = (e.clientY - rect.top)  / rect.height - 0.5;
      const rotateX = -yPct * TILT_MAX;
      const rotateY =  xPct * TILT_MAX;

      card.style.transform    = `translateY(-10px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      card.style.transition   = "transform 0.1s ease";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform  = "";
      card.style.transition = "all 0.3s cubic-bezier(0.4,0,0.2,1)";
    });
  });
});

/* =============================================
   SECTION ENTRANCE — NEON UNDERLINE ANIMATION
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  const sectionLines = document.querySelectorAll(".section-line");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = "80px";
          entry.target.style.opacity = "1";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  sectionLines.forEach((line) => {
    line.style.width   = "0px";
    line.style.opacity = "0";
    line.style.transition = "width 0.8s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease";
    observer.observe(line);
  });
});

/* =============================================
   ACTIVE NAV HIGHLIGHT STYLE (injected)
   ============================================= */
(function injectActiveNavStyle() {
  const style       = document.createElement("style");
  style.textContent = `
    .nav-links a.active {
      color: var(--neon-blue) !important;
    }
    .nav-links a.active::after {
      transform: translateX(-50%) scaleX(1) !important;
    }
    .input-wrap.focused > i {
      color: var(--neon-blue);
    }
  `;
  document.head.appendChild(style);
})();

/* =============================================
   CURSOR GLOW TRAIL (optional cinematic touch)
   ============================================= */
(function initCursorGlow() {
  const cursor = document.createElement("div");
  cursor.id    = "cursorGlow";
  cursor.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
    will-change: left, top;
  `;
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top  = `${e.clientY}px`;
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
  });
})();
