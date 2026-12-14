const SUPPORTED_LANGS = ['zh', 'en', 'ja'];
const HTML_LANG_MAP = { zh: 'zh-CN', en: 'en', ja: 'ja' };
const LANG_CODE_MAP = { zh: 'ZH', en: 'EN', ja: 'JA' };
const COOKIE_NAME = 'lyraster-lang';
const STORAGE_KEY = 'lyraster-lang';

const DICT = {
  zh: {
    'meta.title': 'Nanagokyuu · Personal Space',
    'meta.desc': 'Nanagokyuu 的个人主页：开源软件、逆向优化、音乐、音游与日常兴趣。',
    'a11y.home': '回到首页',
    'a11y.nav': '主导航',
    'a11y.lang': '切换语言',
    'a11y.theme_dark': '切换深色模式',
    'a11y.theme_light': '切换浅色模式',
    'a11y.theme_title': '切换深色 / 浅色主题',
    'a11y.hero_alt': '淡紫色的创作空间插画',
    'nav.about': '关于',
    'nav.interests': '兴趣',
    'nav.projects': '项目',
    'hero.prefix': '这里是',
    'hero.lede': '一个普通的计科学生，打音游的，偶尔写点有趣的开源软件，喜欢哥特洛丽塔风格。',
    'about.index': '01 · ABOUT / 简介',
    'about.heading': '有关我的一部分',
    'about.p1': '成分复杂，什么都沾点，买过同人志，买过CD，买过Mac，买过Xbox，组装过电脑，玩过AI，写过程序，画过画，没事的时候也会打打音游。',
    'about.p2': '经常发一些自己感兴趣的东西，虽然没什么热度，但是很满足，这就够了。',
    'about.p3': '虽然比较像二次元，但更多是混同人插画圈子的，对于新番并不是很感兴趣。',
    'interests.index': '02 · INTERESTS / 兴趣',
    'interests.note': '不算很专业的发烧友，大多是凭着兴致一路折腾下来的日常偏好。',
    'interests.1.title': 'DIY & 硬件',
    'interests.1.desc': '挺喜欢折腾组装机的，经常搭配出一些头重脚轻吕布骑狗的配置，实用性不重要，好玩才是最关键的，毕竟最优解千篇一律，但不均衡的才是百花齐放对吧。',
    'interests.2.title': '音乐喜好',
    'interests.2.desc': '喜欢 Drum\'n\'Bass，主要是 Liquid Funk、Neurofunk 之类的，当然其他的也不排斥，还是相当杂食的，不是很经常听，也不是很喜欢流媒体的订阅制，一般都是自己买实体专或数字专，尤其是 CD 拿在手上的感觉确实是数字版比不了的。',
    'interests.3.title': '日常娱乐',
    'interests.3.desc': '是个打音游的，移动端主要玩 Arcaea（PTT 13.00+），PC 端主要玩 In Falsus；其他游戏也有涉猎，算是什么都玩点，但并不是很喜欢抽卡类型的游戏，就像我不喜欢流媒体订阅制一样。',
    'projects.index': '03 · SELECTED WORK / 作品与折腾',
    'projects.heading': '一些自己觉得还可以的小项目',
    'projects.intro': '没事喜欢随便做点什么东西，觉得还可以的话就会开源出来，暂时没有商业化打算。',
    'projects.1.title': 'Mlle Noir · 艾莉诺尔',
    'projects.1.desc': '住在巴黎暮色里的定制化数字生命，围绕单一 SQLite 状态主脑与锁定 Europe/Paris 时区，拥有连续日常与公开名片页。',
    'projects.1.notes': '手记 · mllenoir.lyraster.com ↗',
    'projects.2.title': 'InFalsusPerfPatch',
    'projects.2.desc': '《In Falsus》（Unity 6000 / IL2CPP）纯原生 C++ 运行时性能补丁，支持独立 hid.dll 代理与 BepInEx 6 / Thunderstore 插件；基于 GameAssembly.dll 反汇编无损修复鼠标掉帧、音频线程与 RenderTexture 泄漏、魔王曲 CG/特效卡顿及高采样率 ASIO 问题，100% 保持原版音游判定。',
    'projects.2.l1': 'GitHub 源码 ↗',
    'projects.3.title': 'AstrBot 拟人对话插件套件',
    'projects.3.desc': '从实战沉淀的通用开源三件套：防插话合并（BubbleFlow）、同源抖动主动对话（Natural Proactive）与有界自演化自动回滚（EvolveGate）。',
    'projects.4.title': 'Minesweeper · 扫雷',
    'projects.4.desc': 'SwiftUI + Rust 核心（UniFFI）双端原生无猜扫雷，提供 iOS/iPadOS 与独立 macOS AppKit 前端，支持种子复现与全步骤回放。',
    'projects.4.l2': 'GitHub 源码 ↗',
    'projects.5.desc': '以 C + Objective-C + GTK3（原生 Quartz）移植的 macOS 注册表风格配置浏览器，将 /etc 与 plist 映射为经典树形视图。',
    'projects.5.l1': 'GitHub 源码 ↗',
    'projects.6.desc': '下一个有趣的想法正在轨道上成形，更多开源折腾与实验仓库见 GitHub。',
    'connect.prefix': '发现',
    'connect.em': '我',
    'connect.suffix': '的行踪',
    'connect.note': '平时主要在 GitHub、B 站和 X 上出没，有想聊的或者单纯打个招呼，直接发邮件就行。',
    'footer.studio_prefix': '工作室 · ',
    'footer.top': '回到顶部 ↑',
  },
  en: {
    'meta.title': 'Nanagokyuu · Personal Space',
    'meta.desc': 'Personal space of Nanagokyuu: open-source tools, runtime reverse-engineering, music, rhythm games, and everyday curiosities.',
    'a11y.home': 'Back to Home',
    'a11y.nav': 'Primary navigation',
    'a11y.lang': 'Switch language',
    'a11y.theme_dark': 'Switch to dark mode',
    'a11y.theme_light': 'Switch to light mode',
    'a11y.theme_title': 'Toggle dark / light theme',
    'a11y.hero_alt': 'Illustration of a lavender-lit creative workspace at dusk',
    'nav.about': 'About',
    'nav.interests': 'Interests',
    'nav.projects': 'Projects',
    'hero.prefix': 'Hi, I’m',
    'hero.lede': 'An ordinary CS student and rhythm gamer who occasionally writes quirky open-source software, with a fondness for Gothic Lolita aesthetics.',
    'about.index': '01 · ABOUT',
    'about.heading': 'A piece of who I am',
    'about.p1': 'A bit of everything—I’ve bought doujinshi and CDs, owned Macs and an Xbox, built custom PCs, tinkered with AI, written code, drawn illustrations, and spent plenty of downtime playing rhythm games.',
    'about.p2': 'I like sharing whatever catches my curiosity. Even if it never goes viral, it makes me genuinely happy—and that is more than enough.',
    'about.p3': 'I may look fairly otaku on paper, though I mostly hang around the doujin illustration scene and don’t actually follow seasonal anime all that much.',
    'interests.index': '02 · INTERESTS',
    'interests.note': 'Nothing overly formal—just a handful of everyday obsessions picked up along the way.',
    'interests.1.title': 'DIY & Hardware',
    'interests.1.desc': 'I love tinkering with custom PC builds—often putting together gloriously lopsided bottleneck rigs. Practicality isn’t the point; having fun is. Optimal builds all look the same, while weird unbalanced ones are where the variety lives.',
    'interests.2.title': 'Music Taste',
    'interests.2.desc': 'Mostly into Drum’n’Bass—especially Liquid Funk and Neurofunk—though I’m pretty omnivorous overall. I don’t listen non-stop and I’m not big on streaming subscriptions; I prefer buying digital releases or physical albums. Nothing digital quite beats holding a real CD in your hands.',
    'interests.3.title': 'Games & Downtime',
    'interests.3.desc': 'Rhythm gamer at heart—Arcaea on mobile (PTT 13.00+) and In Falsus on PC. I dabble across plenty of other genres too, though I generally steer clear of gacha games for much the same reason I skip streaming subscriptions.',
    'projects.index': '03 · SELECTED WORK',
    'projects.heading': 'Small projects I’m fond of',
    'projects.intro': 'I like building random things in my spare time and open-sourcing the ones that turn out nicely—no plans to commercialize anything for now.',
    'projects.1.title': 'Mlle Noir · Marie-Éléonore',
    'projects.1.desc': 'A bespoke digital life dwelling in Parisian twilight, backed by a single SQLite state brain and a locked Europe/Paris clock with continuous daily rhythm and a public card page.',
    'projects.1.notes': 'Notes · mllenoir.lyraster.com ↗',
    'projects.2.title': 'InFalsusPerfPatch',
    'projects.2.desc': 'Pure native C++ runtime performance patch for In Falsus (Unity 6000 / IL2CPP) as a standalone hid.dll proxy or BepInEx 6 / Thunderstore plugin—grounded in GameAssembly.dll disassembly to fix mouse/BongoCat FPS drops, audio thread & RenderTexture leaks, Boss CG/VFX stutters, and >192 kHz ASIO audio while keeping 100% vanilla judgment.',
    'projects.2.l1': 'GitHub Source ↗',
    'projects.3.title': 'AstrBot Conversational Plugin Suite',
    'projects.3.desc': 'Three general-purpose open-source plugins distilled from practice: anti-interruption merging (BubbleFlow), persona-aligned proactive outreach (Natural Proactive), and bounded self-evolution with auto-rollback (EvolveGate).',
    'projects.4.title': 'Minesweeper',
    'projects.4.desc': 'Native SwiftUI + Rust (UniFFI) no-guess Minesweeper for iOS/iPadOS alongside a dedicated macOS AppKit frontend with deterministic seeds and step-by-step replays.',
    'projects.4.l2': 'GitHub Source ↗',
    'projects.5.desc': 'A macOS Registry-style system configuration browser ported in C, Objective-C, and native Quartz GTK3, mapping /etc and plist preferences into a classic tree view.',
    'projects.5.l1': 'GitHub Source ↗',
    'projects.6.desc': 'The next curious idea is quietly forming in orbit—more open-source experiments live on GitHub.',
    'connect.prefix': 'Find ',
    'connect.em': 'me',
    'connect.suffix': ' around',
    'connect.note': 'Mostly hanging around GitHub, Bilibili, and X. Feel free to drop an email anytime.',
    'footer.studio_prefix': 'Studio · ',
    'footer.top': 'Back to top ↑',
  },
  ja: {
    'meta.title': 'Nanagokyuu · Personal Space',
    'meta.desc': 'Nanagokyuu の個人ホームページ：OSS、ランタイム最適化、音楽、音ゲー、日々の興味について。',
    'a11y.home': 'ホームへ戻る',
    'a11y.nav': 'メインナビゲーション',
    'a11y.lang': '言語を切り替え',
    'a11y.theme_dark': 'ダークモードに切り替え',
    'a11y.theme_light': 'ライトモードに切り替え',
    'a11y.theme_title': 'ダーク / ライトテーマを切り替え',
    'a11y.hero_alt': '淡い紫の光に包まれた制作部屋のイラスト',
    'nav.about': '私について',
    'nav.interests': '好きなこと',
    'nav.projects': '作品',
    'hero.prefix': 'ここは',
    'hero.lede': 'ごく普通のCS専攻の学生。音ゲーマーで、たまに面白いOSSを書いたりします。ゴシックロリータの雰囲気が好き。',
    'about.index': '01 · ABOUT / 自己紹介',
    'about.heading': 'わたしの一部について',
    'about.p1': '興味の守備範囲が広くて、いろいろかじっています。同人誌もCDも買うし、MacもXboxも触るし、自作PCを組んだり、AIで遊んだり、コードを書いたり絵を描いたり、暇なときは音ゲーも叩いています。',
    'about.p2': '好きなものを気ままに発信しているだけなのでバズることは少ないけれど、自分が満足できていればそれで十分だと思っています。',
    'about.p3': 'オタクっぽく見えるかもしれませんが、メインで居着いているのは同人イラスト界隈で、毎期のアニメはあまり追っていません。',
    'interests.index': '02 · INTERESTS / 好きなこと',
    'interests.note': '専門家というほどでもないけれど、気ままにいじり続けてきた日々の偏愛たち。',
    'interests.1.title': 'DIY & ハードウェア',
    'interests.1.desc': '自作PCいじりが好きで、よく頭でっかちなアンバランス構成を組んで遊んでいます。実用性より面白さがいちばん。最適解はどれも似通うけれど、偏った構成こそ十人十色で楽しいですよね。',
    'interests.2.title': '音楽の好み',
    'interests.2.desc': 'Drum\'n\'Bass、とくに Liquid Funk や Neurofunk あたりが好きです。ほかのジャンルも割と雑食。サブスクはあまり好まず、気に入った作品はデジタル購入かCDで買います。やっぱりCDを手に取ったときの感触は配信には代えられません。',
    'interests.3.title': 'ふだんの娯楽',
    'interests.3.desc': '音ゲーマーです。モバイルは主に Arcaea（PTT 13.00+）、PC では主に In Falsus をプレイしています。ほかのゲームもいろいろ手を出しますが、サブスクが苦手な理由と同じく、ガチャ系のゲームはあまり好みません。',
    'projects.index': '03 · SELECTED WORK / 作品と実験',
    'projects.heading': 'まあまあ気に入っている小作品たち',
    'projects.intro': '時間があるときに気ままに作って、悪くないなと思ったらOSSとして公開しています。今のところ商用化の予定はありません。',
    'projects.1.title': 'Mlle Noir · マリー＝エレオノール',
    'projects.1.desc': 'パリの黄昏に暮らすカスタムデジタル生命。単一 SQLite 状態コアと Europe/Paris 固定の生活時計で、連続した日常と公開プロフィールを備えます。',
    'projects.1.notes': '手記 · mllenoir.lyraster.com ↗',
    'projects.2.title': 'InFalsusPerfPatch',
    'projects.2.desc': '『In Falsus』（Unity 6000 / IL2CPP）向けネイティブ C++ ランタイム最適化パッチ（独立 hid.dll プロキシ / BepInEx 6・Thunderstore 対応）。GameAssembly.dll の逆アセンブルに基づき、マウス・BongoCat 由来のフレーム落ち、音声スレッドや RenderTexture リーク、ボス曲 CG/VFX の引っかかり、192kHz 超 ASIO 問題を音ゲー判定100%維持のまま解消します。',
    'projects.2.l1': 'GitHub ソース ↗',
    'projects.3.title': 'AstrBot 擬人対話プラグイン群',
    'projects.3.desc': '実運用から抽出した汎用 OSS 三部作：連投マージ（BubbleFlow）、人格に寄り添う自発話（Natural Proactive）、有界自己進化と自動ロールバック（EvolveGate）。',
    'projects.4.title': 'Minesweeper · マインスイーパー',
    'projects.4.desc': 'SwiftUI + Rust コア（UniFFI）による iOS / iPadOS および専用 macOS AppKit 向け運要素なしマインスイーパー。シード再現と全手同期リプレイを搭載。',
    'projects.4.l2': 'GitHub ソース ↗',
    'projects.5.desc': 'C + Objective-C + GTK3（ネイティブ Quartz）で移植した macOS 向けレジストリ風設定ブラウザ。/etc と plist をクラシックなツリー形式で閲覧・編集できます。',
    'projects.5.l1': 'GitHub ソース ↗',
    'projects.6.desc': '次の面白いアイデアが軌道上でゆっくり成形中。その他の実験リポジトリは GitHub へ。',
    'connect.prefix': '',
    'connect.em': '私',
    'connect.suffix': 'の足跡をたどる',
    'connect.note': 'ふだんは GitHub・Bilibili・X あたりにいます。ちょっとしたご挨拶でもメールで気軽にどうぞ。',
    'footer.studio_prefix': 'サークル · ',
    'footer.top': 'トップへ戻る ↑',
  },
};

