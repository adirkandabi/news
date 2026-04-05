"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ArticleError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("[ArticleError]", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">
        שגיאה בטעינת הכתבה
      </h2>
      <p className="text-gray-500 mb-6">
        {error.message || "לא ניתן לטעון את הכתבה כרגע."}
      </p>
      <div className="flex gap-3">
        <button
          onClick={() => unstable_retry()}
          className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors"
        >
          נסה שוב
        </button>
        <Link
          href="/"
          className="border border-gray-300 text-gray-700 px-5 py-2 rounded-full hover:border-gray-400 transition-colors"
        >
          דף הבית
        </Link>
      </div>
    </div>
  );
}
