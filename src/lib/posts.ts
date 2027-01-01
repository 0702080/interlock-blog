import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'posts'>;

/**
 * 글의 정렬 기준 날짜.
 * 고친 날이 있으면 그 날, 없으면 처음 쓴 날.
 * → 오래된 글을 오늘 고치면 목록 맨 위로 올라옵니다.
 */
export const lastTouched = (p: Post): Date => p.data.updatedDate ?? p.data.pubDate;

/**
 * 목록 썸네일·공유 카드에 쓸 사진.
 * frontmatter 의 cover 가 있으면 그것, 없으면 본문에 나오는 첫 사진.
 * → 글에 사진만 넣어도 목록에 썸네일이 뜹니다.
 */
export function coverSrc(p: Post): string | undefined {
  if (p.data.cover) return p.data.cover;
  const m = /!\[[^\]]*\]\(\s*([^)\s]+)/.exec(p.body ?? '');
  return m?.[1];
}

/**
 * 초안을 뺀 전체 글.
 * 직접 정한 순서(order)가 있으면 그게 우선, 없으면 마지막으로 손댄 날 최신순.
 */
export async function getSortedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => {
    const oa = a.data.order ?? Number.MAX_SAFE_INTEGER;
    const ob = b.data.order ?? Number.MAX_SAFE_INTEGER;
    if (oa !== ob) return oa - ob;
    return lastTouched(b).valueOf() - lastTouched(a).valueOf();
  });
}
