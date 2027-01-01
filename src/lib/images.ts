import type { ImageMetadata } from 'astro';

/**
 * 업로드된 사진을 Astro 이미지 파이프라인에 연결합니다.
 *
 * 웹 편집기(Pages CMS)는 사진을 src/assets/uploads/ 에 넣고
 * 글에는 "/src/assets/uploads/사진.jpg" 같은 문자열만 적어둡니다.
 * 그 문자열을 실제 이미지로 바꿔줘야 WebP 변환과 반응형 크기가 적용됩니다.
 *
 * public/ 에 두면 이 과정이 통째로 건너뛰어지고,
 * 핸드폰에서 찍은 4MB 원본이 그대로 나갑니다.
 */
const uploads = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/uploads/**/*.{jpeg,jpg,png,gif,webp,avif}',
  { eager: true }
);

/** 문자열 경로 → ImageMetadata. 못 찾으면 undefined. */
export function resolveUpload(src?: string | ImageMetadata): ImageMetadata | undefined {
  if (!src) return undefined;

  // 이미 import 된 이미지면 그대로
  if (typeof src !== 'string') return src;

  // 외부 주소는 최적화 대상이 아닙니다
  if (/^https?:\/\//.test(src)) return undefined;

  // ?w=60 같은 크기 지정을 떼어내고 찾습니다
  const clean = src.split('?')[0];
  const key = clean.startsWith('/') ? clean : `/${clean}`;
  return uploads[key]?.default;
}

/** 주소 뒤의 ?w=60 을 읽어 퍼센트 너비로 돌려줍니다. 없으면 undefined. */
export function widthFromSrc(src?: string | ImageMetadata): number | undefined {
  if (typeof src !== 'string') return undefined;
  const m = /[?&]w=(\d{1,3})/.exec(src);
  if (!m) return undefined;
  const n = Number(m[1]);
  return n >= 10 && n <= 100 ? n : undefined;
}

/** 업로드 폴더에 실제로 들어있는 사진 개수 (점검용) */
export const uploadCount = Object.keys(uploads).length;
