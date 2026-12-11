// Run All
"use strict";
document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu Button
  if (document.getElementById('menu-btn')) {
    document.getElementById('menu-btn').onclick = () => {
      document.getElementById('menu-btn').classList.toggle('active');
      document.querySelector('.nav-btn-container').style = document.getElementById('menu-btn').classList.contains('active') ? "max-height: 10000px;" : "max-height: 0;";
    };
  }
  
  // 2. Navigation Button (Header)
  if (document.querySelector('.studio-icon')) document.querySelector('.studio-icon').onclick = (e) => {
    e.preventDefault();
    
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.content-container').forEach(c => c.classList.remove('show'));
    
    document.querySelectorAll('.nav-btn')[0].classList.add('active');
    document.querySelectorAll('.content-container')[0].classList.add('show');
    
  };
  
  document.querySelectorAll('.nav-btn').forEach((item, index) => {
    item.onclick = (e) => {
      e.preventDefault();
      
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.content-container').forEach(c => c.classList.remove('show'));
      item.classList.add('active');
      
      if (index === 0) {
        document.querySelectorAll('.content-container')[0].classList.add('show');
      } else if (index === 1) {
        document.querySelectorAll('.content-container')[1].classList.add('show');
      }
    };
  });
  
  // 3. Copyright Sign
  if (document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();
});