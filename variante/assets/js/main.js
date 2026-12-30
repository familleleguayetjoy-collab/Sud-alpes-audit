
(() => {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.primary-nav');

  const closeNav = () => {
    if (!toggle || !nav) return;
    toggle.classList.remove('open');
    nav.classList.remove('open');
    header?.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = !nav.classList.contains('open');
      toggle.classList.toggle('open', isOpen);
      nav.classList.toggle('open', isOpen);
      header?.classList.toggle('nav-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      /* Téléphone : on ne verrouille plus le défilement de la page (le basculement provoquait un effet stroboscopique en bas de page avec l'arrêt par slide) */
      if (window.innerWidth > 920) document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    /* Téléphone : le menu reste affiché jusqu'au changement de page (aucune mise en page entre le toucher et la navigation) */
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { if (window.innerWidth > 920) closeNav(); }));
    window.addEventListener('resize', () => { if (window.innerWidth > 920) closeNav(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeNav(); });
  }

  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  document.querySelectorAll('.accordion article').forEach((item) => {
    const button = item.querySelector('button');
    button?.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
    });
  });

  // Variante : applique les effets d'apparition et de lueur sur toutes les pages,
  // sans avoir à annoter chaque élément dans le HTML.
  const autoRevealSelectors = [
    '.section-heading', '.split-heading > div', '.service-card', '.person-card',
    '.values-grid article', '.benefit-grid article', '.sector-tile', '.sector-grid .sector-all',
    '.expertise-accordion article', '.expertise-nav', '.contact-method', '.contact-form',
    '.jobs article', '.article-grid-large article', '.article-grid article',
    '.location-cards article', '.case-card', '.deadline-card', '.priority-card',
    '.value-card', '.team-story-card', '.team-quote', '.expertise-copy',
    '.expertise-visual', '.commercial-band', '.kpi-inline article', '.journey article',
    '.comparison-grid article', '.accordion article', '.mini-proof',
    '.related-grid a', '.diagnostic-preview', '.diagnostic-score', '.resource-filter'
  ];
  document.querySelectorAll(autoRevealSelectors.join(',')).forEach((el) => {
    if (!el.closest('.reveal')) el.classList.add('reveal');
  });
  const revealItems = document.querySelectorAll('.reveal');
  const siblingIndex = (el) => Array.from(el.parentElement?.querySelectorAll(':scope > .reveal') || []).indexOf(el);
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = `${Math.min(siblingIndex(entry.target), 5) * 65}ms`;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  const filters = document.querySelectorAll('[data-filter]');
  const resourceCards = document.querySelectorAll('[data-resource-grid] article');
  filters.forEach((button) => button.addEventListener('click', () => {
    /* un second appui sur le filtre actif revient à « Tous » */
    const again = button.classList.contains('active') && button.dataset.filter !== 'all';
    const category = again ? 'all' : button.dataset.filter;
    filters.forEach((item) => item.classList.toggle('active', item.dataset.filter === category));
    resourceCards.forEach((card) => {
      const hide = category !== 'all' && card.dataset.category !== category;
      card.hidden = hide;
      card.style.display = hide ? 'none' : '';
    });
  }));

  const expertiseAccordion = document.querySelector('[data-expertise-accordion]');
  if (expertiseAccordion) {
    const articles = Array.from(expertiseAccordion.querySelectorAll('article'));
    const navLinks = Array.from(document.querySelectorAll('[data-expertise-nav] a'));
    const openArticle = (id, { scroll } = {}) => {
      articles.forEach((article) => {
        const isTarget = article.id === id;
        article.classList.toggle('open', isTarget);
        article.querySelector('button')?.setAttribute('aria-expanded', String(isTarget));
      });
      navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      if (scroll && window.matchMedia('(max-width: 920px)').matches) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    articles.forEach((article) => {
      article.querySelector('button')?.addEventListener('click', () => {
        openArticle(article.classList.contains('open') ? '' : article.id);
      });
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const id = link.getAttribute('href').slice(1);
        openArticle(id, { scroll: true });
        history.replaceState(null, '', `#${id}`);
      });
    });
    const isPhone = window.matchMedia('(max-width: 920px)').matches;
    const initialId = location.hash ? location.hash.slice(1) : (isPhone ? '' : articles[0]?.id);
    if (articles.some((article) => article.id === initialId)) {
      openArticle(initialId);
      if (location.hash) {
        // onglet demandé par un lien (ex. depuis l'accueil) : on affiche directement son écran
        requestAnimationFrame(() => (isPhone ? document.getElementById(initialId) : expertiseAccordion.closest('section'))?.scrollIntoView({ behavior: 'auto', block: 'start' }));
      }
    } else if (isPhone) {
      openArticle('');
    }
  }

  const countEls = document.querySelectorAll('[data-count-to]');
  if (countEls.length && 'IntersectionObserver' in window) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1300;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = (target * eased).toFixed(decimals).replace('.', ',');
        el.textContent = prefix + value + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => countObserver.observe(el));
  }

  const charts = document.querySelectorAll('[data-chart]');
  if (charts.length && 'IntersectionObserver' in window) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('grown');
          chartObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    charts.forEach((chart) => chartObserver.observe(chart));
  }

  const rotateEl = document.querySelector('[data-rotate-words]');
  if (rotateEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = rotateEl.dataset.rotateWords.split(',');
    let i = 0;
    setInterval(() => {
      rotateEl.style.opacity = '0';
      rotateEl.style.transform = 'translateY(8px)';
      setTimeout(() => {
        i = (i + 1) % words.length;
        rotateEl.textContent = words[i];
        rotateEl.style.transform = 'translateY(-8px)';
        requestAnimationFrame(() => {
          rotateEl.style.opacity = '1';
          rotateEl.style.transform = 'translateY(0)';
        });
      }, 320);
    }, 2800);
  }


  const cookiePanel = document.querySelector('[data-cookie-panel]');
  document.querySelectorAll('[data-cookie-settings]').forEach((button) => button.addEventListener('click', () => {
    if (cookiePanel) cookiePanel.hidden = false;
  }));
  document.querySelector('[data-cookie-close]')?.addEventListener('click', () => {
    if (cookiePanel) cookiePanel.hidden = true;
  });

  /* Mobile : défilement libre et naturel (aucun calage « molette »).
     - barre fixe Appeler / Rendez-vous ;
     - articles de la page Ressources dépliables au toucher. */
  const mqMobile = window.matchMedia('(max-width: 920px)');
  if (mqMobile.matches) {
    const bar = document.createElement('div');
    bar.className = 'mobile-bar';
    bar.innerHTML = '<a href="tel:+33497031530">Appeler</a><a href="rendez-vous.html">Rendez-vous</a>';
    document.body.appendChild(bar);
    document.querySelectorAll('.article-grid-large article').forEach((card) => {
      card.addEventListener('click', () => card.classList.toggle('expanded'));
    });

    /* Détails à la demande : on touche le titre pour déplier (aucune information supprimée). */
    document.querySelectorAll('.values-grid.pillars article').forEach((el, i) => {
      el.classList.add('m-acc');
      const head = el.querySelector('h3, h2');
      if (head) {
        head.setAttribute('role', 'button');
        head.tabIndex = 0;
        head.setAttribute('aria-expanded', 'false');
      }
      const toggle = (e) => {
        if (e.target.closest('a')) return;
        const open = el.classList.toggle('m-open');
        if (head) head.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      el.addEventListener('click', toggle);
      if (head) head.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); }
      });
    });
    /* Équipe : la liste des collaboratrices est repliée par défaut */
    const collab = document.querySelector('body[data-page="equipe"] main > section:nth-of-type(4)');
    const collabGrid = collab && collab.querySelector('.team-grid');
    if (collabGrid) {
      const n = collabGrid.querySelectorAll('.person-card').length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-more';
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = 'Voir les ' + n + ' collaboratrices';
      collabGrid.before(btn);
      btn.addEventListener('click', () => {
        const open = collab.classList.toggle('m-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.textContent = open ? 'Masquer la liste' : 'Voir les ' + n + ' collaboratrices';
      });
    }

    /* lien direct vers un secteur ou une étape : on ouvre l'élément visé */
    const openFromHash = () => {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains('m-acc')) {
        target.classList.add('m-open');
        target.querySelector('h2, h3')?.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  /* Téléphone : chaque section « s'allume » une fois le défilement arrêté dessus (fondu doux, aucun mouvement pendant le glissé) */
  if (mqMobile.matches && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const secs = document.querySelectorAll('main > section');
    document.documentElement.classList.add('js-slides');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const need = Math.min(en.boundingClientRect.height * 0.55, window.innerHeight * 0.5);
        if (en.isIntersecting && en.intersectionRect.height >= need) {
          window.setTimeout(() => en.target.classList.add('is-active'), 120);
          io.unobserve(en.target);
        }
      });
    }, { threshold: [0, 0.2, 0.4, 0.55, 0.7, 0.85, 1] });
    secs.forEach((sec, i) => { if (i === 0) sec.classList.add('is-active'); else io.observe(sec); });
  }

  /* Contact : présélection de la demande depuis un lien (?sujet=transmission…) */
  const subjectParam = new URLSearchParams(location.search).get('sujet');
  const subjectSelect = document.querySelector('select[name="sujet"]');
  if (subjectParam && subjectSelect && Array.from(subjectSelect.options).some((o) => o.value === subjectParam)) subjectSelect.value = subjectParam;

  /* Téléphone : hauteur réelle de la fenêtre (la barre d'adresse du navigateur change la hauteur visible) */
  /* Hauteur d'une slide : unité « petite fenêtre » (barre d'adresse affichée) fixée une fois pour toutes. Elle ne bouge plus jamais pendant le défilement (barre qui se replie ou revient). */
  const root = document.documentElement;
  if (window.CSS && CSS.supports && CSS.supports('height', '100svh')) {
    root.style.setProperty('--app-h', '100svh');
  } else {
    let appW = window.innerWidth;
    const setAppH = () => root.style.setProperty('--app-h', window.innerHeight + 'px');
    setAppH();
    window.addEventListener('resize', () => { if (window.innerWidth !== appW) { appW = window.innerWidth; setAppH(); } });
  }

  /* Hauteur du pied de page : la dernière section + le pied tiennent dans un écran. */
  const footerEl = document.querySelector('.site-footer');
  if (footerEl) {
    const setFooterH = () => document.documentElement.style.setProperty('--footer-h', footerEl.offsetHeight + 'px');
    setFooterH();
    window.addEventListener('resize', setFooterH);
    window.addEventListener('load', setFooterH);
  }
})();


