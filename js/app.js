(function () {
  /**
   * Centralized links configuration.
   * Update these values with your real email, social profiles, and repository URLs.
   */
  const SITE_LINKS = {
    email: 'mailto:lucasgabriel3490@gmail.com',
    github: 'https://github.com/LucasTracker',
    linkedin: 'https://www.linkedin.com/in/lucas-souza-292b981b8/',
    repoTransAudio: 'https://github.com/LucasTracker/TransAudio',
    repoMyOwnScanner: 'https://github.com/LucasTracker/myOwnerScanner',
    repoAinspec: 'https://www.instagram.com/ainspecbr?dmpr=b2hvdnRzdHZ6aWht',
  };

  /**
   * Bilingual copy extracted directly from the Google Stitch screens
   * (Minimalist AI Engineer Portfolio — PT-BR & EN).
   */
  const TRANSLATIONS = {
    pt: {
      htmlLang: 'pt-BR',
      pageTitle: 'Lucas Souza — Engenheiro de IA & Pesquisador de LLMs',
      metaDescription:
        'Portfólio de Lucas Souza — Engenheiro de IA e Pesquisador de LLMs. Eficiência em criação de plataformas e pesquisas voltadas a Inteligência Artificial.',
      langSwitcherAria: 'Seletor de idioma',
      'intro.ariaLabel': 'Introdução',
      'intro.status': 'Verificação concluída',
      'visitors.label': 'visitantes',
      'visitors.labelSingular': 'visitante',
      'hero.subtitle': 'ENGENHEIRO DE IA & PESQUISADOR DE LLMs',
      'hero.heading':
        'Eficiência em criação de plataformas e pesquisas voltadas a Inteligência Artificial.',
      'hero.portraitAlt': 'Retrato de Lucas Souza',
      'projects.heading': 'Projetos',
      'projects.viewRepo': 'Ver repositório',
      'projects.viewInstagram': 'Ver no Instagram',
      'projects.transaudio.meta': '2026 · Transcrição de Música & Áudio',
      'projects.transaudio.desc':
        'Aplicativo que transcreve músicas e áudios usando Google Gemini Transcribe, integrando transcrições tanto de letras cantadas quanto de áudio falado pelo usuário.',
      'projects.scanner.meta': '2025 · Visão no Dispositivo',
      'projects.scanner.desc':
        'Aplicativo de digitalização de documentos e OCR com Google ML Kit para reconhecimento de texto rápido e privado no dispositivo, com exportação limpa em PDF.',
      'projects.ainspec.meta': '2025 · Governança de Agentes',
      'projects.ainspec.desc':
        'Plataforma voltada para governança de IA e lançamentos de agentes de código, com rastreio de tokens, análise de commits e controle antes da produção.',
      'projects.ainspec.tag1': 'Governança de IA',
      'research.kicker': 'ARQUITETURA DE LLMs',
      'research.heading': 'Pesquisas',
      'research.comingSoon': 'Em breve',
      'research.desc':
        'Publicações e estudos em andamento sobre arquitetura de LLMs.',
      'clients.kicker': 'HISTÓRICO',
      'clients.heading': 'Clientes atendidos',
      'contact.kicker': 'CONTATO',
      'contact.heading': 'Vamos construir algo juntos.',
      'contact.emailLabel': 'E-mail',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Lucas Souza — AI Engineer & LLM Researcher',
      metaDescription:
        'Portfolio of Lucas Souza — AI Engineer & LLM Researcher. Efficiency in building platforms and research focused on Artificial Intelligence.',
      langSwitcherAria: 'Language switcher',
      'intro.ariaLabel': 'Introduction',
      'intro.status': 'Verification complete',
      'visitors.label': 'visitors',
      'visitors.labelSingular': 'visitor',
      'hero.subtitle': 'AI ENGINEER & LLM RESEARCHER',
      'hero.heading':
        'Efficiency in building platforms and research focused on Artificial Intelligence.',
      'hero.portraitAlt': 'Portrait of Lucas Souza',
      'projects.heading': 'Projects',
      'projects.viewRepo': 'View repository',
      'projects.viewInstagram': 'View on Instagram',
      'projects.transaudio.meta': '2026 · Music & Audio Transcription',
      'projects.transaudio.desc':
        'Application that transcribes music and audio using Google Gemini Transcribe, integrating transcriptions of both sung lyrics and spoken user audio.',
      'projects.scanner.meta': '2025 · On-Device Vision',
      'projects.scanner.desc':
        'Document and OCR scanning app utilizing Google ML Kit for fast, privacy-first on-device text recognition and clean PDF export.',
      'projects.ainspec.meta': '2025 · Agent Governance',
      'projects.ainspec.desc':
        'Platform focused on AI governance and code agent launches, featuring token tracking, commit analysis, and pre-production control.',
      'projects.ainspec.tag1': 'AI Governance',
      'research.kicker': 'LLM ARCHITECTURE',
      'research.heading': 'Research',
      'research.comingSoon': 'Coming soon',
      'research.desc':
        'Publications and ongoing studies on LLM architecture.',
      'clients.kicker': 'WORK HISTORY',
      'clients.heading': 'Clients Served',
      'contact.kicker': 'CORRESPONDENCE',
      'contact.heading': 'Let’s build something together.',
      'contact.emailLabel': 'Email',
    },
  };

  function applyLinks() {
    document.querySelectorAll('[data-link]').forEach((el) => {
      const key = el.getAttribute('data-link');
      const href = SITE_LINKS[key];
      if (!href) return;

      el.setAttribute('href', href);

      if (/^https?:\/\//.test(href)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      } else {
        el.removeAttribute('target');
        el.removeAttribute('rel');
      }
    });
  }

  let currentLang = 'pt';
  let currentVisitorCount = null;

  function renderVisitorCount() {
    const countEl = document.getElementById('visitor-count');
    const labelEl = document.getElementById('visitor-label');
    if (!countEl || currentVisitorCount === null) return;

    const copy = TRANSLATIONS[currentLang] || TRANSLATIONS.pt;
    const locale = currentLang === 'pt' ? 'pt-BR' : 'en-US';
    countEl.textContent = new Intl.NumberFormat(locale).format(currentVisitorCount);
    if (labelEl) {
      labelEl.textContent =
        currentVisitorCount === 1
          ? copy['visitors.labelSingular']
          : copy['visitors.label'];
    }
  }

  function initVisitorCounter() {
    const badge = document.getElementById('visitor-badge');
    const countEl = document.getElementById('visitor-count');
    if (!badge || !countEl) return;

    const KEY = 'lucastracker-mylandingpage-visits';
    const SESSION_FLAG = 'lucas_visit_counted';
    let alreadyCounted = false;

    try {
      alreadyCounted = sessionStorage.getItem(SESSION_FLAG) === 'true';
    } catch (_) {
      // Ignore storage errors
    }

    const action = alreadyCounted ? 'get' : 'hit';
    const url = `https://countapi.mileshilliard.com/api/v1/${action}/${KEY}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (typeof data.value !== 'number') {
          throw new Error('Invalid counter payload');
        }
        currentVisitorCount = data.value;
        renderVisitorCount();

        if (!alreadyCounted) {
          try {
            sessionStorage.setItem(SESSION_FLAG, 'true');
          } catch (_) {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        badge.hidden = true;
      });
  }

  function applyLanguage(lang, persist) {
    const copy = TRANSLATIONS[lang] || TRANSLATIONS.pt;
    const activeLang = TRANSLATIONS[lang] ? lang : 'pt';
    currentLang = activeLang;

    document.documentElement.lang = copy.htmlLang;
    document.title = copy.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', copy.metaDescription);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', copy.pageTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', copy.metaDescription);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (copy[key] !== undefined) {
        el.textContent = copy[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (copy[key] !== undefined) {
        el.setAttribute('aria-label', copy[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (copy[key] !== undefined) {
        el.setAttribute('alt', copy[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === activeLang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.classList.toggle('is-active', isActive);
    });

    if (persist) {
      try {
        localStorage.setItem('portfolio-lang', activeLang);
      } catch (_) {
        // Ignore storage errors in restricted contexts
      }
    }

    renderVisitorCount();
  }

  function resolveInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang');
    if (fromQuery === 'en' || fromQuery === 'pt') return fromQuery;

    try {
      const fromStorage = localStorage.getItem('portfolio-lang');
      if (fromStorage === 'en' || fromStorage === 'pt') return fromStorage;
    } catch (_) {
      // Ignore storage errors
    }

    return 'pt';
  }

  function initIntro() {
    const overlay = document.getElementById('intro-overlay');
    if (!overlay) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      overlay.classList.add('is-hidden');
      overlay.setAttribute('aria-hidden', 'true');
      return;
    }

    let dismissed = false;
    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      overlay.classList.add('is-leaving');
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => {
        overlay.classList.add('is-hidden');
        overlay.setAttribute('aria-hidden', 'true');
      }, 600);
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') dismissIntro();
    }

    overlay.addEventListener('click', dismissIntro, { once: true });
    window.addEventListener('keydown', onKeyDown);

    // Wait for avatar + name + verification checkmark sequence to finish
    window.setTimeout(dismissIntro, 2100);
  }

  applyLinks();
  applyLanguage(resolveInitialLanguage(), false);
  initIntro();
  initVisitorCounter();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      applyLanguage(lang, true);
    });
  });
})();
