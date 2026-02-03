export default function makeElement(tag, option = {}) {
  const element = document.createElement(tag);

  if (option.text) element.textContent = option.text;
  if (option.class) element.className = option.class;

  if (option.attribute) {
    for (const key in option.attribute) {
      element.setAttribute(key, option.attribute[key]);
    }
  }

  return element;
}
