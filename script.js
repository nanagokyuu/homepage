import { createI18n } from './i18n.js?v=20261212-5c25ba';

const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

let i18n = null;

const syncThemeLabel = () => {
  if (!themeToggle || !i18n) return;
  const isDark = root.getAttribute('data-theme') === 'dark';
  themeToggle.setAttribute('aria-label', i18n.t(isDark ? 'a11y.theme_light' : 'a11y.theme_dark'));
};

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  root.setAttribute('data-theme', theme);
  if (themeMeta) {
    themeMeta.setAttribute('content', isDark ? '#0d0b15' : '#f6f3fa');
  }
  if (themeToggle) {
    themeToggle.querySelector('span').textContent = isDark ? '☀' : '☾';
    if (i18n) {
      syncThemeLabel();
    } else {
      themeToggle.setAttribute('aria-label', isDark ? '切换浅色模式' : '切换深色模式');
    }
  }
};

i18n = createI18n({
  onChange: () => {
    syncThemeLabel();
  },
});

const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
const THEME_KEY = 'lyraster-theme';
const isLyrasterHost =
  location.hostname === 'lyraster.com' || location.hostname.endsWith('.lyraster.com');

const getSystemTheme = () => (themeMedia.matches ? 'dark' : 'light');

const readThemeCookie = () => {
  const m = document.cookie.match(/(?:^|; )lyraster-theme=([^;]*)/);
  return m ? decodeURIComponent(m[1]) : '';
};

const clearThemeOverride = () => {
  try {
    localStorage.removeItem(THEME_KEY);
  } catch (e) {}
  document.cookie = `${THEME_KEY}=; path=/; max-age=0; SameSite=Lax`;
  if (isLyrasterHost) {
    document.cookie = `${THEME_KEY}=; domain=.lyraster.com; path=/; max-age=0; SameSite=Lax`;
  }
};

