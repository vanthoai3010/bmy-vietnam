/**
 * Format a number as currency
 * @param value The value to format
 * @param locale The locale to use for formatting
 * @param currency The currency code
 * @returns Formatted currency string
 */
export const formatCurrency = (
  value: number,
  locale: string = 'vi-VN',
  currency: string = 'VND'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Format a date
 * @param date The date to format
 * @param locale The locale to use for formatting
 * @returns Formatted date string
 */
export const formatDate = (
  date: Date | string,
  locale: string = 'vi-VN'
): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format a number with thousand separators
 * @param value The value to format
 * @param locale The locale to use for formatting
 * @returns Formatted number string
 */
export const formatNumber = (
  value: number,
  locale: string = 'vi-VN'
): string => {
  return new Intl.NumberFormat(locale).format(value);
};

/**
 * Format a number as Vietnamese currency (VND)
 * @param amount - The amount to format
 * @returns Formatted string with VND currency
 */
export const formatCurrencyVietnamese = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

/**
 * Safely copy text to clipboard with fallback for browsers without clipboard API
 * @param text Text to copy
 * @returns Promise resolving to boolean indicating success
 */
export const safeClipboardCopy = async (text: string): Promise<boolean> => {
  try {
    // Try to use the clipboard API if available
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    
    // Fallback for browsers that don't support clipboard API
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    const success = document.execCommand('copy');
    textArea.remove();
    return success;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return false;
  }
};