import grilledHerbChicken from '../../assets/images/grilled-herb-chicken.webp';
import crispyChickenBurger from '../../assets/images/crispy-chicken-burger.webp';
import chickenAlfredoPasta from '../../assets/images/chicken-alfredo-pasta.webp';
import icedLemonTea from '../../assets/images/iced-lemon-tea.webp';
import iceYogurt from '../../assets/images/ice-yogurt.webp';
import makeElement from '../utils/makeElement.js';
import '../../styles/pages/menu.css';

const menu = [
  {
    name: 'Grilled Herb Chicken',
    description:
      'Grilled chicken breast with roasted vegetables and garlic mashed potatoes',
    price: 14.5,
    category: 'Main Course',
    image: grilledHerbChicken,
  },
  {
    name: 'Crispy Chicken Burger',
    description:
      'Crispy fried chicken, cheddar cheese, lettuce, and house sauce with fries',
    price: 12.9,
    category: 'Main Course',
    image: crispyChickenBurger,
  },
  {
    name: 'Creamy Chicken Alfredo Pasta',
    description:
      'Fettuccine pasta with grilled chicken in creamy parmesan sauce',
    price: 13.75,
    category: 'Main Course',
    image: chickenAlfredoPasta,
  },
  {
    name: 'Iced Lemon Tea',
    description: 'Refreshing iced lemon tea',
    price: 3.5,
    category: 'Drink',
    image: icedLemonTea,
  },
  {
    name: 'Ice Yogurt',
    description:
      'Creamy and refreshing iced yogurt with a light sweet-tangy flavor',
    price: 3.75,
    category: 'Drink',
    image: iceYogurt,
  },
];

export default function loadMenu() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  const menuList = makeElement('div', {
    class: 'menu-list',
  });

  menu.forEach((item) => {
    const menuCard = makeElement('div', {
      class: 'menu-card',
    });

    const productImage = makeElement('img', {
      class: 'product-image',
      attribute: {
        src: item.image,
        alt: item.name,
      },
    });

    const title = makeElement('h2', {
      class: 'product-title',
      text: item.name,
    });

    const description = makeElement('p', {
      class: 'product-desc',
      text: item.description,
    });

    const price = makeElement('p', {
      class: 'product-price',
      text: `$ ${item.price}`,
    });

    menuCard.append(productImage, title, description, price);
    menuList.append(menuCard);
  });
  content.append(menuList);
}
