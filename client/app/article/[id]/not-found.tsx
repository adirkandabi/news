import Link from "next/link";

export default function ArticleNotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
      <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">
        הכתבה לא נמצאה
      </h2>
      <p className="text-gray-500 mb-6">
        הכתבה שחיפשת אינה קיימת או שהוסרה.
      </p>
      <Link
        href="/"
        className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors"
      >
        חזרה לדף הבית
      </Link>
    </div>
  );
}
