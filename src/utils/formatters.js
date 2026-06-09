/**
 * Format a number as USD currency string
 * @param {number} value - The number to format
 * @returns {string} Formatted string like "$64,500.50"
 */
export function formatUSD(value) {
  if (value == null || isNaN(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Format a number as compact USD (for chart axis)
 * @param {number} value
 * @returns {string} e.g. "$64.5K"
 */
export function formatUSDCompact(value) {
  if (value == null || isNaN(value)) return '—';
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

/**
 * Format a date string or Date object to locale string
 * @param {string|Date} dateStr - ISO date string or Date
 * @returns {string} Formatted like "01 Oct 2023"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format a date string for short chart display
 * @param {string} dateStr
 * @returns {string} e.g. "01/10"
 */
export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
  });
}

/**
 * Format percentage change
 * @param {number} current
 * @param {number} predicted
 * @returns {{ value: string, isPositive: boolean }}
 */
export function formatChange(current, predicted) {
  if (current == null || predicted == null || current === 0) {
    return { value: '0.00%', isPositive: true };
  }
  const change = ((predicted - current) / current) * 100;
  return {
    value: `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`,
    isPositive: change >= 0,
  };
}

/**
 * Format R² score as percentage
 * @param {number} r2
 * @returns {string} e.g. "85.00%"
 */
export function formatR2(r2) {
  if (r2 == null || isNaN(r2)) return '—';
  return `${(r2 * 100).toFixed(2)}%`;
}
