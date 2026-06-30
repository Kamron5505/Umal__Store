/**
 * Format price in Uzbek Som
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(price) + ' UZS'
}
