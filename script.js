  const checkbox = document.getElementById('open');
  let confettiInterval;

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      document.querySelector('.book').classList.add('open');
      startConfetti();
    } else {
      document.querySelector('.book').classList.remove('open');
      stopConfetti();
    }
  });

  function startConfetti() {
    confettiInterval = setInterval(() => {
      for (let i = 0; i < 5; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti-heart');
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.fontSize = `${Math.random() * 15 + 10}px`;
        confetti.style.animationDuration = `${Math.random() * 2 + 3}s`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
      }
    }, 200);
  }

  function stopConfetti() {
    clearInterval(confettiInterval);
  }
   const pages = document.querySelectorAll('.page');
  let currentPage = 0;
  let pageInterval;

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      startConfetti();
      startLoopPages();
    } else {
      stopConfetti();
      stopLoopPages();
      resetPages();
    }
  });

  function startLoopPages() {
    pages[currentPage].classList.add('show');

    pageInterval = setInterval(() => {
      pages[currentPage].classList.remove('show');
      currentPage = (currentPage + 1) % pages.length; 
      pages[currentPage].classList.add('show');
    }, 1600); 
  }

  function stopLoopPages() {
    clearInterval(pageInterval);
  }

  function resetPages() {
    pages.forEach(p => p.classList.remove('show'));
    currentPage = 0;
  }
