/* Skrypty klasyczne i ścieżki względne: pokaz działa również przez file://. */
(() => {
  'use strict';
  const error = document.getElementById('app-error');
  if (!window.Reveal) {
    error.hidden = false;
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const classicFormat = window.matchMedia('(max-aspect-ratio: 3/2)');
  const slides = Array.from(document.querySelectorAll('.slides > section'));
  const syncFormat = () => {
    document.documentElement.classList.toggle('format-classic', classicFormat.matches);
    return classicFormat.matches ? 1080 : 810;
  };

  // Jedynym źródłem stanu są fragmenty reveal.js. Ten sam odczyt obsługuje
  // przejście w przód, cofanie i powrót na wcześniejszy slajd.
  const syncScenes = event => {
    for (const slide of slides) {
      const shown = Array.from(slide.querySelectorAll('.fragment.visible'));
      const step = shown.reduce((last, fragment) => Math.max(last, Number(fragment.dataset.fragmentIndex) + 1), 0);
      const previousStep = Number(slide.dataset.step || 0);
      slide.dataset.step = String(step);
      if (slide.dataset.motionScene === 'true') {
        const active = slide.classList.contains('present');
        const entering = active && slide.dataset.active !== 'true';
        slide.dataset.active = String(active);
        // Sekwencję odtwarzamy wyłącznie po nowym kroku do przodu.
        // Cofanie i ponowne wejście pokazują ustalony stan. Wyjście usuwa
        // wyzwalacz animacji; nie powstają timery do późniejszego czyszczenia.
        slide.dataset.motionStep = active && !entering && event?.type === 'fragmentshown' && step !== previousStep ? String(step) : '';
      }
    }
  };

  const counterElement = document.getElementById('knight-counter');
  const clock = window.KnightClock ? new window.KnightClock() : null;
  let counterTimer = null;
  const drawCounter = () => {
    if (!clock || !counterElement) return;
    const value = clock.snapshot();
    counterElement.querySelector('.counter-amount').textContent = '−' + value.loss.toLocaleString('pl-PL') + ' USD';
    counterElement.querySelector('.counter-time').textContent = String(Math.floor(value.seconds / 60)).padStart(2, '0') + ':' + String(value.seconds % 60).padStart(2, '0');
    if (!value.running && counterTimer !== null) { clearInterval(counterTimer); counterTimer = null; }
  };
  const updateCounter = event => {
    if (!clock || !counterElement) return;
    const slide = slides.find(item => item.classList.contains('present'));
    const intro = slide?.dataset.knight === 'intro';
    const final = slide?.dataset.knight === 'final';
    const step = Number(slide?.dataset.step || 0);
    const eligible = !!slide?.dataset.knight && (!intro || step >= 2) && (!final || step < 3);
    clock.scope(eligible);
    counterElement.hidden = !eligible;
    counterElement.classList.toggle('is-compact', eligible && !intro && !final);
    counterElement.classList.toggle('has-balance', eligible && final && step === 2);
    if (eligible && final && event?.type === 'fragmentshown' && slide.dataset.motionStep === '1') clock.pause();
    if (eligible && intro && event?.type === 'fragmentshown' && slide.dataset.motionStep === '2') clock.activateOnce();
    drawCounter();
    if (clock.snapshot().running && counterTimer === null) counterTimer = setInterval(drawCounter, 1000);
  };
  document.addEventListener?.('keydown', event => {
    if (!clock || event.repeat || !event.shiftKey || !event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.code !== 'KeyK' && event.code !== 'KeyX') return;
    event.preventDefault();
    if (!clock.active) return;
    if (event.code === 'KeyK') clock.toggle(); else clock.reset();
    updateCounter();
  });
  document.addEventListener?.('visibilitychange', () => {
    if (document.hidden && clock) { clock.pause(); updateCounter(); }
  });

  const deck = new Reveal(document.getElementById('presentation'), {
    width: 1440,
    height: syncFormat(),
    margin: 0,
    minScale: 0.1,
    maxScale: 3,
    center: false,
    hash: true,
    history: false,
    controls: false,
    progress: false,
    slideNumber: false,
    overview: false,
    help: false,
    jumpToSlide: false,
    touch: false,
    autoSlide: 0,
    loop: false,
    hideInactiveCursor: true,
    hideCursorTime: 1000,
    transition: reducedMotion.matches ? 'none' : 'fade',
    transitionSpeed: 'fast',
    backgroundTransition: 'none',
    autoAnimate: false,
    scrollActivationWidth: null,
    pdfSeparateFragments: false,
    pdfMaxPagesPerSlide: 1,
    showNotes: false,
    keyboard: { 79: null, 82: null, 83: null },
  });

  for (const name of ['ready', 'slidechanged', 'fragmentshown', 'fragmenthidden']) {
    deck.on(name, event => { syncScenes(event); updateCounter(event); });
  }
  classicFormat.addEventListener('change', () => deck.configure({ height: syncFormat() }));
  const stopSequences = () => {
    for (const slide of slides) {
      if (slide.dataset.motionScene === 'true') slide.dataset.motionStep = '';
    }
  };
  reducedMotion.addEventListener('change', event => {
    stopSequences();
    deck.configure({ transition: event.matches ? 'none' : 'fade' });
  });
  // Zwykły wydruk omija dokumentowy arkusz druku biblioteki i zachowuje sceny.
  window.addEventListener('beforeprint', () => {
    stopSequences();
    if (clock) { clock.pause(); updateCounter(); }
    if (!document.documentElement.classList.contains('print-pdf')) {
      document.documentElement.classList.add('print-pdf', 'print-direct');
    }
  });
  window.addEventListener('afterprint', () => {
    if (document.documentElement.classList.contains('print-direct')) {
      document.documentElement.classList.remove('print-pdf', 'print-direct');
      deck.layout();
    }
  });
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady.then(() => deck.initialize()).then(syncScenes).catch(() => { error.hidden = false; });
})();
