(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = reduceMotion ? 'auto' : 'smooth';
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const $ = (selector, root = document) => root.querySelector(selector);

  const header = $('.header');
  const backTop = $('#back-top');
  const progress = $('#scroll-progress-bar');
  let scrollScheduled = false;
  function onScroll() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.width = `${Math.min(100, Math.max(0, y / maxScroll * 100))}%`;
      header?.classList.toggle('scrolled', y > 15);
      backTop?.classList.toggle('visible', y > 600);
      scrollScheduled = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll, {passive:true});
  onScroll();
  backTop?.addEventListener('click', () => window.scrollTo({top:0,behavior:motion}));
  if ($('#year')) $('#year').textContent = String(new Date().getFullYear());

  const menuToggle = $('#menu-toggle');
  const nav = $('#main-nav');
  function setMenu(open) {
    nav?.classList.toggle('is-open', open);
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menuToggle?.addEventListener('click', () => setMenu(!nav?.classList.contains('is-open')));
  $$('#main-nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {if (e.key === 'Escape') setMenu(false)});
  document.addEventListener('click', e => {
    if (nav?.classList.contains('is-open') && !nav.contains(e.target) && !menuToggle?.contains(e.target)) setMenu(false);
  });

  const revealed = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {threshold:0.11, rootMargin:'0px 0px -30px 0px'});
    revealed.forEach(el => observer.observe(el));
  } else revealed.forEach(el => el.classList.add('is-visible'));

  const labels = ['SMART AUTOFILL','REUSABLE PROFILE','JOB DISCOVERY','APPLICATION TRACKER','ANSWER LIBRARY'];
  const stages = $$('.feature-step[data-feature]');
  const shots = $$('.feature-shot[data-shot]');
  const stageDots = $$('.stage-dot[data-go]');
  let activeFeature = 0;
  function showFeature(index) {
    if (index < 0 || index >= stages.length || index === activeFeature) return;
    activeFeature = index;
    stages.forEach((e,i) => e.classList.toggle('is-active', i === index));
    shots.forEach((e,i) => {
      e.classList.toggle('is-active', i === index);
      e.setAttribute('aria-hidden', String(i !== index));
    });
    stageDots.forEach((e,i) => {
      e.classList.toggle('is-active', i === index);
      e.setAttribute('aria-pressed', String(i === index));
    });
    if ($('#feature-preview-label')) $('#feature-preview-label').textContent = labels[index];
    if ($('#feature-preview-count')) $('#feature-preview-count').textContent = `${String(index + 1).padStart(2,'0')} / 05`;
  }
  shots.forEach((shot,i) => shot.setAttribute('aria-hidden', String(i !== 0)));
  stageDots.forEach(dot => dot.addEventListener('click', () => {
    const index = Number(dot.dataset.go);
    showFeature(index);
    stages[index]?.scrollIntoView({block:'center',behavior:motion});
  }));
  if ('IntersectionObserver' in window && stages.length) {
    const featureObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length) showFeature(Number(visible[0].target.dataset.feature));
    }, {rootMargin:'-33% 0px -33% 0px',threshold:[0,.1,.25,.5,.75,1]});
    stages.forEach(e => featureObserver.observe(e));
  }

  const gallery = $('#demo');
  const track = $('#carousel-track');
  const windowEl = $('#carousel-window');
  const bars = $$('.carousel-bar');
  const capTitle = $('#demo-caption-title');
  const capSub = $('#demo-caption-sub');
  const counter = $('#demo-counter');
  const galleryContent = [
    ['Job application autofill','Fill supported fields with your saved details.'],
    ['Your reusable professional profile','Keep the essentials ready for your next application.'],
    ['Smarter job discovery','Explore opportunities and review indicative fit insights.'],
    ['Application tracking','Follow every application through the journey.'],
    ['Answers and documents','Organize common answers and important files.']
  ];
  let slide = 0;
  let paused = false;
  let galleryVisible = false;
  let userEngaged = false;
  let interval = null;
  function goToSlide(index, manual = false) {
    const count = galleryContent.length;
    slide = (index + count) % count;
    if (track) track.style.transform = `translate3d(-${slide * 100}%,0,0)`;
    if (capTitle) capTitle.textContent = galleryContent[slide][0];
    if (capSub) capSub.textContent = galleryContent[slide][1];
    if (counter) counter.textContent = `${String(slide+1).padStart(2,'0')} / ${String(count).padStart(2,'0')}`;
    bars.forEach((bar,i) => {
      bar.classList.toggle('is-active',i === slide);
      bar.setAttribute('aria-pressed',String(i === slide));
    });
    $$('.carousel-slide').forEach((s,i) => s.setAttribute('aria-hidden',String(i !== slide)));
    if (manual) { userEngaged = true; stopAutoplay(); }
  }
  function stopAutoplay() {if (interval !== null) {clearInterval(interval);interval = null;}}
  function startAutoplay() {
    if (reduceMotion || !galleryVisible || paused || userEngaged || interval !== null) return;
    interval = window.setInterval(() => { if (!document.hidden) goToSlide(slide+1); }, 6000);
  }
  $('#demo-prev')?.addEventListener('click', () => goToSlide(slide-1,true));
  $('#demo-next')?.addEventListener('click', () => goToSlide(slide+1,true));
  bars.forEach(bar => bar.addEventListener('click', () => goToSlide(Number(bar.dataset.slide),true)));
  windowEl?.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') {e.preventDefault();goToSlide(slide+1,true);}
    if (e.key === 'ArrowLeft') {e.preventDefault();goToSlide(slide-1,true);}
  });
  let startX = null;
  windowEl?.addEventListener('pointerdown', e => {if (e.isPrimary) startX=e.clientX;});
  windowEl?.addEventListener('pointerup', e => {
    if (startX === null) return;
    const diff=e.clientX-startX;
    startX=null;
    if (Math.abs(diff)>38) goToSlide(slide+(diff<0?1:-1),true);
  });
  windowEl?.addEventListener('pointercancel', () => {startX=null;});
  gallery?.addEventListener('mouseenter', () => {paused=true;stopAutoplay();});
  gallery?.addEventListener('mouseleave', () => {paused=false;startAutoplay();});
  gallery?.addEventListener('focusin', () => {paused=true;stopAutoplay();});
  gallery?.addEventListener('focusout', () => {paused=false;startAutoplay();});
  document.addEventListener('visibilitychange', () => document.hidden ? stopAutoplay() : startAutoplay());
  if ('IntersectionObserver' in window && gallery) {
    const galleryObserver=new IntersectionObserver(entries=>{
      galleryVisible=entries[0]?.isIntersecting ?? false;
      galleryVisible ? startAutoplay() : stopAutoplay();
    },{threshold:.2});
    galleryObserver.observe(gallery);
  }
  goToSlide(0);
})();
