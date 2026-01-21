# Design Document - E-commerce Next.js Website

## Overview

Dự án E-commerce Next.js Website được thiết kế theo kiến trúc hiện đại, sử dụng Next.js 14+ với App Router, TypeScript, và các best practices trong phát triển web. Hệ thống được tối ưu cho hiệu suất, SEO, và trải nghiệm người dùng.

### Technology Stack

- **Frontend Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API + Zustand
- **Database**: PostgreSQL với Prisma ORM
- **Authentication**: NextAuth.js
- **Payment**: Stripe / VNPay integration
- **Image Optimization**: Next.js Image component
- **Testing**: Jest + React Testing Library + fast-check (PBT)

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
│  (Next.js App Router, React Components, Tailwind CSS)       │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     Application Layer                        │
│     (API Routes, Server Actions, Business Logic)            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Access Layer                       │
│              (Prisma ORM, Database Queries)                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Database Layer                          │
│                    (PostgreSQL)                              │
└─────────────────────────────────────────────────────────────┘
```

### Folder Structure

```
app/
├── (auth)/
│   ├── login/
│   ├── register/
│   └── reset-password/
├── (shop)/
│   ├── products/
│   │   └── [id]/
│   ├── cart/
│   ├── checkout/
│   └── search/
├── (admin)/
│   ├── dashboard/
│   ├── products/
│   ├── orders/
│   └── users/
├── api/
│   ├── products/
│   ├── cart/
│   ├── orders/
│   ├── auth/
│   └── payment/
└── layout.tsx

components/
├── ui/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   └── ...
├── products/
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   └── ProductDetail.tsx
├── cart/
│   ├── CartItem.tsx
│   └── CartSummary.tsx
└── layout/
    ├── Header.tsx
    ├── Footer.tsx
    └── Sidebar.tsx

lib/
├── prisma.ts
├── auth.ts
├── utils.ts
└── validations.ts

prisma/
└── schema.prisma

types/
└── index.ts
```

## Components and Interfaces

### Core Components

#### 1. Product Management

**ProductCard Component**
```typescript
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}
```

**ProductGrid Component**
```typescript
interface ProductGridProps {
  products: Product[];
  loading?: boolean;
}
```

**ProductDetail Component**
```typescript
interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}
```

#### 2. Cart Management

**CartContext**
```typescript
interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}
```

**CartItem Interface**
```typescript
interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}
```

#### 3. Order Management

**Order Interface**
```typescript
interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}
```

#### 4. Authentication

**User Interface**
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
}

enum UserRole {
  USER = 'user',
  ADMIN = 'admin'
}
```

### API Endpoints

#### Product APIs
- `GET /api/products` - Get all products with pagination and filters
- `GET /api/products/[id]` - Get product by ID
- `POST /api/products` - Create new product (admin only)
- `PUT /api/products/[id]` - Update product (admin only)
- `DELETE /api/products/[id]` - Delete product (admin only)

#### Cart APIs
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/[itemId]` - Update cart item quantity
- `DELETE /api/cart/[itemId]` - Remove item from cart

#### Order APIs
- `GET /api/orders` - Get user's orders
- `GET /api/orders/[id]` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/[id]` - Update order status (admin only)

