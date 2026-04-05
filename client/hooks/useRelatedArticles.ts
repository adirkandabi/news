"use client";

import { useEffect, useRef, useState } from "react";
import type { Article } from "@/types/article";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5180/api";

interface UseRelatedArticlesResult {
  articles: Article[];
  loading: boolean;
}

export function useRelatedArticles(
  currentArticleId: number,
  containerRef: React.RefObject<HTMLDivElement | null>
): UseRelatedArticlesResult {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || fetchedRef.current) return;

        fetchedRef.current = true;
        setLoading(true);
        observer.disconnect();

        fetch(`${API_BASE}/articles`)
          .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json() as Promise<Article[]>;
          })
          .then((data) => {
            setArticles(data.filter((a) => a.id !== currentArticleId));
          })
          .catch((err) => {
            console.error("[useRelatedArticles] fetch failed:", err);
          })
          .finally(() => {
            setLoading(false);
          });
      },
      { rootMargin: "200px" }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [currentArticleId, containerRef]);

  return { articles, loading };
}
