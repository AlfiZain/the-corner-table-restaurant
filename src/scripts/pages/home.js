import theCornerTableHero from '../../assets/images/the-corner-table-hero.webp';
import makeElement from '../utils/makeElement.js';
import '../../styles/pages/home.css';

export default function loadHome() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const container = makeElement('div', {
    class: 'home-container',
  });

  const heroImage = makeElement('img', {
    class: 'hero-image',
    attribute: {
      src: theCornerTableHero,
      alt: 'Warm and welcoming dining atmosphere at The Corner Table',
    },
  });

  const title = makeElement('h1', {
    class: 'title',
    text: 'The Corner Table',
  });

  const headline = makeElement('p', {
    class: 'headline',
    text: 'Good Food. Warm Atmosphere. Great Moments.',
  });

  const description = makeElement('p', {
    class: 'description',
    text: 'The Corner Table is designed as a welcoming gathering place for everyone — families, friends, and colleagues alike. We serve classic favorite dishes with a modern touch, using quality ingredients and preparing every plate with attention to detail.',
  });

  container.append(heroImage, title, headline, description);
  content.append(container);
}
