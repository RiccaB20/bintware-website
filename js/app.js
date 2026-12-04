  // WAVEFORM (Hero live voice example)
  (function(){
    const wave = document.getElementById('wave');
    if(!wave) return;
    const N = 64;
    const frag = document.createDocumentFragment();
    for(let i = 0; i < N; i++){
      const b = document.createElement('span');
      b.className = 'bar';
      const center = Math.abs(i - N / 2) / (N / 2);
      const h = Math.max(0.25, (1 - center * center) * (0.5 + Math.random() * 0.8));
      b.style.setProperty('--h', h.toFixed(2));
      b.style.setProperty('--d', (0.6 + Math.random() * 1.1).toFixed(2) + 's');
      b.style.animationDelay = (-Math.random() * 2) + 's';
      frag.appendChild(b);
    }
    wave.appendChild(frag);
  })();

  // CALL TIMER (Hero live voice example)
  (function(){
    const el = document.getElementById('callTimer');
    if(!el) return;
    let s = 42;
    setInterval(() => {
      if(document.hidden) return;
      s++;
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      el.textContent = `${m}:${ss}`;
    }, 1000);
  })();

  // REVEAL ON SCROLL
  (function(){
    const SELECTORS = '.section-head, .feature .viz, .use, .work-card, .metric, .scenario-card, .contact-card, .use-rest, .arch-explainer';
    const els = document.querySelectorAll(SELECTORS);
    if(!els.length) return;
    if(!('IntersectionObserver' in window)){
      els.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting){
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -20px 0px' });

    els.forEach(el => {
      const rect = el.getBoundingClientRect();
      if(rect.top < vh * 0.95){
        el.classList.add('is-visible');
      } else {
        el.classList.add('fade-in');
        io.observe(el);
      }
    });
  })();

  // MOBILE NAV TOGGLE
  (function(){
    const nav = document.querySelector('nav.top');
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('nav.top .links');
    if(!toggle || !links) return;
    function setOpen(open){
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    }
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && links.classList.contains('is-open')){
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if(links.classList.contains('is-open') && nav && !nav.contains(e.target)){
        setOpen(false);
      }
    });
  })();

  // HIDE TOP NAVBAR ON SCROLL DOWN (Fallback where CSS scroll-state queries aren't supported)
  (function(){
    if(typeof CSS !== 'undefined' && CSS.supports && CSS.supports('container-type', 'scroll-state')) return;
    const bar = document.querySelector('nav.top');
    if(!bar) return;
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, maxY));
      if(y === lastY) return;
      bar.classList.toggle('is-hidden', y > lastY && y > bar.offsetHeight);
      lastY = y;
    }, { passive: true });
  })();

  // DUAL-REGISTER .VIZ TOGGLE (Vista pratica | Dietro le quinte)
  (function(){
    document.querySelectorAll('.viz-toggle').forEach((group) => {
      const viz = group.closest('.viz');
      if(!viz) return;
      const buttons = group.querySelectorAll('.viz-toggle-btn');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-target-view') || 'plain';
          viz.setAttribute('data-view', mode);
          buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        });
      });
    });
  })();

  // BLOG READING PROGRESS FALLBACK (only when CSS animation-timeline: scroll() is unsupported)
  (function(){
    const bar = document.querySelector('.reading-progress');
    if(!bar) return;
    if(typeof window.matchMedia === 'function' && !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    if(typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()')) return;
    function update(){
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  })();

  // BLOG SCROLL-REVEAL FALLBACK (only when CSS view() + animation-range: entry are unsupported)
  (function(){
    const body = document.querySelector('.article-body');
    if(!body) return;
    if(typeof window.matchMedia === 'function' && !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    if(typeof CSS !== 'undefined' && CSS.supports && CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return;
    if(!('IntersectionObserver' in window)) return;
    const targets = body.querySelectorAll('h2, blockquote, .table-scroll, .calc-box, figure:not(:first-child)');
    if(!targets.length) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
    targets.forEach((el) => {
      if(el.getBoundingClientRect().top >= vh * 0.92){
        el.classList.add('js-blog-reveal');
        io.observe(el);
      }
    });
  })();

  // PAUSE / RESUME CONTROL FOR PERSISTENT ANIMATED DIAGRAMS (WCAG 2.2.2)
  (function(){
    document.querySelectorAll('[data-anim-toggle]').forEach((btn) => {
      const fig = btn.closest('figure');
      if(!fig) return;
      btn.addEventListener('click', () => {
        const paused = fig.classList.toggle('is-paused');
        btn.textContent = paused ? 'Riprendi animazione' : 'Pausa animazione';
      });
    });
  })();

  // COPY BUTTON (Invoker Commands + single fallback + VoiceOver repeat dedup)
  (function(){
    const timers = new WeakMap();
    let lastMessage = '';

    function report(button, ok){
      const tip = button.nextElementSibling;
      clearTimeout(timers.get(button));
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      let message = ok ? 'Link copiato' : 'Copia non riuscita';
      if(message === lastMessage) message += '\u00A0';
      lastMessage = message;
      if(tip) tip.textContent = '';
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
      if(tip) requestAnimationFrame(() => { tip.textContent = message; });
      timers.set(button, setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if(tip) tip.textContent = '';
      }, 2200));
    }

    async function copyFromTarget(button, target){
      if(!target) return;
      const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
      if(!text) return;
      try {
        await navigator.clipboard.writeText(text);
        report(button, true);
      } catch {
        report(button, false);
      }
    }

    if('CommandEvent' in window){
      document.addEventListener('command', (event) => {
        if(event.command === '--copy') copyFromTarget(event.source, event.target);
      }, true);
    } else {
      document.addEventListener('click', (event) => {
        if(event.defaultPrevented) return;
        const button = event.target.closest('button[command="--copy"]');
        if(!button) return;
        const target = document.getElementById(button.getAttribute('commandfor'));
        if(target) copyFromTarget(button, target);
      });
    }

    document.querySelectorAll('[data-print-sheet]').forEach((btn) => {
      btn.addEventListener('click', () => window.print());
    });
  })();

  // SMOOTH SCROLL FOR SAME-PAGE HASH LINKS
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      if(!id) return;
      const el = document.getElementById(id);
      if(el){
        e.preventDefault();
        document.querySelectorAll('.fade-in:not(.is-visible)').forEach(node => node.classList.add('is-visible'));
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if(history.pushState){
          history.pushState(null, '', '#' + id);
        }
      }
    });
  });

  // GA4 CONVERSION TRACKING (Google Calendar & Contact clicks)
  (function(){
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if(!a || typeof gtag !== 'function') return;
      const href = a.getAttribute('href') || '';
      if(href.includes('calendar.app.google')){
        gtag('event', 'book_call_click', {
          'event_category': 'conversion',
          'event_label': location.pathname,
          'link_url': href
        });
        gtag('event', 'generate_lead', {
          'method': 'google_calendar',
          'page_path': location.pathname
        });
      } else if(href.startsWith('mailto:') || href.startsWith('tel:')){
        gtag('event', 'contact_click', {
          'method': href.startsWith('mailto:') ? 'email' : 'phone',
          'page_path': location.pathname
        });
      }
    });
  })();

  // COOKIE CONSENT BANNER — GDPR / Consent Mode v2
  (function(){
    const KEY = 'bw_consent';
    const GA_ID = 'G-8D715JET3M';

    function safeGetConsent(){
      try { return localStorage.getItem(KEY); } catch(e){ return null; }
    }

    function safeSetConsent(val){
      try {
        if(val === null) localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, val);
      } catch(e){}
    }

    function clearAnalyticsCookies(){
      window['ga-disable-' + GA_ID] = true;
      if(typeof gtag === 'function'){
        gtag('consent', 'update', {
          'ad_storage': 'denied',
          'ad_user_data': 'denied',
          'ad_personalization': 'denied',
          'analytics_storage': 'denied'
        });
      }
      const names = new Set(['_ga', '_ga_8D715JET3M', '_gid', '_gat']);
      try {
        document.cookie.split(';').forEach(function(c){
          const name = c.split('=')[0].trim();
          if(name.indexOf('_ga') === 0 || name.indexOf('_gid') === 0 || name.indexOf('_gat') === 0){
            names.add(name);
          }
        });
      } catch(e){}

      const host = location.hostname || '';
      const domains = ['', host, '.' + host];
      const parts = host.split('.');
      if(parts.length >= 2){
        const rootDomain = parts.slice(-2).join('.');
        domains.push(rootDomain, '.' + rootDomain);
      }
      const paths = ['/', location.pathname || '/'];

      names.forEach(function(name){
        domains.forEach(function(dom){
          paths.forEach(function(p){
            const domAttr = dom ? '; domain=' + dom : '';
            document.cookie = name + '=; Max-Age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=' + p + domAttr + '; SameSite=Lax';
          });
        });
      });
    }

    function showBanner(){
      const existing = document.querySelector('.cookie-banner');
      if(existing) existing.remove();

      const b = document.createElement('div');
      b.className = 'cookie-banner';
      b.setAttribute('role', 'dialog');
      b.setAttribute('aria-label', 'Preferenze consenso cookie');
      b.innerHTML =
        '<p class="cb-text">Usiamo Google Analytics in modalità anonimizzata per capire come navighi il sito (cookie analitici). Puoi accettare o rifiutare in qualsiasi momento — il sito funziona ugualmente. <a href="/privacy.html">Dettagli privacy</a>.</p>' +
        '<div class="cb-actions">' +
          '<button type="button" class="cb-reject">Rifiuta</button>' +
          '<button type="button" class="cb-accept">Accetta</button>' +
        '</div>';
      document.body.appendChild(b);

      function decide(value){
        safeSetConsent(value);
        if(value === 'granted'){
          window['ga-disable-' + GA_ID] = false;
          if(typeof gtag === 'function'){
            gtag('consent', 'update', { 'analytics_storage': 'granted' });
          }
        } else {
          clearAnalyticsCookies();
        }
        b.remove();
      }
      b.querySelector('.cb-accept').addEventListener('click', function(){ decide('granted'); });
      b.querySelector('.cb-reject').addEventListener('click', function(){ decide('denied'); });
    }

    function injectFooterResetLink(){
      const footLinksContainer = document.querySelector('footer.foot .foot-links') || document.querySelector('footer.foot .inner > div:last-child');
      if(!footLinksContainer || footLinksContainer.querySelector('[data-cookie-reset]')) return;
      const btn = document.createElement('a');
      btn.href = '#preferenze-cookie';
      btn.setAttribute('data-cookie-reset', 'true');
      btn.textContent = 'Preferenze cookie';
      btn.addEventListener('click', function(e){
        e.preventDefault();
        window.bwCookieReset();
      });
      footLinksContainer.appendChild(btn);
    }

    window.bwCookieReset = function(){
      safeSetConsent(null);
      clearAnalyticsCookies();
      showBanner();
    };

    function init(){
      injectFooterResetLink();
      const stored = safeGetConsent();
      if(stored === 'granted'){
        window['ga-disable-' + GA_ID] = false;
        if(typeof gtag === 'function'){
          gtag('consent', 'update', { 'analytics_storage': 'granted' });
        }
        return;
      }
      if(stored === 'denied'){
        clearAnalyticsCookies();
        return;
      }
      showBanner();
    }

    if(document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  })();
