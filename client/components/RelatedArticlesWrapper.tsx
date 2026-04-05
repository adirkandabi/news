"use client";

import dynamic from "next/dynamic";

const RelatedArticles = dynamic(() => import("./RelatedArticles"), {
  loading: () => (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-5 text-gray-800 border-r-4 border-blue-600 pr-3">
        כתבות נוספות
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-100 rounded-lg h-32 animate-pulse" />
        ))}
      </div>
    </div>
  ),
  ssr: false,
});

export default function RelatedArticlesWrapper({
  currentArticleId,
}: {
  currentArticleId: number;
}) {
  return <RelatedArticles currentArticleId={currentArticleId} />;
}