#### Auth APIs
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/reset-password` - Request password reset

## Data Models

### Prisma Schema

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  password      String
  role          UserRole  @default(USER)
  orders        Order[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Product {
  id            String    @id @default(cuid())
  name          String
  description   String
  price         Float
  image         String
  category      String
  stock         Int
  orderItems    OrderItem[]
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

model Order {
  id              String      @id @default(cuid())
  userId          String
  user            User        @relation(fields: [userId], references: [id])
  items           OrderItem[]
  total           Float
  status          OrderStatus @default(PENDING)
  shippingAddress Json
  paymentMethod   String
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt
}

model OrderItem {
  id          String   @id @default(cuid())
  orderId     String
  order       Order    @relation(fields: [orderId], references: [id])
  productId   String
  product     Product  @relation(fields: [productId], references: [id])
  quantity    Int
  price       Float
}

enum UserRole {
  USER
  ADMIN
}

enum OrderStatus {
  PENDING
  PAID
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, I've identified the following properties and eliminated redundancy:

- Properties 1.3 and 8.1 both test search functionality - combined into Property 1
- Properties 2.1, 2.2, 2.3, 2.4 all test cart operations - can be tested through comprehensive cart state properties
- Properties 7.1, 7.2, 7.3 all test responsive design - combined into Property 12

### Product Display and Navigation Properties

**Property 1: Search results match query**
*For any* search query and product database, all returned products should contain the search keywords in their name, description, or category, and results should be returned within 500ms
**Validates: Requirements 1.3, 8.1**

**Property 2: Product navigation preserves ID**
*For any* product in the system, clicking on the product should navigate to a detail page with the same product ID
**Validates: Requirements 1.2**

**Property 3: Category filter correctness**
*For any* set of selected categories and product database, all returned products should belong to at least one of the selected categories
**Validates: Requirements 1.4, 8.3**

**Property 4: Image lazy loading**
*For any* product image displayed on the page, the image element should have the loading="lazy" attribute or use Next.js Image component
**Validates: Requirements 1.5**

### Cart Management Properties

**Property 5: Cart count accuracy**
*For any* sequence of add/remove operations on the cart, the cart count should equal the sum of quantities of all items in the cart
**Validates: Requirements 2.1, 2.2**

**Property 6: Cart total calculation**
*For any* cart state, the total price should equal the sum of (price × quantity) for all items in the cart
**Validates: Requirements 2.2, 2.3**

**Property 7: Cart persistence round-trip**
*For any* cart state, saving to local storage and then loading should produce an equivalent cart state
**Validates: Requirements 2.5**

**Property 8: Cart quantity updates**
*For any* product in cart and new quantity, updating the quantity should result in the cart containing that product with the new quantity
**Validates: Requirements 2.3, 2.4**

### Order and Checkout Properties

**Property 9: Order creation with valid data**
*For any* valid checkout form data, submitting the form should create an order with matching details and a unique order ID
**Validates: Requirements 3.2, 3.6**

**Property 10: Order status updates**
*For any* order and new status, updating the order status should persist the new status and trigger appropriate notifications
**Validates: Requirements 3.3, 5.5**

**Property 11: Checkout form validation**
*For any* checkout form data, the system should reject invalid data (missing required fields, invalid email format, etc.) before order creation
**Validates: Requirements 3.5**

### Authentication and Security Properties

**Property 12: User registration uniqueness**
*For any* valid email and password, registering should create a new user account with a unique ID and hashed password
**Validates: Requirements 4.1, 4.4**

**Property 13: Authentication with valid credentials**
*For any* registered user with correct credentials, logging in should create an authenticated session
**Validates: Requirements 4.2**

**Property 14: Password hashing**
*For any* user password, the stored password in the database should be hashed and should not match the plain text password
**Validates: Requirements 4.4**

**Property 15: Admin access control**
*For any* unauthenticated or non-admin user, attempting to access admin panel should be denied
**Validates: Requirements 5.6**

### Admin Panel Properties

**Property 16: Product CRUD operations**
*For any* product data, creating, updating, or deleting a product should persist changes to the database immediately
**Validates: Requirements 5.2, 5.3**

**Property 17: Order filtering and sorting**
*For any* filter criteria applied to orders, all returned orders should match the filter criteria
**Validates: Requirements 5.4**

### SEO and Performance Properties

**Property 18: Dynamic meta tags**
*For any* product page, the page should have unique meta tags including title, description, and og:image based on product data
**Validates: Requirements 6.1**

**Property 19: Server-side rendering**
*For any* critical page (homepage, product pages), the initial HTML should contain rendered content from the server
**Validates: Requirements 6.2**

**Property 20: Image optimization**
*For any* image displayed on the site, the image should use Next.js Image component with appropriate optimization settings
**Validates: Requirements 6.4**

**Property 21: Structured data markup**
*For any* product page, the page should include valid JSON-LD structured data with product information
**Validates: Requirements 6.6**

### Responsive Design Properties

**Property 22: Responsive layout adaptation**
*For any* viewport width (mobile: 320-768px, tablet: 768-1024px, desktop: 1024px+), the layout should adapt appropriately without horizontal scrolling
**Validates: Requirements 7.1, 7.2, 7.3**

**Property 23: Responsive image optimization**
*For any* image, the image should have appropriate srcset attributes for different screen sizes
**Validates: Requirements 7.5**

### Search and Filter Properties

**Property 24: Price range filter**
*For any* price range (min, max) and product database, all returned products should have prices within the specified range (min ≤ price ≤ max)
**Validates: Requirements 8.2**

**Property 25: Multiple filter combination**
*For any* combination of filters (category, price range, search query), all returned products should satisfy ALL applied filters (AND logic)
**Validates: Requirements 8.3**

**Property 26: Filter URL persistence**
*For any* set of applied filters, the filter state should be encoded in URL parameters and restored when the URL is loaded
**Validates: Requirements 8.6**

**Property 27: Dynamic filter generation**
*For any* product database, the available filter options should be generated from the actual product attributes present in the database
**Validates: Requirements 8.4**

## Error Handling

### Error Types

1. **Validation Errors**: Invalid input data (400 Bad Request)
2. **Authentication Errors**: Unauthorized access (401 Unauthorized)
3. **Authorization Errors**: Forbidden access (403 Forbidden)
4. **Not Found Errors**: Resource not found (404 Not Found)
5. **Server Errors**: Internal server errors (500 Internal Server Error)

### Error Handling Strategy

- All API routes should use try-catch blocks
- Errors should be logged with appropriate context
- User-facing errors should be friendly and actionable
- Sensitive error details should not be exposed to clients
- Failed operations should be retryable where appropriate

### Example Error Response

```typescript
interface ErrorResponse {
  error: {
    message: string;
    code: string;
    details?: any;
  }
}
```

## Testing Strategy

### Dual Testing Approach

The testing strategy combines two complementary approaches:

1. **Unit Tests**: Verify specific examples, edge cases, and error conditions
   - Test specific user flows and scenarios
   - Test error handling and edge cases
   - Test component rendering and interactions
   - Use Jest + React Testing Library

2. **Property-Based Tests**: Verify universal properties across all inputs
   - Test correctness properties with randomized inputs
   - Run minimum 100 iterations per property test
   - Use fast-check library for property-based testing
   - Each property test references its design document property

### Property-Based Testing Configuration

- **Library**: fast-check (JavaScript/TypeScript PBT library)
- **Minimum Iterations**: 100 per property test
- **Test Tagging**: Each property test must include a comment:
  ```typescript
  // Feature: ecommerce-nextjs-website, Property 1: Search results match query
  ```

### Testing Balance

- Focus property tests on universal correctness properties
- Use unit tests for specific examples and integration points
- Avoid writing too many unit tests - property tests handle input coverage
- Property tests validate general correctness, unit tests catch concrete bugs

### Test Coverage Goals

- Unit test coverage: 80%+ for business logic
- Property test coverage: All correctness properties implemented
- Integration test coverage: Critical user flows
- E2E test coverage: Key user journeys

### Example Property Test Structure

```typescript
import fc from 'fast-check';

