import loadAbout from './scripts/pages/about.js';
import loadHome from './scripts/pages/home.js';
import loadMenu from './scripts/pages/menu.js';
import './styles/base/global.css';

loadHome();

const navbar = document.querySelector('.navbar');

navbar.addEventListener('click', (e) => {
  if (!e.target.matches('.nav-btn[data-target]')) return;

  const targetBtn = e.target.dataset.target;

  if (targetBtn === 'home') {
    loadHome();
  } else if (targetBtn === 'menu') {
    loadMenu();
  } else if (targetBtn === 'about') {
    loadAbout();
  }
});
