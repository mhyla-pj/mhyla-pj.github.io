const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function transitions() {
  return {
    transition: motion.matches ? 'none' : 'fade',
    autoAnimate: !motion.matches,
    autoAnimateDuration: 0.4,
    autoAnimateEasing: 'ease-in-out'
  };
}

// Set the relevant passage before Reveal Notes reads the slide.
function showCue() {
  const slide = Reveal.getCurrentSlide();
  if (!slide) return;
  const step = slide.querySelector('.current-fragment');
  const index = step ? Number(step.dataset.fragmentIndex) + 1 : 0;
  slide.querySelectorAll('aside.notes [data-cue]').forEach(cue => {
    cue.hidden = Number(cue.dataset.cue) !== index;
  });
}
for (const event of ['ready', 'slidechanged', 'fragmentshown', 'fragmenthidden']) {
  document.querySelector('.reveal').addEventListener(event, showCue, true);
}

Reveal.initialize({
  width: 1600,
  height: 900,
  margin: 0,
  minScale: 0.1,
  maxScale: 4,
  center: false,
  controls: false,
  progress: false,
  hash: true,
  fragmentInURL: true,
  autoSlide: 0,
  overview: false,
  plugins: [RevealNotes],
  ...transitions()
});

motion.addEventListener('change', () => Reveal.configure(transitions()));
