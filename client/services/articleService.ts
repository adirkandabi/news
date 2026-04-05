import type { Article } from "@/types/article";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5180/api";

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_BASE}/articles`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    console.error(
      `[articleService] getArticles failed: ${res.status} ${res.statusText}`,
    );
    throw new Error("Failed to fetch articles");
  }

  return res.json();
}

export async function getArticleById(id: string): Promise<Article | null> {
  const res = await fetch(`${API_BASE}/articles/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) return null;

  if (!res.ok) {
    console.error(
      `[articleService] getArticleById(${id}) failed: ${res.status}`,
    );
    throw new Error(`Failed to fetch article ${id}`);
  }

  return res.json();
}
