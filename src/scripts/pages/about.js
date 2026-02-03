import makeElement from '../utils/makeElement.js';
import '../../styles/pages/about.css';

export default function loadAbout() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const container = makeElement('div', {
    class: 'about-container',
  });

  const title = makeElement('h2', {
    class: 'title',
    text: 'Our Story',
  });

  const brandStory = makeElement('p', {
    class: 'brand-story',
    text: "The Corner Table was born from a simple idea, to create a space where good food and togetherness go hand in hand. From the beginning, we wanted to be a place that feels familiar, like dining at a friend's home, but with professional restaurant quality.",
  });

  container.append(title, brandStory);
  content.append(container);
}
