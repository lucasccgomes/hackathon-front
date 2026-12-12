// Illustrative prices and rates, not market data.
export function calculateValue(quantity, bondPrice, currencyRate) {
  if (quantity === '') return '';
  const values = [quantity, bondPrice, currencyRate].map(Number);
  if (!values.every(Number.isFinite) || values[0] < 0 || values[1] <= 0 || values[2] <= 0) return '';
  return values[0] * values[1] * values[2];
}

export function calculateQuantity(value, bondPrice, currencyRate) {
  if (value === '') return '';
  const values = [value, bondPrice, currencyRate].map(Number);
  if (!values.every(Number.isFinite) || values[0] < 0 || values[1] <= 0 || values[2] <= 0) return '';
  return values[0] / (values[1] * values[2]);
}
