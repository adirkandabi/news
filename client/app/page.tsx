import { getArticles } from "@/services/articleService";
import ArticleGrid from "@/components/ArticleGrid";

export default async function HomePage() {
  const articles = await getArticles();
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">ראשי</h1>
      <ArticleGrid articles={articles} />
    </div>
  );
}
