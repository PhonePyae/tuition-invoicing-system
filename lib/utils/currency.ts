/**
 * Format amount as Myanmar Kyat (MMK)
 * @param amount - The amount to format
 * @returns Formatted string like "300,000 Ks"
 */
export function formatMMK(amount: number): string {
  return `${amount.toLocaleString('en-US')} Ks`
}

/**
 * Format amount as Myanmar Kyat (MMK) without decimals
 * @param amount - The amount to format
 * @returns Formatted string like "300,000 Ks"
 */
export function formatMMKNoDecimals(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} Ks`
}

