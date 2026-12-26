
const highlightActiveNav = () => {
  const currentPage = window.location.pathname.split('/').pop() || 'midterm.html';
  const navLinks = document.querySelectorAll('.buttons a');

  navLinks.forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.querySelector('button').classList.add('active-nav');
    }
  });
};

const stampFooterYear = () => {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  const year = new Date().getFullYear();
  footer.innerHTML = `&copy; ${year} KIU Music Room — built by students, for students 🎶`;
};

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  stampFooterYear();
});
