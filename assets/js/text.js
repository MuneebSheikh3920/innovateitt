  const infoCards = document.querySelectorAll('.info-text-section-card');

  function revealInfoTextSection() {
    infoCards.forEach(card => {
      const cardTop = card.getBoundingClientRect().top;
      const windowHeight = window.innerHeight - 50;
      if (cardTop < windowHeight) {
        card.classList.add('show');
      }
    });
  }

  window.addEventListener('scroll', revealInfoTextSection);
  revealInfoTextSection();