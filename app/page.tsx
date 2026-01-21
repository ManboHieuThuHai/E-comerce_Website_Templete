export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Chào mừng đến E-commerce Store
          </h1>
          <p className="mb-8 text-xl text-gray-600">
            Website thương mại điện tử hiện đại được xây dựng với Next.js 14
          </p>
          <div className="rounded-lg bg-white p-8 shadow-md">
            <h2 className="mb-4 text-2xl font-semibold">
              🚀 Dự án đang được xây dựng
            </h2>
            <p className="text-gray-600">
              Các tính năng đang được triển khai:
            </p>
            <ul className="mt-4 space-y-2 text-left">
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span>
                Setup dự án Next.js với TypeScript
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span>
                Cấu hình Tailwind CSS
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-green-500">✓</span>
                Setup Prisma ORM
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-yellow-500">⏳</span>
                Product Display & Navigation
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-yellow-500">⏳</span>
                Shopping Cart
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-yellow-500">⏳</span>
                Authentication
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-yellow-500">⏳</span>
                Checkout & Payment
              </li>
              <li className="flex items-center">
                <span className="mr-2 text-yellow-500">⏳</span>
                Admin Panel
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
