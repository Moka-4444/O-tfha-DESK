/**
 * Currency formatting utilities
 */

export type Currency = 'EGP' | 'USD' | 'EUR';

interface CurrencyFormatOptions {
    currency?: Currency;
    locale?: string;
    showSymbol?: boolean;
    decimals?: number;
}

/**
 * Format number as currency
 */
export function formatCurrency(
    amount: number,
    options: CurrencyFormatOptions = {}
): string {
    const {
        currency = 'EGP',
        locale = 'ar-EG',
        showSymbol = true,
        decimals = 2,
    } = options;

    if (showSymbol) {
        return new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(amount);
    }

    return new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(amount);
}

/**
 * Format as Egyptian Pounds
 */
export function formatEGP(amount: number): string {
    return formatCurrency(amount, { currency: 'EGP', locale: 'ar-EG' });
}

/**
 * Format as US Dollars
 */
export function formatUSD(amount: number): string {
    return formatCurrency(amount, { currency: 'USD', locale: 'en-US' });
}

/**
 * Parse currency string to number
 */
export function parseCurrency(value: string): number {
    // Remove currency symbols and spaces
    const cleaned = value.replace(/[^\d.-]/g, '');
    return parseFloat(cleaned) || 0;
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((value / total) * 100 * 100) / 100;
}

/**
 * Calculate discount
 */
export function calculateDiscount(
    originalPrice: number,
    discountedPrice: number
): {
    amount: number;
    percentage: number;
} {
    const amount = originalPrice - discountedPrice;
    const percentage = calculatePercentage(amount, originalPrice);

    return { amount, percentage };
}

/**
 * Format large numbers (1000 -> 1K, 1000000 -> 1M)
 */
export function formatCompactNumber(num: number): string {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

/**
 * Calculate tax
 */
export function calculateTax(amount: number, taxRate: number = 14): number {
    return Math.round(amount * (taxRate / 100) * 100) / 100;
}

/**
 * Calculate total with tax
 */
export function calculateTotalWithTax(
    subtotal: number,
    taxRate: number = 14
): {
    tax: number;
    total: number;
} {
    const tax = calculateTax(subtotal, taxRate);
    const total = subtotal + tax;

    return { tax, total };
}
