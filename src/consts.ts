/* ===========================================================================
   사이트 전역 설정 — 도메인을 바꿀 때 고치는 곳은 여기 한 군데뿐입니다.
   =========================================================================== */

/**
 * 사이트 주소 (프로토콜 + 호스트, 끝에 / 없음)
 *
 *  현재   GitHub Pages  : https://0702080.github.io
 *  나중에 도메인을 사면 : https://interlock.kr   ← 이 줄만 바꾸면 됩니다
 *
 *  astro.config.mjs 의 site 값과 반드시 같아야 합니다.
 */
export const SITE_URL = 'https://0702080.github.io';

/**
 * 하위 경로. 저장소 이름으로 배포할 때만 필요합니다.
 *
 *  0702080.github.io/interlock-blog/ → '/interlock-blog'
 *  루트 도메인(interlock.kr)으로 옮기면 → ''
 *
 *  astro.config.mjs 의 base 값과 반드시 같아야 합니다.
 */
export const BASE_PATH = '/interlock-blog';

export const SITE_TITLE = '인터락 노트';
export const SITE_DESCRIPTION =
  '도어 인터락, 안전 인터락 회로, ESP32 기반 인터락 컨트롤러 — 현장에서 직접 만들고 시험한 기록.';

/** 바닥글 저작권 표기에 쓰는 이름 (사업체 이름) */
export const ORG_NAME = 'GK 인터락';

export const AUTHOR = {
  name: '김강국',
  /** 글쓴이 소개 — 구글 E-E-A-T 평가에 직접 쓰입니다. 실제 경력으로 채우세요. */
  bio: '산업용 인터락 시스템을 설계하고 만듭니다. ESP32·Arduino 기반 도어 컨트롤러와 MQTT 연동을 주로 다룹니다.',
  /** 선택 — 없으면 빈 문자열로 두세요. 프로필 링크는 신뢰도 신호가 됩니다. */
  github: 'https://github.com/0702080',
  email: '',
};

/** 언어 — 검색엔진이 한국어 페이지로 인식하게 합니다. */
export const SITE_LANG = 'ko-KR';

/** 글쓰기 화면(/admin)이 글을 저장할 GitHub 저장소 */
export const GITHUB = {
  owner: '0702080',
  repo: 'interlock-blog',
  branch: 'main',
};

/** 상단 메뉴 */
export const NAV = [
  { label: '전체 글', href: '/' },
  { label: '태그', href: '/tags' },
  { label: '소개', href: '/about' },
];

/* ---------------------------------------------------------------------------
   아래는 건드릴 일이 없습니다.
   --------------------------------------------------------------------------- */

/** 파일을 가리키는 경로인지 (rss.xml, favicon.svg …) */
const FILE_RE = /\.(xml|json|txt|svg|png|jpe?g|webp|avif|ico|webmanifest|pdf)$/i;

/**
 * 내부 링크에 base 경로를 붙입니다. 모든 <a href>에 이걸 쓰세요.
 *
 * 디렉터리형 경로에는 끝 슬래시를 붙입니다. Astro 가 /posts/x/index.html 로 출력하므로
 * sitemap·RSS 도 끝 슬래시를 쓰는데, canonical 만 다르면 구글이 다른 URL 로 봅니다.
 */
export function url(path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const joined = `${BASE_PATH}${clean}`.replace(/\/+$/, '');
  const last = joined.split('/').pop() ?? '';
  return FILE_RE.test(last) ? joined : `${joined}/`;
}

/** 검색엔진에 알려줄 절대 주소(canonical·OG·JSON-LD용). */
export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${url(path)}`;
}

/**
 * 브라우저 주소(/interlock-blog/about/)에서 base 를 떼어냅니다 → /about
 * 페이지가 자기 경로를 스스로 알아내는 데 씁니다.
 */
export function stripBase(pathname: string): string {
  let p = pathname;
  if (BASE_PATH && p.startsWith(BASE_PATH)) p = p.slice(BASE_PATH.length);
  if (!p.startsWith('/')) p = `/${p}`;
  return p.replace(/\/+$/, '') || '/';
}
