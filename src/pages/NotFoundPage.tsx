export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center p-8 rtl h-full">
      <h1 className="text-6xl font-bold text-blue-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-6">الصفحة غير موجودة</h2>
      <a href="/" className="bg-blue-600 text-white px-6 py-2 rounded-xl">
        العودة للرئيسية
      </a>
    </div>
  );
}
