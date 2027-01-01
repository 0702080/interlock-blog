import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkBreaks from 'remark-breaks';

// ⚠ site / base 를 바꿀 때는 src/consts.ts 의 SITE_URL / BASE_PATH 도 같이 바꾸세요.
//   (설정 파일에서는 .ts 를 불러올 수 없어 값이 두 군데에 있습니다.)
export default defineConfig({
  site: 'https://0702080.github.io',
  base: '/interlock-blog',
  trailingSlash: 'ignore',

  integrations: [
    mdx(),
    // sitemap.xml 자동 생성 → Search Console 에 제출할 파일
    sitemap({
      // 글쓰기 화면은 검색 색인 대상이 아닙니다
      // 이미지 사이트맵은 따로 내보내므로 일반 사이트맵에서는 뺍니다
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/admin') &&
        !page.includes('/image-sitemap'),
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],

  markdown: {
    // Enter 한 번을 줄바꿈으로 처리합니다.
    // 마크다운 기본값은 '같은 문단'이라 글쓰기 화면과 실제 사이트가 어긋납니다.
    remarkPlugins: [remarkBreaks],
    shikiConfig: { theme: 'github-dark', wrap: true },
  },

  image: {
    // 업로드한 사진을 빌드 시점에 WebP/AVIF 로 변환 + 반응형 srcset 생성
    responsiveStyles: true,
  },

  build: {
    inlineStylesheets: 'auto',
  },
});