/* Retours du 28 décembre : variante de titre (?titre=2) et défilement des actualités */
(function(){
  try{
    if(/[?&]accueil=2/.test(location.search))document.documentElement.classList.add('hero-b');
    if(/[?&]histoire=2/.test(location.search))document.documentElement.classList.add('hist-b');
    if(/[?&]titre=2/.test(location.search)){var h=document.querySelector('.hero-home h1');if(h)h.innerHTML='Comprendre.<br/>Anticiper.<br/><em>Décider.</em>';}
    var g=document.querySelector('[data-resource-grid]');if(!g)return;
    var L=g.closest('.resource-layout')||g.parentElement,n=L.querySelector('.car-next');if(!n)return;
    function step(){return g.clientWidth+(parseFloat(getComputedStyle(g).columnGap)||0)}
    function upd(){var end=g.scrollLeft+g.clientWidth>=g.scrollWidth-4;n.classList.toggle('at-end',end);n.classList.toggle('no-scroll',g.scrollWidth<=g.clientWidth+4)}
    n.addEventListener('click',function(){if(g.scrollLeft+g.clientWidth>=g.scrollWidth-4)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:step(),behavior:'smooth'})});
    g.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);
    document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-resource-filters]')){g.scrollLeft=0;setTimeout(upd,60)}});
    upd();
  }catch(e){}
})();

