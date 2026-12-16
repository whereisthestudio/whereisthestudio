const menuBtn = document.getElementById('menu-btn');
const navContainer = document.querySelector('.nav-btn-container');
const navLinks = document.querySelectorAll('.nav-btn');
const wrapper = document.querySelector('.content-card-wrapper');

function closeMenu() {
  menuBtn?.classList.remove('active');
  navContainer?.classList.remove('show');
}

menuBtn?.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  navContainer?.classList.toggle('show');
});

const pages = {
  "/home": `
    <section class="content-card" id="home">
      <div style="
        width: 100%; height: 100px;
        background: linear-gradient(90deg, #333, #777, #333);
        background-size: 200% 100%;
        animation: shimmer 1s linear infinite;
        border-radius: 8px;
      "></div>
    </section>
  `,
  "/about": `<section class="content-card"><h2>About</h2></section>`,
  "/project": `<section class="content-card"><h2>Project</h2></section>`,
  "/blog": `<section class="content-card"><h2>Blog</h2></section>`,
  "/contact": `<section class="content-card"><h2>Contact</h2></section>`,
};

function renderRoute() {
  const currentRoute = window.location.hash.slice(1) || '/home';
  if (!wrapper) return;

  wrapper.innerHTML = pages[currentRoute] || `
    <section class="content-card">
      <h1>404</h1>
      <p>Page not found.</p>
    </section>
  `;

  navLinks.forEach((link) => {
    const isMatch = link.getAttribute('href') === `#${currentRoute}`;
    link.classList.toggle('active', isMatch);
  });

  closeMenu();
}

window.addEventListener('hashchange', renderRoute);
window.addEventListener('DOMContentLoaded', renderRoute);
