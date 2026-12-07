const cases = document.querySelectorAll('[data-case]');
for (const button of cases) {
  button.addEventListener('click', () => {
    for (const item of cases) {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
  });
}
const progress = document.querySelector('.readprogress');
const paper = document.querySelector('.paper');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;
function paintScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
  if (paper) paper.style.translate = motion.matches ? 'none' : '0 ' + Math.min(18, scrollY * 0.06) + 'px';
  queued = false;
}
function schedulePaint() {
  if (!queued) { queued = true; requestAnimationFrame(paintScroll); }
}
addEventListener('scroll', schedulePaint, { passive: true });
addEventListener('resize', schedulePaint);
motion.addEventListener('change', schedulePaint);
paintScroll();
if (window.gsap && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motion.matches) gsap.from(entry.target.children, { y: 18, duration: .5, stagger: .075, clearProps: 'transform' });
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.tiers,.casebuttons,.draftpair,.footergrid').forEach(group => observer.observe(group));
}
