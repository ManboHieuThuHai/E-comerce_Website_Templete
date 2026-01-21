# E-commerce Next.js Website

Website thương mại điện tử hiện đại được xây dựng với Next.js 14, TypeScript, Tailwind CSS, và Prisma ORM.

## 🚀 Tính năng

- ✅ Hiển thị sản phẩm với hình ảnh, giá cả
- ✅ Tìm kiếm và lọc sản phẩm
- ✅ Giỏ hàng với quản lý số lượng
- ✅ Thanh toán và xử lý đơn hàng
- ✅ Xác thực người dùng (đăng ký/đăng nhập)
- ✅ Admin panel để quản lý sản phẩm và đơn hàng
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ SEO optimization
- ✅ Image optimization với Next.js Image

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Payment**: Stripe / VNPay

## 📦 Installation

1. Clone repository:
\`\`\`bash
git clone <repository-url>
cd ecommerce-nextjs
\`\`\`

2. Cài đặt dependencies:
\`\`\`bash
npm install
\`\`\`

3. Setup environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Cập nhật các biến môi trường trong file `.env`:
- `DATABASE_URL`: Connection string cho PostgreSQL
- `NEXTAUTH_SECRET`: Secret key cho NextAuth
- `STRIPE_SECRET_KEY`: API key cho Stripe (nếu sử dụng)

4. Setup database:
\`\`\`bash
npx prisma migrate dev
npx prisma db seed
\`\`\`

5. Chạy development server:
\`\`\`bash
npm run dev
\`\`\`

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📁 Project Structure

\`\`\`
ecommerce-nextjs/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   ├── (shop)/            # Shop routes
│   ├── (admin)/           # Admin routes
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # UI components
│   ├── products/         # Product components
│   ├── cart/             # Cart components
│   └── layout/           # Layout components
├── lib/                  # Utility functions
│   ├── prisma.ts        # Prisma client
│   ├── auth.ts          # Auth utilities
│   └── utils.ts         # Helper functions
├── prisma/              # Prisma schema
│   └── schema.prisma    # Database schema
├── types/               # TypeScript types
│   └── index.ts         # Type definitions
└── public/              # Static files
\`\`\`

## 🧪 Testing

Chạy tests:
\`\`\`bash
npm test
\`\`\`

Chạy property-based tests:
\`\`\`bash
npm run test:pbt
\`\`\`

## 📝 Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm start` - Chạy production server
- `npm run lint` - Chạy ESLint
- `npm run format` - Format code với Prettier
- `npm test` - Chạy tests

## 🔒 Environment Variables

Xem file `.env.example` để biết danh sách đầy đủ các biến môi trường cần thiết.

## 📄 License

MIT

## 👥 Contributors

- Your Name

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
