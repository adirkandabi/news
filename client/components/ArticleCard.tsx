import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types/article";

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link
      href={`/article/${article.id}`}
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group block"
    >
      <div className="relative h-48 w-full">
        <Image
          src={article.imageURL}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-400 mb-1">{article.date}</p>
        <h2 className="text-base font-semibold leading-snug mb-2 text-gray-900 group-hover:text-blue-700 line-clamp-2">
          {article.title}
        </h2>
        <p className="text-sm text-gray-500 line-clamp-3">{article.description}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag.tagId}
              className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full"
            >
              {tag.tagName}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