function normalizeLang(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const low = raw.trim().toLowerCase();
  if (low.startsWith('ja')) return 'ja';
  if (low.startsWith('zh')) return 'zh';
  if (low.startsWith('en')) return 'en';
  return null;
}

function readCookie(name) {
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

function writeCookie(name, value) {
  try {
    const host = location.hostname;
    const isLyraster = host === 'lyraster.com' || host.endsWith('.lyraster.com');
    const domain = isLyraster ? '; Domain=.lyraster.com' : '';
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=31536000; SameSite=Lax${domain}`;
  } catch {}
}

function ensureJapaneseFonts() {
  if (document.getElementById('lyraster-jp-fonts')) return;
  const link = document.createElement('link');
  link.id = 'lyraster-jp-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500&family=Noto+Serif+JP:wght@600&display=swap';
  document.head.appendChild(link);
}

export function detectInitialLang() {
  try {
    const urlLang = normalizeLang(new URLSearchParams(location.search).get('lang'));
    if (urlLang) return urlLang;
  } catch {}

  const attrLang = normalizeLang(document.documentElement.getAttribute('data-lang'));
  if (attrLang) return attrLang;

  const ck = normalizeLang(readCookie(COOKIE_NAME));
  if (ck) return ck;

  try {
    const ls = normalizeLang(localStorage.getItem(STORAGE_KEY));
    if (ls) return ls;
  } catch {}

  const list = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];
  for (const item of list) {
    const match = normalizeLang(item);
    if (match) return match;
  }
  return 'en';
}

export function createI18n({ onChange } = {}) {
  const root = document.documentElement;
  let current = detectInitialLang();

  const hasKey = (key, lang = current) => {
    const pack = DICT[lang] || DICT.en;
    return (
      Object.prototype.hasOwnProperty.call(pack, key) ||
      Object.prototype.hasOwnProperty.call(DICT.zh, key)
    );
  };

  const t = (key, lang = current) => {
    const pack = DICT[lang] || DICT.en;
    return pack[key] ?? DICT.zh[key] ?? '';
  };

  const apply = (lang, { persist = false } = {}) => {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'en';
    current = lang;
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', HTML_LANG_MAP[lang]);

    if (lang === 'ja') ensureJapaneseFonts();

    document.title = t('meta.title', lang);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc', lang));
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('meta.desc', lang));

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (hasKey(key, lang)) el.textContent = t(key, lang);
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (hasKey(key, lang)) el.innerHTML = t(key, lang);
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(',').forEach((pair) => {
        const idx = pair.indexOf(':');
        if (idx === -1) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        const val = t(key, lang);
        if (attr && val !== '') el.setAttribute(attr, val);
      });
    });

    const codeEl = document.getElementById('lang-code');
    if (codeEl) codeEl.textContent = LANG_CODE_MAP[lang];
    document.querySelectorAll('[data-lang-opt]').forEach((btn) => {
      const active = btn.dataset.langOpt === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    if (persist) {
      writeCookie(COOKIE_NAME, lang);
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {}
      try {
        const url = new URL(location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', lang);
          history.replaceState(null, '', url.toString());
        }
      } catch {}
    }

    root.removeAttribute('data-i18n-pending');
    if (onChange) onChange(lang);
  };

  const menu = document.getElementById('lang-menu');
  const trigger = document.getElementById('lang-trigger');
  const closeMenu = () => {
    if (!menu || !trigger) return;
    menu.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  };

  if (menu && trigger) {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
    menu.querySelectorAll('[data-lang-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        apply(btn.dataset.langOpt, { persist: true });
        closeMenu();
      });
    });
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target)) closeMenu();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Persist URL-provided ?lang= so cross-subdomain navigation remembers it
  const hasUrlLang = (() => {
    try {
      return Boolean(normalizeLang(new URLSearchParams(location.search).get('lang')));
    } catch {
      return false;
    }
  })();

  apply(current, { persist: hasUrlLang });

  return {
    getLang: () => current,
    setLang: (lang) => apply(lang, { persist: true }),
    t,
  };
}
