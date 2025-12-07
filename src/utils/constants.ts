/**
 * Application constants
 */

import { OrderStatus, PaymentStatus } from '@/features/orders/types';
import { LoanStatus } from '@/features/loanRequests/types';
import { NotificationType } from '@/features/notifications/types';

// Order Statuses
export const ORDER_STATUSES: Record<OrderStatus, string> = {
    pending: 'قيد الانتظار',
    confirmed: 'مؤكد',
    processing: 'قيد المعالجة',
    shipped: 'تم الشحن',
    delivered: 'تم التوصيل',
    cancelled: 'ملغي',
};

// Payment Statuses
export const PAYMENT_STATUSES: Record<PaymentStatus, string> = {
    pending: 'قيد الانتظار',
    paid: 'مدفوع',
    failed: 'فشل',
    refunded: 'مسترد',
};

// Loan Statuses
export const LOAN_STATUSES: Record<LoanStatus, string> = {
    pending: 'قيد الانتظار',
    under_review: 'قيد المراجعة',
    approved: 'موافق عليه',
    rejected: 'مرفوض',
    disbursed: 'تم الصرف',
    repaying: 'قيد السداد',
    completed: 'مكتمل',
    defaulted: 'متعثر',
};

// Notification Types
export const NOTIFICATION_TYPES: Record<NotificationType, string> = {
    order: 'طلب',
    loan: 'قرض',
    product: 'منتج',
    review: 'تقييم',
    system: 'نظام',
    payment: 'دفع',
};

// KYC Statuses
export const KYC_STATUSES = {
    pending: 'قيد الانتظار',
    approved: 'موافق عليه',
    rejected: 'مرفوض',
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
    cash: 'نقدي',
    credit_card: 'بطاقة ائتمان',
    debit_card: 'بطاقة خصم',
    bank_transfer: 'تحويل بنكي',
    mobile_wallet: 'محفظة إلكترونية',
} as const;

// User Roles
export const USER_ROLES = {
    farmer: 'مزارع',
    supplier: 'مورد',
    admin: 'مدير',
    user: 'مستخدم',
} as const;

// Product Sort Options
export const PRODUCT_SORT_OPTIONS = {
    newest: 'الأحدث',
    oldest: 'الأقدم',
    'price-asc': 'السعر: من الأقل للأعلى',
    'price-desc': 'السعر: من الأعلى للأقل',
    rating: 'التقييم',
    popular: 'الأكثر شعبية',
} as const;

// App Configuration
export const APP_CONFIG = {
    name: 'O\'TFha',
    description: 'منصة التجارة الإلكترونية الزراعية',
    defaultCurrency: 'EGP',
    defaultLocale: 'ar-EG',
    taxRate: 14, // 14% VAT in Egypt
    minOrderAmount: 50,
    maxOrderAmount: 100000,
    defaultPageSize: 10,
    maxFileSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
} as const;

// API Configuration
export const API_CONFIG = {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || '/api',
    timeout: 30000, // 30 seconds
} as const;

// Pagination
export const PAGINATION = {
    defaultPage: 1,
    defaultLimit: 10,
    maxLimit: 100,
} as const;

// Date Formats
export const DATE_FORMATS = {
    short: 'short',
    long: 'long',
    full: 'full',
} as const;

// Rating Stars
export const RATING_STARS = [1, 2, 3, 4, 5] as const;

// Egyptian Governorates
export const EGYPTIAN_GOVERNORATES = [
    'القاهرة',
    'الجيزة',
    'الإسكندرية',
    'الدقهلية',
    'الشرقية',
    'المنوفية',
    'القليوبية',
    'البحيرة',
    'الغربية',
    'بورسعيد',
    'دمياط',
    'الإسماعيلية',
    'السويس',
    'كفر الشيخ',
    'الفيوم',
    'بني سويف',
    'المنيا',
    'أسيوط',
    'سوهاج',
    'قنا',
    'أسوان',
    'الأقصر',
    'البحر الأحمر',
    'الوادي الجديد',
    'مطروح',
    'شمال سيناء',
    'جنوب سيناء',
] as const;

// Loan Interest Rates
export const LOAN_CONFIG = {
    minAmount: 1000,
    maxAmount: 1000000,
    minDuration: 6, // months
    maxDuration: 60, // months
    defaultInterestRate: 5, // 5% annual
    minInterestRate: 3,
    maxInterestRate: 15,
} as const;

// Cart Configuration
export const CART_CONFIG = {
    maxItems: 50,
    maxQuantityPerItem: 999,
} as const;

// Review Configuration
export const REVIEW_CONFIG = {
    minCommentLength: 10,
    maxCommentLength: 500,
    maxImages: 5,
} as const;
