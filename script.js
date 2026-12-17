(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const navLinks = nav.querySelectorAll('a');
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  function closeMenu() {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  // Keep the FAQ accordion intuitive: opening one answer closes the others.
  const questions = document.querySelectorAll('.faq-list details');
  questions.forEach(question => {
    question.addEventListener('toggle', () => {
      if (!question.open) return;
      questions.forEach(other => {
        if (other !== question) other.open = false;
      });
    });
  });

  // The member actions are intentionally placeholders until a secure platform exists.
  document.querySelectorAll('a[href="#member-login"], a[href="#register"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const toast = document.querySelector('.toast');
      toast.textContent = 'The secure member portal is planned for a later phase. This link is not active yet.';
      toast.classList.add('show');
      window.clearTimeout(window.__glonnyToastTimer);
      window.__glonnyToastTimer = window.setTimeout(() => toast.classList.remove('show'), 3600);
      closeMenu();
    });
  });
})();