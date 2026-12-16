const tabButtons = document.querySelectorAll('.tab-btn');
const moduleCards = document.querySelectorAll('.module-card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.module;

    tabButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    moduleCards.forEach((card) => {
      const match = target === 'all' || card.dataset.category === target;
      card.classList.toggle('hidden', !match);
    });
  });
});
