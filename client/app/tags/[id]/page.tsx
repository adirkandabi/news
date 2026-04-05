import { notFound } from "next/navigation";
import { getTagById } from "@/services/tagService";
import { getArticles } from "@/services/articleService";
import TagDetail from "@/components/TagDetail";

export default async function TagPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tagId = parseInt(id, 10);

  if (isNaN(tagId)) notFound();

  const [tag, allArticles] = await Promise.all([
    getTagById(tagId),
    getArticles(),
  ]);

  if (!tag) notFound();

  const tagArticles = allArticles.filter((article) =>
    article.tags.some((t) => t.tagId === tagId)
  );

  return <TagDetail tag={tag} articles={tagArticles} />;
}
