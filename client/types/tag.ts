export interface Tag {
  tagId: number;
  tagName: string;
  tagImage: string;
}

// Returned by GET /api/tags/:id — only partial data
export interface TagSummary {
  tagId: number;
  tagName: string;
}