/* Téléphone : « Prendre rendez-vous » mène directement au formulaire ; catégories d'actualités → articles */
(function(){try{
  var mq=window.matchMedia('(max-width: 920px)');
  if(mq.matches){document.querySelectorAll('.nav-wrap a.btn[href="contact.html"],.primary-nav a.btn[href="contact.html"]').forEach(function(a){a.setAttribute('href','rendez-vous.html')});}
  if(mq.matches){document.querySelectorAll('.primary-nav a[href="contact.html"]:not(.btn)').forEach(function(a){a.textContent='Nous rendre visite'})}
  var f=document.querySelector('[data-resource-filters]');
  if(f){f.addEventListener('click',function(e){if(mq.matches&&e.target.closest('button')){setTimeout(function(){var c=document.querySelector('.article-carousel');if(c)c.scrollIntoView({behavior:'smooth',block:'center'})},120)}})}
}catch(e){}})();

/* Téléphone : toujours arriver en haut de la page (pas de retour au dernier défilement) */
(function(){try{
  if(window.matchMedia('(max-width: 920px)').matches){
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    if(!location.hash){window.scrollTo(0,0);window.addEventListener('pageshow',function(){if(!location.hash)window.scrollTo(0,0)})}
  }
}catch(e){}})();

/* Téléphone : arrivée toujours en haut (menu, lien, retour…), même si le navigateur restaure une position ou si la mise en page bouge au chargement */
(function(){try{
  if(!window.matchMedia('(max-width: 920px)').matches||location.hash)return;
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  var moved=false,root=document.documentElement;
  ['touchmove','wheel','keydown'].forEach(function(ev){window.addEventListener(ev,function(){moved=true},{passive:true,once:true})});
  function top(){if(moved||window.scrollY<=1)return;var s=root.style.scrollSnapType;root.style.scrollSnapType='none';window.scrollTo(0,0);root.scrollTop=0;document.body.scrollTop=0;setTimeout(function(){root.style.scrollSnapType=s},60)}
  var n=0,calm=0,iv=setInterval(function(){if(window.scrollY<=1)calm++;else calm=0;top();if(++n>35||calm>8)clearInterval(iv)},80);
  window.addEventListener('load',function(){top();setTimeout(top,200);setTimeout(top,700)});
  window.addEventListener('resize',top);
  if(window.visualViewport)window.visualViewport.addEventListener('resize',top);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(top);
}catch(e){}})();

