import { notFound } from "next/navigation";
import { getArticleById } from "@/services/articleService";
import ArticleDetail from "@/components/ArticleDetail";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const article = await getArticleById(id);
  if (!article) notFound();

  return <ArticleDetail article={article} />;
}
