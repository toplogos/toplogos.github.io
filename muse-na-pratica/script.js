
(() => {
  const checkout = 'https://pay.kiwify.com.br/H8CmNU1';
  const current = new URLSearchParams(window.location.search);
  const allowed = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'];
  const params = new URLSearchParams();
  allowed.forEach((key) => { if (current.has(key)) params.set(key, current.get(key)); });
  document.querySelectorAll('a.checkout').forEach((link) => {
    const url = new URL(checkout);
    params.forEach((value, key) => url.searchParams.set(key, value));
    link.href = url.toString();
    link.addEventListener('click', () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event:'checkout_click', product:'Muse na Prática para Instagram', value:27, currency:'BRL'});
    });
  });
  const sticky = document.querySelector('.sticky-cta');
  const hero = document.querySelector('.hero');
  if (sticky && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => sticky.classList.toggle('show', !entry.isIntersecting), {threshold:.08}).observe(hero);
  } else if (sticky) sticky.classList.add('show');
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    reveals.forEach((el) => observer.observe(el));
  } else reveals.forEach((el) => el.classList.add('visible'));
  document.getElementById('year').textContent = new Date().getFullYear();
})();