/* Téléphone : un choix dans le menu (ou le logo) ramène en haut de la page, sans transition ni défilement animé */
(function(){try{
  var mq=window.matchMedia('(max-width: 920px)');
  if(!mq.matches)return;
  var root=document.documentElement;
  function file(p){return p.replace(/\/index\.html$/,'/').replace(/^.*\//,'')}
  function jumpTop(){var sc=document.getElementById('s2a-scroll');var t=sc||root;var s=t.style.scrollSnapType;t.style.scrollSnapType='none';t.scrollTop=0;window.scrollTo(0,0);setTimeout(function(){t.scrollTop=0;t.style.scrollSnapType=s},120)}
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.primary-nav a[href], .brand[href]');
    if(!a||a.target==='_blank')return;
    var href=a.getAttribute('href')||'';
    if(href.charAt(0)==='#'&&href!=='#top')return;
    var u=new URL(href==='#top'?'index.html':href,location.href);
    e.preventDefault();e.stopImmediatePropagation();
    if(file(u.pathname)===file(location.pathname)&&!u.hash){
      /* même page : on ferme le menu et on saute en haut, instantanément */
      var h=document.querySelector('.site-header');if(h)h.classList.remove('nav-open');
      var n=document.querySelector('.primary-nav');if(n)n.classList.remove('open','is-open');
      var t=document.querySelector('.nav-toggle');if(t){t.classList.remove('open');t.setAttribute('aria-expanded','false')}
      jumpTop();return;
    }
    try{sessionStorage.setItem('s2aTop','1')}catch(_){}
    /* paramètre unique : la page est toujours rechargée à jour, jamais depuis une ancienne copie du navigateur */
    u.searchParams.set('r',Date.now().toString(36));
    location.assign(u.href);
  },true);
  window.addEventListener('pageshow',function(e){if(e.persisted&&!location.hash)jumpTop()});
}catch(e){}})();

/* Téléphone, page Expertises : sécurité de calage. Si le navigateur arrête la zone de défilement entre deux écrans,
   on la recale doucement sur le sommaire ou l'expertise la plus proche (jamais pendant qu'un doigt est posé ou qu'un champ est en saisie). */
(function(){try{
  if(!window.matchMedia('(max-width: 920px)').matches)return;
  var sc=document.getElementById('s2a-scroll');
  if(!sc||!sc.querySelector('.expertise-accordion'))return;
  var touching=false,timer=0;
  function targets(){
    var R=sc.getBoundingClientRect(),ch=sc.clientHeight,max=sc.scrollHeight-ch,out=[];
    sc.querySelectorAll('main>section,.expertise-faq>div:first-child,.expertise-accordion>article,.site-footer').forEach(function(el){
      var cs=getComputedStyle(el);if(cs.display==='none'||!cs.scrollSnapAlign||cs.scrollSnapAlign==='none')return;
      var r=el.getBoundingClientRect();if(r.height<2)return;
      var top=r.top-R.top+sc.scrollTop,a=cs.scrollSnapAlign.split(' ')[0];
      var y=a==='end'?top+r.height-ch:a==='center'?top+(r.height-ch)/2:top;
      out.push({y:Math.max(0,Math.min(max,y)),free:r.height>ch+2?[top,top+r.height-ch]:null});
    });
    return {list:out,max:max};
  }
  function settle(){
    timer=0;
    if(touching)return;
    var ae=document.activeElement;if(ae&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
    var t=targets(),cur=sc.scrollTop;
    if(cur<=1||cur>=t.max-1)return;
    var best=null,d=1e9;
    for(var i=0;i<t.list.length;i++){
      var o=t.list[i];
      if(o.free&&cur>=o.free[0]-1&&cur<=o.free[1]+1)return; /* zone libre : section plus haute que l'écran */
      var dd=Math.abs(o.y-cur);if(dd<d){d=dd;best=o.y}
    }
    if(best===null||d<=2)return;
    sc.scrollTo({top:best,behavior:'smooth'});
  }
  function arm(){clearTimeout(timer);timer=setTimeout(settle,170)}
  sc.addEventListener('scroll',arm,{passive:true});
  sc.addEventListener('touchstart',function(){touching=true;clearTimeout(timer)},{passive:true});
  ['touchend','touchcancel'].forEach(function(ev){sc.addEventListener(ev,function(){touching=false;arm()},{passive:true})});
}catch(e){}})();
