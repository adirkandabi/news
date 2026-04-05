import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types/article";
import ShareButton from "./ShareButton";
import RelatedArticlesWrapper from "./RelatedArticlesWrapper";

interface ArticleDetailProps {
  article: Article;
}

export default function ArticleDetail({ article }: ArticleDetailProps) {
  const bodyParagraphs = article.body
    .split(/\r?\n/)
    .filter((p) => p.trim().length > 0);

  return (
    <article className="max-w-3xl mx-auto">
      <div className="mb-6">
        <p className="text-sm text-gray-400 mb-2">{article.date}</p>
        <h1 className="text-3xl font-bold leading-tight text-gray-900 mb-3">
          {article.title}
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-4">
          {article.description}
        </p>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Link
                key={tag.tagId}
                href={`/tags/${tag.tagId}`}
                className="text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded-full transition-colors"
              >
                {tag.tagName}
              </Link>
            ))}
          </div>
          <ShareButton title={article.title} text={article.description} />
        </div>
      </div>

      <div className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden mb-3">
        <Image
          src={article.imageURL}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 768px"
          priority
        />
      </div>
      {article.imageCredit && (
        <p className="text-xs text-gray-400 mb-6">{article.imageCredit}</p>
      )}

      <div className="space-y-4 text-gray-800 leading-relaxed text-base mb-8">
        {bodyParagraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {article.tags.length > 0 && (
        <div className="border-t border-gray-200 pt-4 mb-8 flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">תגיות:</span>
          {article.tags.map((tag) => (
            <Link
              key={tag.tagId}
              href={`/tags/${tag.tagId}`}
              className="text-sm border border-gray-200 hover:border-blue-400 text-gray-600 hover:text-blue-600 px-3 py-1 rounded-full transition-colors"
            >
              {tag.tagName}
            </Link>
          ))}
        </div>
      )}

      <RelatedArticlesWrapper currentArticleId={article.id} />
    </article>
  );
}
