
// GSAP scroll animations + tab fade + ticker
document.addEventListener('DOMContentLoaded', () => {
  const t = document.querySelector('.ticker .inner');
  if (t) t.innerHTML += t.innerHTML;

  if (window.gsap && window.ScrollTrigger) {
    gsap.from('.header', {y:-60, opacity:0, duration:0.6, ease:'power3.out'});
    gsap.utils.toArray('.section-divider').forEach((el) => {
      gsap.from(el, {opacity:0, y:20, duration:0.6, scrollTrigger:{trigger:el, start:'top 85%'}});
    });
    gsap.utils.toArray('.category-card').forEach((el, i) => {
      gsap.from(el, {opacity:0, y:24, duration:0.5, delay:i*0.03, scrollTrigger:{trigger:el, start:'top 88%'}});
    });
    gsap.from('.interest .tab-content', {opacity:0, y:16, duration:0.5, scrollTrigger:{trigger:'.interest', start:'top 85%'}});
  }

  const pills = document.querySelectorAll('#interestTabs button[data-bs-toggle="pill"]');
  pills.forEach(btn => btn.addEventListener('shown.bs.tab', e => {
    const target = document.querySelector(e.target.dataset.bsTarget);
    if (target) { target.style.opacity = 0; requestAnimationFrame(()=>{ target.style.transition='opacity .25s ease'; target.style.opacity=1; }); }
  }));
});
