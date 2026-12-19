export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
}

// Add published articles here.
// Leave empty to hide Blog from navigation until real articles exist.
export const blogPosts: readonly BlogPostSummary[] = [];