// Feature: ecommerce-nextjs-website, Property 6: Cart total calculation
describe('Cart total calculation property', () => {
  it('should calculate correct total for any cart state', () => {
    fc.assert(
      fc.property(
        fc.array(cartItemArbitrary()),
        (items) => {
          const cart = new Cart(items);
          const expectedTotal = items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          expect(cart.getTotal()).toBe(expectedTotal);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

## Performance Considerations

### Optimization Strategies

1. **Code Splitting**: Use dynamic imports for large components
2. **Image Optimization**: Use Next.js Image component with appropriate sizes
3. **Caching**: Implement Redis caching for frequently accessed data
4. **Database Indexing**: Add indexes on frequently queried fields
5. **API Response Optimization**: Use pagination and field selection
6. **Static Generation**: Use ISR (Incremental Static Regeneration) for product pages

### Performance Targets

- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.8s
- Cumulative Layout Shift (CLS): < 0.1
- First Input Delay (FID): < 100ms

## Security Considerations

### Security Measures

1. **Authentication**: Use NextAuth.js with secure session management
2. **Password Security**: Hash passwords with bcrypt (salt rounds: 10)
3. **CSRF Protection**: Implement CSRF tokens for state-changing operations
4. **XSS Prevention**: Sanitize user inputs and use React's built-in XSS protection
5. **SQL Injection Prevention**: Use Prisma ORM with parameterized queries
6. **Rate Limiting**: Implement rate limiting on API routes
7. **HTTPS**: Enforce HTTPS in production
8. **Environment Variables**: Store sensitive data in environment variables

### Data Privacy

- Comply with GDPR and data protection regulations
- Implement user data export and deletion features
- Encrypt sensitive data at rest and in transit
- Log access to sensitive data for audit purposes

## Deployment Strategy

### Deployment Platform

- **Recommended**: Vercel (optimized for Next.js)
- **Alternative**: AWS (EC2 + RDS), DigitalOcean, Railway

### CI/CD Pipeline

1. **Code Push**: Developer pushes code to GitHub
2. **Automated Tests**: Run unit tests and property tests
3. **Build**: Build Next.js application
4. **Deploy**: Deploy to staging environment
5. **E2E Tests**: Run end-to-end tests on staging
6. **Production Deploy**: Deploy to production after approval

### Environment Configuration

- **Development**: Local development with hot reload
- **Staging**: Pre-production environment for testing
- **Production**: Live environment with monitoring and logging

## Monitoring and Logging

### Monitoring Tools

- **Application Monitoring**: Vercel Analytics / Sentry
- **Performance Monitoring**: Lighthouse CI
- **Error Tracking**: Sentry
- **Logging**: Winston / Pino

### Key Metrics to Monitor

- API response times
- Error rates
- User engagement metrics
- Conversion rates
- Page load times
- Database query performance
