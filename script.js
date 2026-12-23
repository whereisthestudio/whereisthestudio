// 1. Component
const menuBtn = document.getElementById('menu-btn');
const navContainer = document.querySelector('.nav-btn-container');
const navLinks = document.querySelectorAll('.nav-btn');
const wrapper = document.querySelector('.content-card-wrapper');

// 2. Menu Button
function closeMenu() {
  menuBtn?.classList.remove('active');
  navContainer?.classList.remove('show');
}

menuBtn?.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  navContainer?.classList.toggle('show');
});

// 3. Page Database
const pages = {
  "/home": `
    <section class="content-card" id="home">
      <div style="
        width: 100%; height: 500px;
        position: relative;
        background: linear-gradient(90deg, #333, #777, #333);
        background-size: 200% 100%;
        animation: shimmer 5s linear infinite;
        border-radius: 8px;
      ">
        <span style="
          position: absolute;
          font-size: 1.4rem; font-weight: 600;
          color: white;
          text-shadow: 0 0 2.5px black;
          bottom: 10px; left: 10px;
        ">We made cool stuff</span>
      </div>
    </section>
  `,
  "/about": `
    <section class="content-card">
      <h2 style="
        font-size: 1.5rem; font-weight: 500;
        color: black;
        border-bottom: 1px solid #444;
        padding: 0 0 1px 0;
      ">About</h2>
      <p style="font-size: 1.1rem; font-weight: 500; color: #444; text-align: center;"><span style="font-weight: 600; color: black;">Where Is The Studio</span> is a studio that focuses on creating applications & games. Based in Lampung, Indonesia. Founded since November 2026 by <a style="font-weight: 600; color: black;" href="https://fahyurras.github.io/fahyurras" target="_blank" rel="noopener noreferrer" aria-label="FYR's Official Site">Fahreza Yurian Rastafara</a>.</p>
    </section>`,
  "/project": `
    <section class="content-card">
      <h2 style="
        font-size: 1.5rem; font-weight: 500;
        color: black;
        border-bottom: 1px solid #444;
        padding: 0 0 1px 0;
      ">Project</h2>
      <p style="font-size: 1.1rem; font-weight: 500; color: black;">There isn't any yet.</p>
    </section>
  `,
  "/blog": `
    <section class="content-card">
      <h2 style="
        font-size: 1.5rem; font-weight: 500;
        color: black;
        border-bottom: 1px solid #444;
        padding: 0 0 1px 0;
      ">Blog</h2>

      <div style="
        width: 100%; height: 100%;
        border: 1px solid #444; border-radius: 5px;
        padding: 5px;
        display: flex; flex-direction: column;
        gap: 5px;
      ">
        <h4 style="font-size: 1.2rem; font-weight: 600; color: #242424; text-align: center;">Branch</h4>

        <p style="color: #222; text-align: center;">We create a new branch to build the project using a mobile phone. The name is <a style="font-weight: 600; color: black;" href="https://tothelabs.github.io/tothelabs" target="_blank" rel="noopener noreferrer" aria-label="To The Labs Site">To The Labs</a>.</p>
      </div>
    </section>
  `,
  "/contact": `
    <section class="content-card">
      <p style="font-size: 1rem; font-weight: 500; color: #333;">© ${new Date().getFullYear()} Where Is The Studio</p>
      
      <div style="display: flex; gap: 2.5px;">
        <a class="link-site" href="https://www.youtube.com/@WhereIsTheStudios" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
        
        <a class="link-site" href="https://www.tiktok.com/@where.is.the.stud" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>
        
        <a class="link-site" href="https://www.instagram.com/whereisthestudios" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
        
        <a class="link-site" href="https://www.facebook.com/whereisthestudio" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
        
        <a class="link-site" href="https://x.com/whereisthestud" target="_blank" rel="noopener noreferrer" aria-label="X/Twitter"><i class="fab fa-x-twitter"></i></a>
        
        <a class="link-site" href="https://www.threads.net/@whereisthestudios" target="_blank" rel="noopener noreferrer" aria-label="Threads"><i class="fab fa-square-threads"></i></a>
        
        <a class="link-site" href="https://github.com/whereisthestudio" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i class="fab fa-github"></i></a>
      </div>
    </section>
  `,
};

// 4. Render
function renderRoute() {
  const currentRoute = window.location.hash.slice(1) || '/home';
  if (!wrapper) return;

  wrapper.innerHTML = pages[currentRoute] || `<section class="content-card"><h1>404</h1><p>Page not found.</p></section>`;

  navLinks.forEach((link) => { const isMatch = link.getAttribute('href') === `#${currentRoute}`; link.classList.toggle('active', isMatch); });

  closeMenu();
}

window.addEventListener('hashchange', renderRoute);
window.addEventListener('DOMContentLoaded', renderRoute);