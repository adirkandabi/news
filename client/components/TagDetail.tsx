import Image from "next/image";
import Link from "next/link";
import type { TagSummary } from "@/types/tag";
import type { Article } from "@/types/article";

interface TagDetailProps {
  tag: TagSummary;
  articles: Article[];
}

export default function TagDetail({ tag, articles }: TagDetailProps) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 pb-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3 text-sm text-gray-400">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            ראשי
          </Link>
          <span>/</span>
          <span className="text-gray-600">{tag.tagName}</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">{tag.tagName}</h1>
        {articles.length > 0 && (
          <p className="text-sm text-gray-500 mt-1">{articles.length} כתבות</p>
        )}
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">אין כתבות עם תגית זו.</p>
          <Link href="/" className="mt-4 inline-block text-blue-600 hover:underline">
            חזרה לדף הבית
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/article/${article.id}`}
              className="flex gap-4 bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-shadow group"
            >
              <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={article.imageURL}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-400 mb-1">{article.date}</p>
                <h2 className="text-base font-semibold text-gray-900 group-hover:text-blue-700 line-clamp-2 mb-1">
                  {article.title}
                </h2>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {article.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
