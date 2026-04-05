// src/utils/formatters.js
export const formatPrice = (price) => {
  return `${price.toLocaleString()} ₽`;
};

export const pluralize = (count, words) => {
  const cases = [2, 0, 1, 1, 1, 2];
  return words[(count % 100 > 4 && count % 100 < 20) ? 2 : cases[(count % 10 < 5) ? count % 10 : 5]];
};