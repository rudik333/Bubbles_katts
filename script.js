const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.product-card')];

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-selected', String(selected));
    });
    cards.forEach((card) => {
      card.classList.toggle('hidden', category !== 'all' && card.dataset.category !== category);
    });
  });
});

document.querySelectorAll('.card-order').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    const message = `Здравствуйте! Хочу заказать: ${product}. Подскажите, пожалуйста, по цветам и наличию.`;
    window.open(`https://t.me/katyakat_ss?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
});

const lightbox = document.querySelector('.lightbox');
const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
document.querySelector('.original-price').addEventListener('click', () => {
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
});
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});
