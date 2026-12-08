(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const manifesto = document.querySelector('.manifesto');
  const ribbons = document.querySelector('.ribbons');
  const mobileContact = document.querySelector('.mobile-contact');
  const contact = document.querySelector('.contact');
  let scheduled = false;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const draw = () => {
    scheduled = false;
    const vh = window.innerHeight;
    const heroProgress = clamp(-hero.getBoundingClientRect().top / hero.offsetHeight,0,1);
    const manifestoProgress = clamp((vh - manifesto.getBoundingClientRect().top) / (vh * .8),0,1);
    const ribbonProgress = clamp((vh - ribbons.getBoundingClientRect().top)/(vh+ribbons.offsetHeight),0,1);
    document.documentElement.style.setProperty('--hero-progress', reduceMotion.matches ? '0' : heroProgress.toFixed(4));
    manifesto.style.setProperty('--reading-progress',reduceMotion.matches ? '1' : manifestoProgress.toFixed(4));
    ribbons.style.setProperty('--ribbon-shift',reduceMotion.matches ? '0px' : `${(ribbonProgress-.5)*170}px`);
    mobileContact.classList.toggle('is-visible', hero.getBoundingClientRect().bottom < 100 && contact.getBoundingClientRect().top > vh * .65);
  };
  const schedule = () => { if(!scheduled) { scheduled=true; requestAnimationFrame(draw); } };
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  reduceMotion.addEventListener('change',schedule);
  draw();
  document.fonts.ready.then(schedule);
})();
