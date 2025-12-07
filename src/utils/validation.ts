/**
 * Validation utilities
 */

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate Egyptian phone number
 */
export function isValidEgyptianPhone(phone: string): boolean {
    // Egyptian phone: 01XXXXXXXXX (11 digits starting with 01)
    const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Validate international phone number
 */
export function isValidPhone(phone: string): boolean {
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): {
    isValid: boolean;
    errors: string[];
} {
    const errors: string[] = [];

    if (password.length < 8) {
        errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
    }

    if (!/[A-Z]/.test(password)) {
        errors.push('كلمة المرور يجب أن تحتوي على حرف كبير واحد على الأقل');
    }

    if (!/[a-z]/.test(password)) {
        errors.push('كلمة المرور يجب أن تحتوي على حرف صغير واحد على الأقل');
    }

    if (!/[0-9]/.test(password)) {
        errors.push('كلمة المرور يجب أن تحتوي على رقم واحد على الأقل');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
}

/**
 * Validate URL
 */
export function isValidUrl(url: string): boolean {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Validate positive number
 */
export function isPositiveNumber(value: number): boolean {
    return typeof value === 'number' && value > 0 && !isNaN(value);
}

/**
 * Validate Egyptian national ID
 */
export function isValidNationalId(id: string): boolean {
    // Egyptian national ID: 14 digits
    const idRegex = /^[0-9]{14}$/;
    return idRegex.test(id);
}

/**
 * Validate credit card number (Luhn algorithm)
 */
export function isValidCreditCard(cardNumber: string): boolean {
    const cleaned = cardNumber.replace(/\s/g, '');

    if (!/^\d{13,19}$/.test(cleaned)) {
        return false;
    }

    let sum = 0;
    let isEven = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
        let digit = parseInt(cleaned[i]);

        if (isEven) {
            digit *= 2;
            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        isEven = !isEven;
    }

    return sum % 10 === 0;
}

/**
 * Validate postal code
 */
export function isValidPostalCode(code: string): boolean {
    // Egyptian postal code: 5 digits
    const postalRegex = /^[0-9]{5}$/;
    return postalRegex.test(code);
}

/**
 * Sanitize string (remove special characters)
 */
export function sanitizeString(str: string): string {
    return str.replace(/[^a-zA-Z0-9\u0600-\u06FF\s]/g, '');
}

/**
 * Validate file size
 */
export function isValidFileSize(
    file: File,
    maxSizeMB: number = 5
): boolean {
    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    return file.size <= maxSizeBytes;
}

/**
 * Validate file type
 */
export function isValidFileType(
    file: File,
    allowedTypes: string[]
): boolean {
    return allowedTypes.includes(file.type);
}

/**
 * Validate image file
 */
export function isValidImage(file: File): boolean {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    return isValidFileType(file, allowedTypes) && isValidFileSize(file, 5);
}

/**
 * Validate required field
 */
export function isRequired(value: any): boolean {
    if (typeof value === 'string') {
        return value.trim().length > 0;
    }
    return value !== null && value !== undefined;
}

/**
 * Validate min length
 */
export function hasMinLength(value: string, minLength: number): boolean {
    return value.length >= minLength;
}

/**
 * Validate max length
 */
export function hasMaxLength(value: string, maxLength: number): boolean {
    return value.length <= maxLength;
}
