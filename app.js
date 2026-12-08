(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [...document.querySelectorAll('[data-scene]')].map(element => ({
    element, type: element.dataset.scene, stage: element.querySelector('.stage'), phase: -1,
  }));
  const hero = scenes.find(s => s.type === 'hero');
  const pillars = scenes.find(s => s.type === 'pillars');
  const journey = scenes.find(s => s.type === 'journey');
  const purpose = scenes.find(s => s.type === 'purpose');
  const words = [...document.querySelectorAll('.manifesto-word')];
  const title = document.querySelector('#manifesto-title');
  const manifesto = document.querySelector('.manifesto');
  const ribbons = document.querySelector('.ribbons');
  const welcome = document.querySelector('.welcome');
  const welcomePhoto = document.querySelector('.welcome-photo');
  const mobileContact = document.querySelector('.mobile-contact');
  const motionToggle = document.querySelector('.motion-toggle');
  const cards = [...document.querySelectorAll('[data-pillar-card]')];
  const phaseButtons = [...document.querySelectorAll('.pillar-controls button')];
  const rows = [...document.querySelectorAll('[data-purpose-line]')];
  const plate = document.querySelector('[data-purpose-plate]');
  const journeyLinks = [...document.querySelectorAll('.journey-copy a')];
  const gallery = document.querySelector('.service-gallery');
  const previous = document.querySelector('[data-gallery-prev]');
  const next = document.querySelector('[data-gallery-next]');
  const status = document.querySelector('.gallery-status');
  const clamp = n => Math.min(1, Math.max(0, n));
  const lerp = (a, b, p) => a + (b - a) * p;
  let enabled = false;
  let frame = 0;
  let needsMeasure = true;
  let geometry = {};
  let rowGeometry = [];
  let galleryStep = 0;
  let lastGalleryIndex = -1;
  let preference = '';
  try { preference = localStorage.getItem('darlan-motion') || ''; } catch {}
  root.classList.add('js');

  function applyPreference() {
    enabled = !reduceMotion.matches && preference !== 'reduce';
    root.classList.toggle('motion-enabled', enabled);
    root.dataset.motion = enabled ? 'on' : 'off';
    motionToggle.hidden = false;
    motionToggle.disabled = reduceMotion.matches;
    motionToggle.setAttribute('aria-pressed', String(!enabled));
    motionToggle.textContent = reduceMotion.matches ? 'Animações reduzidas pelo sistema' : enabled ? 'Reduzir animações' : 'Ativar animações';
    scenes.forEach(scene => { scene.phase = -1; });
    requestMeasure();
  }

  function pageTop(element) { return element.getBoundingClientRect().top + scrollY; }

  function measure() {
    const vh = innerHeight;
    const width = document.documentElement.clientWidth;
    const wide = width >= 960;
    // Enable pinning only where the real composition has enough room.
    scenes.forEach(scene => {
      let pin = enabled && wide && vh >= 740;
      if (scene.type === 'hero') pin = enabled && wide && vh >= 820;
      if (scene.type === 'purpose') pin = enabled && vh >= 790 && (wide || width >= 350 && width <= 650);
      scene.element.dataset.pin = String(pin);
      scene.phase = -1;
    });
    document.querySelector('.pillar-deck').style.removeProperty('--card-height');
    let cardHeight = Math.ceil(Math.max(...cards.map(card => card.scrollHeight)));
    document.querySelector('.pillar-deck').style.setProperty('--card-height', cardHeight + 'px');
    scenes.forEach(scene => {
      if (scene.element.dataset.pin !== 'true') return;
      const css = getComputedStyle(scene.stage);
      const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
      let required = 0;
      if (scene.type === 'hero') {
        const copy = scene.element.querySelector('.hero-copy');
        required = copy.offsetTop + copy.offsetHeight + scene.element.querySelector('.hero-foot').offsetHeight;
      }
      if (scene.type === 'pillars') required = padding + Math.max(
        scene.element.querySelector('.pillar-intro').offsetHeight,
        scene.element.querySelector('.pillar-portrait').offsetHeight,
        scene.element.querySelector('.pillar-deck').offsetHeight,
      );
      if (scene.type === 'journey') required = scene.element.querySelector('.journey-copy').offsetHeight + 170;
      if (scene.type === 'purpose') {
        const list = scene.element.querySelector('.purpose-list');
        required = padding + scene.element.querySelector('.purpose-intro').offsetHeight + list.offsetHeight + parseFloat(getComputedStyle(list).marginTop);
      }
      // Decorative rings and parallax can extend beyond the clipped stage.
      // Only content geometry decides whether a scene is safe to pin.
      if (required > vh + 2) scene.element.dataset.pin = 'false';
    });
    scenes.forEach(scene => {
      scene.top = pageTop(scene.element);
      scene.height = scene.element.offsetHeight;
      scene.pin = scene.element.dataset.pin === 'true';
    });
    rowGeometry = rows.map(row => ({ top: row.offsetTop, height: row.offsetHeight }));
    geometry = {
      vh,
      titleTop: pageTop(title), titleHeight: title.offsetHeight,
      ribbonTop: pageTop(ribbons), ribbonHeight: ribbons.offsetHeight,
      ribbonTravel: Math.min(800, ribbons.querySelector('.ribbon').scrollWidth * .12),
      welcomeTop: pageTop(welcome), photoTop: pageTop(welcomePhoto), photoHeight: welcomePhoto.offsetHeight,
      pageHeight: document.documentElement.scrollHeight,
    };
    const first = gallery.firstElementChild;
    galleryStep = first.offsetWidth + (parseFloat(getComputedStyle(gallery).columnGap) || 0);
    updateGallery();
    needsMeasure = false;
  }

  function phase(scene, p, count) {
    const index = Math.min(count - 1, Math.floor(clamp(p) * count));
    if (scene.phase === index) return index;
    scene.phase = index;
    if (scene.type === 'pillars') {
      cards.forEach((card, i) => {
        card.dataset.state = i < index ? 'past' : i === index ? 'active' : 'future';
        card.style.setProperty('--card-y', (i <= index ? (i - index) * 17 : 260) + 'px');
        card.style.setProperty('--card-scale', i <= index ? String(1 - (index - i) * .035) : '1');
      });
      phaseButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    if (scene.type === 'purpose') rows.forEach((row, i) => row.dataset.active = String(i === index));
    return index;
  }

  function draw() {
    frame = 0;
    if (needsMeasure) measure();
    const y = scrollY;
    const vh = geometry.vh;
    const progress = scene => scene.pin
      ? clamp((y - scene.top) / Math.max(1, scene.height - vh))
      : clamp((y + vh - scene.top) / Math.max(1, scene.height + vh));
    const heroP = enabled ? clamp((y - hero.top) / Math.max(1, hero.height - vh)) : 0;
    hero.element.style.setProperty('--p', heroP.toFixed(4));
    hero.element.style.setProperty('--hero-top', lerp(16, 0, heroP) + '%');
    const heroSide = document.documentElement.clientWidth <= 650 ? 9 : 27;
    hero.element.style.setProperty('--hero-side', lerp(heroSide, 0, heroP) + '%');
    hero.element.style.setProperty('--hero-radius', lerp(600, 0, heroP) + 'px');
    hero.element.dataset.progress = heroP.toFixed(3);

    const readP = clamp((y + vh * .82 - geometry.titleTop) / (geometry.titleHeight + vh * .36));
    words.forEach((word, i) => {
      const p = enabled ? clamp((readP - i / words.length * .86) / .14) : 1;
      word.style.opacity = String(lerp(.16, 1, p));
      word.style.transform = 'translateY(' + lerp(12, 0, p) + 'px)';
    });
    manifesto.style.setProperty('--p', String(enabled ? readP : 0));
    const pillarP = progress(pillars);
    pillars.element.dataset.progress = pillarP.toFixed(3);
    if (enabled && pillars.pin) phase(pillars, pillarP, cards.length);

    const journeyP = enabled ? progress(journey) : 1;
    const copyP = journey.pin && enabled ? clamp((journeyP - .4) / .44) : 1;
    journey.element.style.setProperty('--p', String(journey.pin ? journeyP : enabled ? journeyP * .35 : 0));
    journey.element.style.setProperty('--lens-radius', lerp(23, 95, clamp(journeyP / .67)) + '%');
    journey.element.style.setProperty('--copy-p', String(copyP));
    journey.element.dataset.progress = journeyP.toFixed(3);
    document.querySelector('.journey-copy').dataset.ready = String(copyP >= .3);
    journeyLinks.forEach(link => { link.tabIndex = copyP >= .3 ? 0 : -1; });

    const bandP = clamp((y + vh - geometry.ribbonTop) / (vh + geometry.ribbonHeight));
    ribbons.style.setProperty('--band-x', enabled ? (bandP * geometry.ribbonTravel).toFixed(2) + 'px' : '0px');
    const purposeP = progress(purpose);
    purpose.element.style.setProperty('--p', String(enabled ? purposeP : 0));
    purpose.element.dataset.progress = purposeP.toFixed(3);
    const active = phase(purpose, purposeP, rows.length);
    const row = rowGeometry[active];
    if (row) {
      plate.style.setProperty('--plate-y', row.top + 'px');
      plate.style.setProperty('--plate-height', row.height + 'px');
    }
    const welcomeP = enabled ? clamp((y + vh * .88 - geometry.photoTop) / Math.max(1, geometry.photoHeight * .8)) : 1;
    welcome.style.setProperty('--welcome-p', welcomeP.toFixed(4));
    const docP = clamp(y / Math.max(1, geometry.pageHeight - vh));
    root.style.setProperty('--page-progress', docP.toFixed(5));
    mobileContact.classList.toggle('is-visible', y > hero.top + hero.height - 100 && geometry.welcomeTop > y + vh * .65);
  }

  function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
  function requestMeasure() { needsMeasure = true; schedule(); }
  function updateGallery() {
    const max = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
    previous.disabled = gallery.scrollLeft <= 2;
    next.disabled = gallery.scrollLeft >= max - 2;
    const index = max > 2 && gallery.scrollLeft >= max - 2 ? gallery.children.length - 1 : Math.min(gallery.children.length - 1, Math.round(gallery.scrollLeft / Math.max(1, galleryStep)));
    if (index !== lastGalleryIndex) {
      status.textContent = (index + 1) + ' de ' + gallery.children.length;
      lastGalleryIndex = index;
    }
  }
  function moveGallery(direction) {
    gallery.scrollBy({ left: direction * galleryStep, behavior: enabled ? 'smooth' : 'auto' });
  }
  const goPrevious = () => moveGallery(-1);
  const goNext = () => moveGallery(1);
  const galleryKeyboard = event => {
    if (event.target !== gallery) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); moveGallery(event.key === 'ArrowRight' ? 1 : -1);
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault(); gallery.scrollTo({left: event.key === 'Home' ? 0 : gallery.scrollWidth,behavior:enabled?'smooth':'auto'});
    }
  };
  phaseButtons.forEach((button, index) => button.addEventListener('click', () => {
    if (pillars.pin) {
      window.scrollTo({ top: pillars.top + (index + .3) / cards.length * (pillars.height - geometry.vh), behavior: enabled ? 'smooth' : 'auto' });
    } else cards[index].scrollIntoView({block:'center',behavior:'auto'});
  }));
  const toggle = () => {
    preference = enabled ? 'reduce' : 'standard';
    try { localStorage.setItem('darlan-motion', preference); } catch {}
    applyPreference();
    requestAnimationFrame(() => motionToggle.scrollIntoView({block:'center',behavior:'auto'}));
  };
  motionToggle.addEventListener('click', toggle);
  previous.addEventListener('click', goPrevious);
  next.addEventListener('click', goNext);
  gallery.addEventListener('scroll', updateGallery, {passive:true});
  gallery.addEventListener('keydown', galleryKeyboard);
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', requestMeasure);
  reduceMotion.addEventListener('change', applyPreference);
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(requestMeasure) : null;
  observer?.observe(document.body);
  rows.forEach(row => observer?.observe(row));
  document.fonts.ready.then(requestMeasure);
  document.querySelectorAll('img').forEach(image => {
    if (!image.complete) image.addEventListener('load', requestMeasure, {once:true});
  });
  applyPreference();
  window.addEventListener('pageshow', requestMeasure);
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    if (frame) cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', requestMeasure);
    window.removeEventListener('pageshow', requestMeasure);
    reduceMotion.removeEventListener('change', applyPreference);
    gallery.removeEventListener('scroll', updateGallery);
    gallery.removeEventListener('keydown', galleryKeyboard);
    previous.removeEventListener('click', goPrevious);
    next.removeEventListener('click', goNext);
    motionToggle.removeEventListener('click', toggle);
  }, {once:true});
})();
