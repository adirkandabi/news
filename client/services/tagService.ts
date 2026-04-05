import type { Tag, TagSummary } from "@/types/tag";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5180/api";

export async function getTags(): Promise<Tag[]> {
  const res = await fetch(`${API_BASE}/tags`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    console.error(`[tagService] getTags failed: ${res.status} ${res.statusText}`);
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
    console.error(`[tagService] getTagById(${id}) failed: ${res.status}`);
    throw new Error(`Failed to fetch tag ${id}`);
  }

  return res.json();
}
