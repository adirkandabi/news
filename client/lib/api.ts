const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5180/api";

export interface ArticleTag {
  tagId: number;
  tagName: string;
  tagUrl: string;
}

export interface Article {
  id: number;
  title: string;
  description: string;
  imageURL: string;
  imageCredit: string;
  date: string;
  tags: ArticleTag[];
  body: string;
}

export interface Tag {
  tagId: number;
  tagName: string;
  tagImage: string;
}

export interface TagSummary {
  tagId: number;
  tagName: string;
}

export async function getArticles(): Promise<Article[]> {
  const res = await fetch(`${API_BASE}/articles`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    console.error(`[api] getArticles failed: ${res.status} ${res.statusText}`);
    throw new Error("Failed to fetch articles");
  }
  return res.json();
}

export async function getArticleById(id: number): Promise<Article | null> {
  const res = await fetch(`${API_BASE}/articles/${id}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    console.error(`[api] getArticleById(${id}) failed: ${res.status}`);
    throw new Error(`Failed to fetch article ${id}`);
  }
  return res.json();
}

export async function getTags(): Promise<Tag[]> {
  const res = await fetch(`${API_BASE}/tags`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    console.error(`[api] getTags failed: ${res.status} ${res.statusText}`);
    throw new Error("Failed to fetch tags");
  }
  return res.json();
}

export async function getTagById(id: number): Promise<TagSummary | null> {
  const res = await fetch(`${API_BASE}/tags/${id}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    console.error(`[api] getTagById(${id}) failed: ${res.status}`);
    throw new Error(`Failed to fetch tag ${id}`);
  }
  return res.json();
}
