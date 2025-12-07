# Backend API Documentation

## 🚀 Overview

هذا المشروع يحتوي على Backend API كامل جاهز للربط بـ Firebase. كل الـ endpoints جاهزة ومكتوبة بشكل Type-safe باستخدام TypeScript و Zod.

## 📁 Project Structure

```
src/
├── app/api/                    # API Routes
│   ├── products/              # Product endpoints
│   ├── categories/            # Category endpoints
│   ├── cart/                  # Cart endpoints
│   ├── orders/                # Order endpoints
│   ├── suppliers/             # Supplier endpoints
│   ├── farmers/               # Farmer endpoints
│   ├── loan-requests/         # Loan request endpoints
│   ├── reviews/               # Review endpoints
│   └── notifications/         # Notification endpoints
├── lib/
│   ├── firebase/
│   │   ├── app.ts            # Firebase initialization
│   │   └── firebase-helpers.ts # Firebase CRUD utilities
│   └── api-helpers.ts        # API response & auth helpers
└── features/
    ├── products/types.ts      # Product types
    ├── orders/types.ts        # Order types
    ├── farmers/types.ts       # Farmer types
    ├── loanRequests/types.ts  # Loan request types
    ├── reviews/types.ts       # Review types
    └── notifications/types.ts # Notification types
```

## 🔥 Firebase Collections

```
Firestore Structure:
├── users/{userId}
├── products/{productId}
├── categories/{categoryId}
├── carts/{userId}/items/{itemId}
├── orders/{orderId}
├── suppliers/{supplierId}
├── farmers/{farmerId}
├── loanRequests/{loanId}
├── reviews/{reviewId}
└── notifications/{notificationId}
```

## 🔑 Authentication

كل الـ APIs المحمية تستخدم Firebase Authentication. يجب إرسال الـ token في الـ header:

```
Authorization: Bearer <firebase-token>
```

## 📡 API Endpoints

### Products

- `GET /api/products` - List products with filters
  - Query params: `categoryId`, `supplierId`, `isOrganic`, `minPrice`, `maxPrice`, `location`, `brand`, `search`, `sort`, `page`, `limit`
- `GET /api/products/[id]` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Categories

- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category

### Cart

- `GET /api/cart` - Get user's cart (requires auth)
- `POST /api/cart` - Add item to cart (requires auth)
- `PUT /api/cart/[itemId]` - Update cart item quantity (requires auth)
- `DELETE /api/cart/[itemId]` - Remove item from cart (requires auth)
- `DELETE /api/cart` - Clear cart (requires auth)

### Orders

- `GET /api/orders` - List user orders (requires auth)
  - Query params: `status`
- `GET /api/orders/[id]` - Get order details (requires auth)
- `POST /api/orders` - Create order from cart (requires auth)
- `PUT /api/orders/[id]` - Update order status

### Suppliers

- `GET /api/suppliers` - List suppliers
  - Query params: `verified`, `location`, `kycStatus`
- `GET /api/suppliers/[id]` - Get supplier profile
- `POST /api/suppliers` - Create supplier profile
- `PUT /api/suppliers/[id]` - Update supplier profile

### Farmers

- `GET /api/farmers` - List farmers
  - Query params: `verified`, `location`, `kycStatus`
- `GET /api/farmers/[id]` - Get farmer profile
- `POST /api/farmers` - Create farmer profile
- `PUT /api/farmers/[id]` - Update farmer profile

### Loan Requests

- `GET /api/loan-requests` - List loan requests (requires auth)
  - Query params: `status`, `farmerId`, `all`
- `GET /api/loan-requests/[id]` - Get loan request details (requires auth)
- `POST /api/loan-requests` - Create loan request (requires auth)
- `PUT /api/loan-requests/[id]` - Update loan status

### Reviews

- `GET /api/reviews` - List reviews
  - Query params: `productId`, `supplierId`, `userId`
- `POST /api/reviews` - Create review (requires auth)

### Notifications

- `GET /api/notifications` - Get user notifications (requires auth)
- `PUT /api/notifications/[id]` - Mark notification as read (requires auth)

## 🛠️ Setup Instructions

### 1. Firebase Configuration

أنشئ ملف `.env.local` في الـ root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 2. Firebase Config File

تأكد من وجود ملف `src/config/firebaseConfig.ts`:

```typescript
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
```

### 3. Firestore Rules

أضف هذه الـ rules في Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Products
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Categories
    match /categories/{categoryId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Carts
    match /carts/{userId}/items/{itemId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Orders
    match /orders/{orderId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    
    // Suppliers
    match /suppliers/{supplierId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Farmers
    match /farmers/{farmerId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Loan Requests
    match /loanRequests/{loanId} {
      allow read: if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    
    // Reviews
    match /reviews/{reviewId} {
      allow read: if true;
      allow create: if request.auth != null;
    }
    
    // Notifications
    match /notifications/{notificationId} {
      allow read, write: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

## 🧪 Testing APIs

### Using Thunder Client / Postman

1. **Get Firebase Token**:
   ```javascript
   // في الـ frontend
   const token = await user.getIdToken();
   console.log(token);
   ```

2. **Test Endpoint**:
   ```
   GET http://localhost:3000/api/products
   Authorization: Bearer <your-token>
   ```

### Example Requests

**Create Product**:
```bash
POST /api/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Organic Tomatoes",
  "description": "Fresh organic tomatoes from local farm",
  "price": 50,
  "stock": 100,
  "images": ["https://example.com/image.jpg"],
  "categoryId": "cat123",
  "supplierId": "sup123",
  "isOrganic": true
}
```

**Create Order**:
```bash
POST /api/orders
Content-Type: application/json
Authorization: Bearer <token>

{
  "items": [...],
  "subtotal": 500,
  "total": 550,
  "shippingAddress": {
    "fullName": "Ahmed Ali",
    "phone": "01234567890",
    "address": "123 Main St",
    "city": "Cairo",
    "state": "Cairo",
    "postalCode": "12345",
    "country": "Egypt"
  }
}
```

## 📝 Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

### Error Response
```json
{
  "success": false,
  "error": "Error message",
  "details": { ... }
}
```

## 🎯 Features

✅ Type-safe APIs with TypeScript & Zod  
✅ Firebase Firestore integration  
✅ Authentication & authorization  
✅ Input validation  
✅ Error handling  
✅ Pagination support  
✅ Advanced filtering & sorting  
✅ CORS support  
✅ Subcollection support (cart items)  
✅ Automatic timestamps  
✅ Clean code architecture  

## 🔧 Helper Functions

### Firebase Helpers (`lib/firebase/firebase-helpers.ts`)

- `createDocument()` - Create new document
- `getDocument()` - Get single document
- `updateDocument()` - Update document
- `deleteDocument()` - Delete document
- `queryDocuments()` - Query with filters
- `createSubDocument()` - Create subcollection document
- `getSubDocuments()` - Get subcollection documents

### API Helpers (`lib/api-helpers.ts`)

- `successResponse()` - Format success response
- `errorResponse()` - Format error response
- `requireAuth()` - Require authentication
- `validateBody()` - Validate request body
- `getPaginationParams()` - Get pagination params
- `handleApiRoute()` - Wrapper for error handling

## 📞 Support

للأسئلة أو المشاكل، راجع الـ code أو اتصل بالـ developer.

---

**Made with ❤️ for Agricultural Marketplace**
