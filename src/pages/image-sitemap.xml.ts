/**
 * 이미지 전용 사이트맵.
 *
 * 일반 sitemap 은 페이지 주소만 알려줍니다. 구글 이미지 검색에 사진을 올리려면
 * "이 페이지에 이런 사진이 있고 설명은 이렇다" 를 따로 적어 줘야 합니다.
 *
 * robots.txt 에 두 번째 Sitemap 줄로 등록돼 있습니다.
 */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { getSortedPosts, coverSrc } from '../lib/posts';
import { resolveUpload } from '../lib/images';
import { SITE_URL, absoluteUrl } from '../consts';

/** 본문에서 ![설명](주소) 를 모두 꺼냅니다. */
function bodyImages(body: string): { src: string; alt: string }[] {
  const out: { src: string; alt: string }[] = [];
  const re = /!\[([^\]]*)\]\(\s*([^)\s]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body ?? ''))) out.push({ alt: m[1] ?? '', src: m[2] });
  return out;
}

const xmlEscape = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
   .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  const blocks: string[] = [];

  for (const post of posts) {
    const seen = new Set<string>();
    const entries: string[] = [];

    const candidates = [
      ...(coverSrc(post) ? [{ src: coverSrc(post)!, alt: post.data.coverAlt ?? post.data.title }] : []),
      ...bodyImages(post.body ?? ''),
    ];

    for (const { src, alt } of candidates) {
      const meta = resolveUpload(src);
      if (!meta) continue;
      // 실제로 파일이 나오도록 여기서 한 장 만들어 둡니다(주소가 보장됩니다).
      const built = await getImage({ src: meta, width: 1200, format: 'webp' });
      const loc = new URL(built.src, SITE_URL).href;
      if (seen.has(loc)) continue;
      seen.add(loc);

      const caption = (alt ?? '').trim();
      entries.push(
        `    <image:image>\n` +
        `      <image:loc>${xmlEscape(loc)}</image:loc>\n` +
        (caption ? `      <image:caption>${xmlEscape(caption)}</image:caption>\n` : '') +
        `    </image:image>`
      );
    }

    if (!entries.length) continue;
    blocks.push(
      `  <url>\n    <loc>${xmlEscape(absoluteUrl(`/posts/${post.id}`))}</loc>\n` +
      entries.join('\n') + `\n  </url>`
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    blocks.join('\n') + `\n</urlset>\n`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
