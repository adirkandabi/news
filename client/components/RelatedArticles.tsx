"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRelatedArticles } from "@/hooks/useRelatedArticles";

interface RelatedArticlesProps {
  currentArticleId: number;
}

export default function RelatedArticles({ currentArticleId }: RelatedArticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { articles, loading } = useRelatedArticles(currentArticleId, containerRef);

  return (
    <div ref={containerRef} className="mt-10">
      <h2 className="text-2xl font-bold mb-5 text-gray-800 border-r-4 border-blue-600 pr-3">
        כתבות נוספות
      </h2>

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-100 rounded-lg h-28 animate-pulse" />
          ))}
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/article/${article.id}`}
              className="flex gap-3 bg-white rounded-lg border border-gray-200 p-3 hover:shadow-sm transition-shadow group"
            >
              <div className="relative w-24 h-20 flex-shrink-0 rounded overflow-hidden">
                <Image
                  src={article.imageURL}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 mb-1">{article.date}</p>
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 line-clamp-2 leading-snug">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && articles.length === 0 && (
        <p className="text-gray-400 text-sm">אין כתבות נוספות</p>
      )}
    </div>
  );
}
