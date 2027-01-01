import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 글의 frontmatter 규칙.
 * 여기서 막아주기 때문에 SEO 에 필요한 값을 빠뜨린 채로는 빌드가 실패합니다.
 */
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
      /** 검색결과에 그대로 나오는 제목. 한글 기준 25~35자가 잘리지 않습니다. */
      title: z.string().min(2).max(70),

      /** 검색결과 본문 미리보기. 비워두면 안 됩니다. 한글 70~80자 권장. */
      description: z.string().min(10).max(200),

      /** 최초 발행일 */
      pubDate: z.coerce.date(),

      /** 수정일 — 넣으면 구글이 최신 문서로 다시 봅니다. */
      updatedDate: z.coerce.date().optional(),

      /**
       * 대표 사진 — 검색결과 썸네일과 카톡/슬랙 공유 카드에 쓰입니다.
       * src/assets/uploads/ 안의 사진 경로를 적습니다. 웹 편집기가 자동으로 채웁니다.
       * 예: /src/assets/uploads/door-switch.jpg
       */
      cover: z.string().optional(),
      coverAlt: z.string().optional(),

      /** 태그 — 아카이브 페이지가 자동 생성되고 내부 링크가 늘어납니다. */
      tags: z.array(z.string()).default([]),

      /** 유튜브 영상 ID (watch?v= 뒤의 11자). 넣으면 VideoObject 구조화 데이터가 붙습니다. */
      youtube: z.string().optional(),

      /** 직접 정한 목록 순서. 홈에서 타일을 끌어 옮기면 기록됩니다. 작을수록 앞. */
      order: z.number().optional(),

      /** 줄간격 — 글쓰기 화면에서 고릅니다. */
      spacing: z.enum(['narrow', 'normal', 'wide']).default('normal'),

      /** true 면 빌드에서 제외됩니다. */
      draft: z.boolean().default(false),

      /** 웹 편집기가 새 글의 폴더 이름을 정할 때 쓰는 값. 사이트에서는 쓰이지 않습니다. */
      slug: z.string().optional(),
  }),
});

export const collections = { posts };
