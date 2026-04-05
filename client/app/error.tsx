"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">
        אירעה שגיאה
      </h2>
      <p className="text-gray-500 mb-6">
        {error.message || "משהו השתבש. נסה שוב."}
      </p>
      <button
        onClick={() => unstable_retry()}
        className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-colors"
      >
        נסה שוב
      </button>
    </div>
  );
}