const saveThemeOverride = (theme, sys) => {
  if (theme === sys) {
    clearThemeOverride();
    return;
  }
  const value = `${theme}:${sys}`;
  if (isLyrasterHost) {
    try {
      localStorage.removeItem(THEME_KEY);
    } catch (e) {}
    document.cookie = `${THEME_KEY}=; path=/; max-age=0; SameSite=Lax`;
    document.cookie = `${THEME_KEY}=${encodeURIComponent(value)}; domain=.lyraster.com; path=/; max-age=31536000; SameSite=Lax`;
  } else {
    try {
      localStorage.setItem(THEME_KEY, value);
    } catch (e) {}
    document.cookie = `${THEME_KEY}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
  }
};

const resolveTheme = () => {
  const sys = getSystemTheme();
  let raw = readThemeCookie();
  if (!raw && !isLyrasterHost) {
    try {
      raw = localStorage.getItem(THEME_KEY) || '';
    } catch (e) {}
  }
  if (!raw) return sys;
  const parts = raw.split(':');
  if (parts.length === 2 && (parts[0] === 'dark' || parts[0] === 'light') && parts[1] === sys && parts[0] !== sys) {
    return parts[0];
  }
  clearThemeOverride();
  return sys;
};

applyTheme(resolveTheme());

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const sys = getSystemTheme();
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    saveThemeOverride(next, sys);
    applyTheme(next);
  });
}

themeMedia.addEventListener?.('change', (e) => {
  clearThemeOverride();
  applyTheme(e.matches ? 'dark' : 'light');
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    applyTheme(resolveTheme());
  }
});

window.addEventListener('storage', (e) => {
  if (e.key === THEME_KEY || e.key === null) {
    applyTheme(resolveTheme());
  }
});

// Editorial Split-Word Baseline Reveal & Choreographed Motion
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

const splitDisplayTitle = (el) => {
  if (!el || el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  const aria = el.textContent.replace(/\s+/g, ' ').trim();
  let idx = 0;
  const walk = (node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        const tokens = child.textContent.match(/\S+|\s+/g) || [];
        for (const tok of tokens) {
          if (/^\s+$/.test(tok)) {
            frag.append(tok);
            continue;
          }
          const outer = document.createElement('span');
          outer.className = 'w';
          outer.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.textContent = tok;
          inner.style.setProperty('--i', String(idx++));
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') {
        walk(child);
      }
    }
  };
  walk(el);
  el.setAttribute('aria-label', aria);
};

document.querySelectorAll('.split').forEach(splitDisplayTitle);

// Cascade stagger delays on editorial lists & columns
document.querySelectorAll('.about-col-main, .interest-ledger, .work-ledger, .connect-rows').forEach((group) => {
  Array.from(group.children).forEach((child, i) => {
    child.style.setProperty('--d', `${(i * 0.08).toFixed(2)}s`);
  });
});

// Trigger Hero choreography cleanly on first paint
const heroEl = document.getElementById('hero');
const triggerHeroIn = () => {
  if (!heroEl) return;
  heroEl.classList.add('is-in');
  heroEl.querySelectorAll('.split, .reveal').forEach((el) => el.classList.add('is-visible'));
};
if (reduced) {
  triggerHeroIn();
} else {
  requestAnimationFrame(() => requestAnimationFrame(triggerHeroIn));
}

// Scroll reveals outside Hero
const revealTargets = document.querySelectorAll('.reveal, .split');
if ('IntersectionObserver' in window && !reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -10% 0px' }
  );
  revealTargets.forEach((el) => {
    if (!el.closest('#hero')) io.observe(el);
  });
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// Living Adaptive Header + Scroll Progress + Nocturnal Chamber Scroll-Expand
const siteHeader = document.getElementById('site-header');
const headerProgress = document.getElementById('header-progress');
const langMenuEl = document.getElementById('lang-menu');
const chamberEl = document.getElementById('interests-chamber');

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

let lastScrollY = window.scrollY;
let scrollTick = false;

const syncScrollState = () => {
  scrollTick = false;
  const y = window.scrollY;
  const vh = window.innerHeight || 900;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
  const progress = clamp01(y / maxScroll);

  if (headerProgress) {
    headerProgress.style.setProperty('--sp', progress.toFixed(4));
  }
  if (siteHeader) {
    siteHeader.classList.toggle('is-solid', y > 28);
    const menuOpen = langMenuEl?.classList.contains('is-open');
    if (menuOpen) {
      siteHeader.classList.remove('is-hidden');
    } else if (Math.abs(y - lastScrollY) > 5) {
      siteHeader.classList.toggle('is-hidden', y > lastScrollY && y > vh * 0.82);
      lastScrollY = y;
    }
  }

  if (chamberEl) {
    const rect = chamberEl.getBoundingClientRect();
    const isDarkTheme = root.getAttribute('data-theme') === 'dark';
    if (siteHeader) {
      const overDark = !isDarkTheme && rect.top < 68 && rect.bottom > 68;
      siteHeader.classList.toggle('is-over-dark', overDark);
    }
    if (reduced || isDarkTheme || window.innerWidth <= 880) {
      chamberEl.style.setProperty('--bs', '1');
      chamberEl.style.setProperty('--br', '0px');
    } else {
      const raw = clamp01(1 - (rect.top - vh * 0.08) / (vh * 0.72));
      const u = easeInOutCubic(raw);
      chamberEl.style.setProperty('--bs', (0.92 + 0.08 * u).toFixed(4));
      chamberEl.style.setProperty('--br', `${((1 - u) * 32).toFixed(1)}px`);
    }
  }
};

const onScroll = () => {
  if (!scrollTick) {
    scrollTick = true;
    requestAnimationFrame(syncScrollState);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', syncScrollState, { passive: true });
syncScrollState();

if (themeToggle) {
  themeToggle.addEventListener('click', () => requestAnimationFrame(syncScrollState));
}

// Active Chapter Nav Highlight (aria-current="true")
const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
if ('IntersectionObserver' in window && navLinks.length) {
  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = `#${entry.target.id}`;
        navLinks.forEach((a) => {
          a.setAttribute('aria-current', a.getAttribute('href') === hash ? 'true' : 'false');
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  navLinks.forEach((a) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) navIo.observe(target);
  });
}

// Live Personal Clock (Asia/Shanghai · UTC+8)
const localClockEl = document.getElementById('local-clock');
if (localClockEl) {
  let fmt = null;
  try {
    fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  } catch {}
  const tickClock = () => {
    if (!fmt) return;
    localClockEl.textContent = `UTC+8 ${fmt.format(new Date())}`;
  };
  tickClock();
  setInterval(tickClock, 1000);
}

// Lyraster-native 45° Optical Diamond Reticle Cursor (Desktop Fine Pointer, Zero Text Labels)
const optCursor = document.getElementById('opt-cursor');
if (optCursor && finePointer && !reduced) {
  let cx = -120;
  let cy = -120;
  let tx = -120;
  let ty = -120;
  let rafId = 0;

  const stepCursor = () => {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    optCursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    if (Math.hypot(tx - cx, ty - cy) > 0.25) {
      rafId = requestAnimationFrame(stepCursor);
    } else {
      rafId = 0;
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      optCursor.classList.add('is-on');
      const interactive = e.target?.closest?.('a, button, .ledger-row, .connect-row');
      const plate = e.target?.closest?.('#hero-frame, .interest-col');
      optCursor.classList.toggle('is-hover', Boolean(interactive));
      optCursor.classList.toggle('is-instrument', !interactive && Boolean(plate));
      if (!rafId) rafId = requestAnimationFrame(stepCursor);
    },
    { passive: true }
  );

  document.documentElement.addEventListener('pointerleave', () => {
    optCursor.classList.remove('is-on');
  });

  window.addEventListener(
    'pointerdown',
    () => {
      optCursor.classList.add('is-press');
      setTimeout(() => optCursor.classList.remove('is-press'), 180);
    },
    { passive: true }
  );
}
