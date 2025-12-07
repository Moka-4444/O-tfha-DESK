# 🌾 O'TFha - Agricultural E-Commerce Marketplace

<div align="center">

![O'TFha Banner](public/logo.png)

**منصة التجارة الإلكترونية الزراعية الشاملة**

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10.12-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

[Demo](https://otfha-demo.vercel.app) • [Documentation](./API_DOCUMENTATION.md) • [Report Bug](https://github.com/yourusername/otfha/issues) • [Request Feature](https://github.com/yourusername/otfha/issues)

</div>

---

## 📋 Table of Contents

- [🌟 Overview](#-overview)
- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📁 Project Structure](#-project-structure)
- [🔧 API Routes](#-api-routes)
- [🔐 Firebase Setup](#-firebase-setup)
- [🛠️ Development](#️-development)
- [🚨 Troubleshooting](#-troubleshooting)
- [🔄 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

---

## 🌟 Overview

**O'TFha** is a comprehensive agricultural e-commerce platform connecting **farmers**, **suppliers**, and **buyers** in a unified marketplace ecosystem. Built with modern web technologies, it provides seamless product browsing, order management, financial services (loan requests), and multi-role dashboards.

### 🎯 Key Highlights

- 🛒 **Full E-Commerce** - Product marketplace with cart, checkout, and order tracking
- 💰 **Loan Management** - Agricultural loan requests with automatic payment calculations
- 👥 **Multi-Role Dashboards** - Separate interfaces for Farmers, Suppliers, and Admins
- 🔔 **Real-time Notifications** - Order updates, loan approvals, system alerts
- ⭐ **Review System** - Product and supplier ratings
- 🔐 **Secure Authentication** - Firebase Auth with role-based access control

---

## ✨ Features

### 🛒 E-Commerce Marketplace

- **Product Browsing** - Advanced filtering by category, price, location, organic status
- **Shopping Cart** - Add, update, remove items with real-time totals
- **Order Management** - Track orders from placement to delivery
- **Product Reviews** - Rate and review products and suppliers
- **Search & Filters** - Powerful search with multiple filter options

### 💰 Financial Services

- **Loan Requests** - Apply for agricultural loans
- **Automatic Calculations** - Monthly payments, interest, total repayment
- **Status Tracking** - Track loan approval, disbursement, and repayment
- **Payment Schedules** - View and manage repayment timelines

### 👥 User Profiles & Dashboards

#### Farmer Dashboard
- Farm profile management
- Loan applications and tracking
- Order history
- Financial overview

#### Supplier Dashboard
- Product inventory management
- Order fulfillment
- Sales analytics
- Customer communications

#### Admin Dashboard
- User verification
- Order moderation
- Financial oversight
- Platform analytics

### 🔔 Notifications & Communication

- **Real-time Updates** - Order status, loan approvals, system notifications
- **Auto-polling** - Automatic updates every 30 seconds
- **Notification Center** - Manage and mark notifications as read

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/yarn/pnpm
- **Firebase** account with configured project
- **Git** for version control

### 1️⃣ Clone & Install

```bash
# Clone the repository
git clone https://github.com/yourusername/otfha.git
cd otfha

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### 2️⃣ Environment Setup

Create `.env.local` in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

> ⚠️ **Important**: Never commit `.env.local` to Git. It's already in `.gitignore`.

### 3️⃣ Firebase Configuration

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create new project or select existing one

2. **Enable Services**
   - **Authentication**: Enable Email/Password
   - **Firestore Database**: Create database in production mode
   - **Storage**: Enable Firebase Storage

3. **Get Configuration**
   - Go to Project Settings → General
   - Copy your web app configuration
   - Add to `.env.local`

4. **Deploy Firestore Rules**
   ```bash
   firebase deploy --only firestore:rules
   ```

### 4️⃣ Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

🎉 **Server runs at**: [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
otfha/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── api/                 # API Routes (40+ endpoints)
│   │   │   ├── products/        # Product CRUD
│   │   │   ├── cart/            # Cart operations
│   │   │   ├── orders/          # Order management
│   │   │   ├── suppliers/       # Supplier profiles
│   │   │   ├── farmers/         # Farmer profiles
│   │   │   ├── loan-requests/   # Loan management
│   │   │   ├── reviews/         # Product reviews
│   │   │   ├── notifications/   # Notifications
│   │   │   └── categories/      # Categories
│   │   │
│   │   ├── (auth)/              # Authentication pages
│   │   │   ├── login/
│   │   │   └── signup/
│   │   │
│   │   ├── dashboard/           # Protected dashboards
│   │   │   ├── farmer/          # Farmer dashboard
│   │   │   ├── supplier/        # Supplier dashboard
│   │   │   └── admin/           # Admin dashboard
│   │   │
│   │   ├── marketplace/         # Product marketplace
│   │   ├── cart/                # Shopping cart
│   │   ├── checkout/            # Checkout page
│   │   └── page.tsx             # Homepage
│   │
│   ├── features/                # Feature modules
│   │   ├── products/
│   │   │   ├── types.ts         # TypeScript types
│   │   │   ├── services/        # API services
│   │   │   └── components/      # React components
│   │   ├── orders/
│   │   │   ├── types.ts
│   │   │   └── services/
│   │   ├── carts/
│   │   ├── suppliers/
│   │   ├── farmers/
│   │   ├── loanRequests/
│   │   ├── reviews/
│   │   └── notifications/
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── useOrders.ts
│   │   ├── useCart.ts
│   │   ├── useLoanRequests.ts
│   │   └── useNotifications.ts
│   │
│   ├── lib/                     # Utilities
│   │   ├── firebase/
│   │   │   ├── app.ts           # Firebase init
│   │   │   └── firebase-helpers.ts  # CRUD utilities
│   │   └── api-helpers.ts       # API utilities
│   │
│   ├── utils/                   # Helper functions
│   │   ├── currency.ts          # Currency formatting
│   │   ├── date.ts              # Date formatting
│   │   ├── validation.ts        # Validation functions
│   │   └── constants.ts         # App constants
│   │
│   ├── components/              # React components
│   │   ├── ui/                  # UI primitives (Radix UI)
│   │   ├── layout/              # Layout components
│   │   └── providers/           # Context providers
│   │
│   └── types/                   # Global TypeScript types
│
├── public/                      # Static assets
├── .env.example                 # Environment template
├── .env.local                   # Local environment (not in Git)
├── .gitignore
├── .prettierrc                  # Code formatting
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
├── API_DOCUMENTATION.md         # Complete API docs
└── README.md                    # This file
```

---

## 🔧 API Routes

### 📦 Products

```typescript
GET    /api/products              // List products with filters
GET    /api/products/[id]         // Get single product
POST   /api/products              // Create product (supplier only)
PUT    /api/products/[id]         // Update product
DELETE /api/products/[id]         // Delete product
```

**Query Parameters:**
- `categoryId` - Filter by category
- `supplierId` - Filter by supplier
- `isOrganic` - Filter organic products
- `minPrice`, `maxPrice` - Price range
- `location` - Filter by location
- `search` - Search query
- `sort` - Sort option (newest, price-asc, price-desc, rating)
- `page`, `limit` - Pagination

### 🛒 Cart

```typescript
GET    /api/cart                  // Get user's cart
POST   /api/cart                  // Add item to cart
PUT    /api/cart/[itemId]         // Update quantity
DELETE /api/cart/[itemId]         // Remove item
DELETE /api/cart                  // Clear cart
```

### 📦 Orders

```typescript
GET    /api/orders                // List user orders
GET    /api/orders/[id]           // Get order details
POST   /api/orders                // Create order
PUT    /api/orders/[id]           // Update order status
```

### 💰 Loan Requests

```typescript
GET    /api/loan-requests         // List loan requests
GET    /api/loan-requests/[id]    // Get loan details
POST   /api/loan-requests         // Create loan request
PUT    /api/loan-requests/[id]    // Update loan status
```

### ⭐ Reviews

```typescript
GET    /api/reviews               // List reviews
POST   /api/reviews               // Create review
```

### 🔔 Notifications

```typescript
GET    /api/notifications         // Get user notifications
PUT    /api/notifications/[id]    // Mark as read
```

📖 **Full API Documentation**: See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 🔐 Firebase Setup

### Firestore Database Structure

```
users/
  {userId}/
    - email, name, role, verified, createdAt

products/
  {productId}/
    - name, price, category, supplierId, stock, images, rating

categories/
  {categoryId}/
    - name, slug, description, image

carts/
  {userId}/
    items/
      {itemId}/
        - product, quantity

orders/
  {orderId}/
    - userId, items, total, status, shippingAddress

suppliers/
  {supplierId}/
    - businessName, location, rating, verified, kycStatus

farmers/
  {farmerId}/
    - fullName, farmName, location, creditScore, verified

loanRequests/
  {loanId}/
    - userId, amount, duration, status, monthlyPayment

reviews/
  {reviewId}/
    - productId, userId, rating, comment

notifications/
  {notificationId}/
    - userId, type, title, message, read
```

### Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Helper functions
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    // Users
    match /users/{userId} {
      allow read: if true;
      allow write: if isOwner(userId);
    }
    
    // Products
    match /products/{productId} {
      allow read: if true;
      allow write: if isAuthenticated();
    }
    
    // Orders
    match /orders/{orderId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update: if isAuthenticated();
    }
    
    // Cart
    match /carts/{userId}/items/{itemId} {
      allow read, write: if isOwner(userId);
    }
  }
}
```

---

## 🛠️ Development

### Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Format code
npx prettier --write .

# Type check
npx tsc --noEmit
```

### Using Services

```typescript
// Order Service
import { OrderService } from '@/features/orders/services/order.service';

const orders = await OrderService.getOrders({ status: 'pending' });
const order = await OrderService.createOrder(orderData);
```

### Using Hooks

```typescript
// useCart Hook
import { useCart } from '@/hooks/useCart';

function CartPage() {
  const { cart, loading, addToCart, removeItem } = useCart();
  
  return (
    <div>
      {cart.items.map(item => (
        <CartItem key={item.id} item={item} onRemove={removeItem} />
      ))}
    </div>
  );
}
```

### Using Utilities

```typescript
// Currency formatting
import { formatEGP, calculateTax } from '@/utils/currency';

const price = formatEGP(1500); // "١٬٥٠٠٫٠٠ ج.م."
const tax = calculateTax(1000, 14); // 140

// Date formatting
import { formatRelativeTime } from '@/utils/date';

const time = formatRelativeTime(new Date()); // "منذ ساعة"

// Validation
import { isValidEmail, isValidEgyptianPhone } from '@/utils/validation';

const valid = isValidEmail('user@example.com'); // true
```

---

## 🚨 Troubleshooting

### Build Issues

**❌ TypeScript errors**
```bash
# Check errors
npx tsc --noEmit

# Fix auto-fixable issues
npm run lint -- --fix

# Clean rebuild
rm -rf .next
npm run build
```

**❌ Module not found**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Firebase Issues

**❌ Firebase initialization error**
```bash
# Verify .env.local exists
cat .env.local

# Check all variables are set
```

**❌ Firestore permission denied**
```bash
# Deploy rules
firebase deploy --only firestore:rules

# Check rules in Firebase Console
```

### Runtime Issues

**❌ Port 3000 already in use**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

---

## 🔄 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables from `.env.local`
   - Deploy

3. **Configure Domain**
   - Add custom domain in Vercel dashboard
   - Update Firebase authorized domains

### Manual Deployment

```bash
# Build production bundle
npm run build

# Test production build
npm start

# Deploy to your server
# Copy .next/, public/, package.json, next.config.mjs
# Run: npm install --production && npm start
```

---

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### How to Contribute

1. Fork the repository
2. Create a feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. Make your changes
4. Test thoroughly
5. Commit with clear messages
   ```bash
   git commit -m "Add: New supplier verification feature"
   ```
6. Push to your fork
   ```bash
   git push origin feature/amazing-feature
   ```
7. Open a Pull Request

### Code Style

- Follow TypeScript best practices
- Use Prettier for formatting
- Follow Next.js conventions
- Write meaningful commit messages
- Add comments for complex logic

### Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] All tests pass
- [ ] No TypeScript errors
- [ ] No console errors in browser
- [ ] Updated documentation if needed
- [ ] Added comments for complex logic

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🆘 Need Help?

### Get Support

- 📧 **Email**: support@otfha.com
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/yourusername/otfha/issues)
- 📖 **Documentation**: [API Docs](./API_DOCUMENTATION.md)

### Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

<div align="center">

**Built with ❤️ for the Egyptian Agricultural Community**

[Website](https://otfha.com) • [Documentation](./API_DOCUMENTATION.md) • [Report Bug](https://github.com/yourusername/otfha/issues) • [Request Feature](https://github.com/yourusername/otfha/issues)

⭐ **Star this repo if you find it helpful!**

</div>
