import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;

/**
 * 글의 정렬 기준 날짜.
 * 고친 날이 있으면 그 날, 없으면 처음 쓴 날.
 * → 오래된 글을 오늘 고치면 목록 맨 위로 올라옵니다.
 */
export const lastTouched = (p: Post): Date => p.data.updatedDate ?? p.data.pubDate;

/** 초안을 뺀 전체 글을 최신순으로 */
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => lastTouched(b).valueOf() - lastTouched(a).valueOf());
}
