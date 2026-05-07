export const getElement = (selector, parent = document) => parent.querySelector(selector);

export const getElements = (selector, parent = document) => [...parent.querySelectorAll(selector)];

export const createElement = (tagName, className, content) => {
  const element = document.createElement(tagName);

  if (className) {
    element.className = className;
  }

  if (content) {
    element.textContent = content;
  }

  return element;
};
