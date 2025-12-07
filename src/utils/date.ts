/**
 * Date formatting and manipulation utilities
 */

import { Timestamp } from 'firebase/firestore';

/**
 * Format date to readable string
 */
export function formatDate(
    date: Date | Timestamp | string | null | undefined,
    format: 'short' | 'long' | 'full' = 'short'
): string {
    if (!date) return '';

    let dateObj: Date;

    if (date instanceof Timestamp) {
        dateObj = date.toDate();
    } else if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }

    const options: Intl.DateTimeFormatOptions = {
        short: {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        },
        long: {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        },
        full: {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        },
    }[format];

    return new Intl.DateTimeFormat('ar-EG', options).format(dateObj);
}

/**
 * Format date to relative time (منذ ساعة، منذ يوم)
 */
export function formatRelativeTime(
    date: Date | Timestamp | string | null | undefined
): string {
    if (!date) return '';

    let dateObj: Date;

    if (date instanceof Timestamp) {
        dateObj = date.toDate();
    } else if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }

    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

    if (diffInSeconds < 60) {
        return 'الآن';
    }

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) {
        return `منذ ${diffInMinutes} ${diffInMinutes === 1 ? 'دقيقة' : 'دقائق'}`;
    }

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) {
        return `منذ ${diffInHours} ${diffInHours === 1 ? 'ساعة' : 'ساعات'}`;
    }

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) {
        return `منذ ${diffInDays} ${diffInDays === 1 ? 'يوم' : 'أيام'}`;
    }

    const diffInWeeks = Math.floor(diffInDays / 7);
    if (diffInWeeks < 4) {
        return `منذ ${diffInWeeks} ${diffInWeeks === 1 ? 'أسبوع' : 'أسابيع'}`;
    }

    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) {
        return `منذ ${diffInMonths} ${diffInMonths === 1 ? 'شهر' : 'أشهر'}`;
    }

    const diffInYears = Math.floor(diffInDays / 365);
    return `منذ ${diffInYears} ${diffInYears === 1 ? 'سنة' : 'سنوات'}`;
}

/**
 * Format time only
 */
export function formatTime(
    date: Date | Timestamp | string | null | undefined
): string {
    if (!date) return '';

    let dateObj: Date;

    if (date instanceof Timestamp) {
        dateObj = date.toDate();
    } else if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }

    return new Intl.DateTimeFormat('ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(dateObj);
}

/**
 * Check if date is today
 */
export function isToday(date: Date | Timestamp | string): boolean {
    let dateObj: Date;

    if (date instanceof Timestamp) {
        dateObj = date.toDate();
    } else if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }

    const today = new Date();
    return (
        dateObj.getDate() === today.getDate() &&
        dateObj.getMonth() === today.getMonth() &&
        dateObj.getFullYear() === today.getFullYear()
    );
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date | Timestamp | string): boolean {
    let dateObj: Date;

    if (date instanceof Timestamp) {
        dateObj = date.toDate();
    } else if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }

    return dateObj.getTime() < new Date().getTime();
}

/**
 * Add days to date
 */
export function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

/**
 * Add months to date
 */
export function addMonths(date: Date, months: number): Date {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
}

/**
 * Get date range string
 */
export function formatDateRange(startDate: Date, endDate: Date): string {
    return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}
