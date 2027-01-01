/**
 * 새 글 폴더를 만듭니다.
 *
 *   npm run new door-interlock-wiring
 *
 * 만들어지는 것:
 *   src/content/posts/door-interlock-wiring/index.mdx   ← 여기에 글을 씁니다
 *   src/content/posts/door-interlock-wiring/            ← 사진도 여기에 넣습니다
 *
 * 폴더 이름이 그대로 주소가 됩니다 → /posts/door-interlock-wiring/
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';

const slug = (process.argv[2] ?? '').trim();

if (!slug) {
  console.error(`
사용법:  npm run new <주소로-쓸-이름>

예:      npm run new door-interlock-wiring
         npm run new esp32-mqtt-retain

주소에 쓰이므로 영문 소문자와 하이픈만 씁니다. 한글 제목은 파일 안에 적습니다.
`);
  process.exit(1);
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`
"${slug}" 는 주소로 쓸 수 없습니다.

  · 영문 소문자, 숫자, 하이픈(-) 만
  · 공백·한글·대문자·밑줄 불가
  · 하이픈으로 시작하거나 끝날 수 없음

예: door-interlock-wiring
`);
  process.exit(1);
}

const dir = join('src', 'content', 'posts', slug);
const file = join(dir, 'index.mdx');

// 윈도우에서도 경로를 / 로 보여줍니다
const show = (p) => p.replaceAll('\\', '/');

try {
  await access(file);
  console.error(`\n이미 있습니다: ${show(file)}\n다른 이름을 쓰거나 그 파일을 여세요.\n`);
  process.exit(1);
} catch {
  /* 없으면 정상 */
}

const today = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD (현지 시각 기준)

const body = `---
title: 여기에 제목을 씁니다
description: 구글 검색결과에 미리보기로 나오는 문장입니다. 한글 70~80자로, 이 글을 왜 읽어야 하는지 적으세요.
pubDate: ${today}
tags: ["도어 인터락"]
# updatedDate: ${today}
# cover: /src/assets/uploads/사진이름.jpg
# coverAlt: 사진 설명
# youtube: 유튜브ID11자
draft: true
---

여기부터 본문입니다.

## 첫 번째 소제목

내용.

{/*
  ── 사진 넣기 ─────────────────────────────────────────
  이 폴더(src/content/posts/${slug}/)에 사진 파일을 넣고:

  import { Image } from 'astro:assets';
  import photo from './사진이름.jpg';

  <Image src={photo} alt="무엇이 찍혔는지 설명. 구글 이미지 검색 유입이 여기서 나옵니다." />

  ── 유튜브 영상 넣기 ──────────────────────────────────
  import YouTube from '../../../components/YouTube.astro';

  <YouTube id="유튜브ID11자" title="영상 제목" />

  위 frontmatter 의 youtube: 에도 같은 ID를 넣으면 구글에 영상으로 등록됩니다.

  ── 강조 박스 ────────────────────────────────────────
  <div class="callout">참고할 내용</div>
  <div class="callout callout--warn"><strong>주의.</strong> 경고할 내용</div>
*/}

<div class="callout callout--warn">
<strong>안전 고지.</strong> 실제 설비에 적용하기 전에 해당 설비의 안전 규격과 관할 기준에 맞는지 별도로 검토하세요.
</div>
`;

await mkdir(dir, { recursive: true });
await writeFile(file, body, 'utf8');

console.log(`
만들었습니다.

  파일    ${show(file)}
  주소    /posts/${slug}/

다음 순서로 하세요.

  1. 위 파일을 열어 title, description, 본문을 채웁니다
  2. 사진은 src/assets/uploads/ 안에 넣습니다
  3. 다 쓰면 draft: true 줄을 지웁니다  ← 지워야 사이트에 올라갑니다
  4. npm run dev 로 확인한 뒤 git push
`);
