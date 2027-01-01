# 인터락 노트

구글 검색 노출을 목적으로 만든 정적 기술 블로그. Astro 5 기반.

모든 페이지가 **빌드 시점에 완성된 HTML**로 출력됩니다. 크롤러가 JS를 실행하지 않아도 본문을 전부 읽습니다.

---

## 1. 처음 한 번만 — 배포 켜기

### GitHub 저장소 만들기

```bash
cd E:/CREATIVE/interlock-blog
git init -b main
git add -A
git commit -m "첫 커밋: 인터락 노트"
gh repo create 0702080/interlock-blog --public --source=. --push
```

### Pages 활성화

GitHub 저장소 → **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
(기본값인 "Deploy from a branch" 가 아닙니다. 이걸 안 바꾸면 배포가 안 됩니다.)

1~2분 뒤 사이트가 뜹니다 → **https://0702080.github.io/interlock-blog/**

---

## 2. 글쓰는 법

### 한 번만 — 화면 띄워두기

```bash
npm run dev
```

`http://localhost:4321/interlock-blog/` 를 브라우저에 열어둡니다.
**글을 저장할 때마다 화면이 자동으로 바뀝니다.** 작업하는 동안 계속 켜두세요.
끄려면 터미널에서 `Ctrl+C`.

### 글 만들기

```bash
npm run new door-interlock-wiring
```

`src/content/posts/door-interlock-wiring/index.mdx` 가 생깁니다.
**폴더 이름이 그대로 주소**가 됩니다 → `/posts/door-interlock-wiring/`

이름 규칙: 영문 소문자·숫자·하이픈만. 한글 제목은 파일 안에 씁니다.

### 내용 채우기

생긴 파일을 열면 이렇게 돼 있습니다.

```mdx
---
title: 여기에 제목을 씁니다
description: 구글 검색결과에 미리보기로 나오는 문장입니다.
pubDate: 2027-01-01
tags: ["도어 인터락"]
draft: true          ← 다 쓰면 이 줄을 지웁니다
---
```

`draft: true` 가 있는 동안에는 사이트에 안 올라갑니다. 편하게 쓰다가 마지막에 지우세요.

### 사진 넣기

사진은 **`src/assets/uploads/`** 에 넣습니다. (웹 편집기에서 올려도 같은 곳으로 들어갑니다)

```markdown
![옵토커플러 분리 배선. 24V와 3.3V GND를 분리했다.](/src/assets/uploads/wiring.jpg)
```

대괄호 안이 `alt` 입니다. **꼭 쓰세요** — 구글 이미지 검색 유입이 여기서 나옵니다.
"사진1" 말고 **무엇이 찍혔는지** 적습니다.

빌드할 때 WebP로 바뀌고 480 / 760 / 1200px 버전이 자동 생성됩니다.
핸드폰 원본을 그대로 올리셔도 됩니다.

대표 사진은 frontmatter 에 적으면 검색 썸네일과 카톡 공유 카드로 쓰입니다.

```yaml
cover: /src/assets/uploads/wiring.jpg
coverAlt: 옵토커플러 분리 배선
```

<div></div>

> **왜 `public/` 이 아닌가**
> `public/` 에 둔 사진은 Astro가 손대지 않고 원본 그대로 나갑니다.
> 핸드폰 사진 한 장이 4MB면 페이지가 그만큼 느려지고, 그게 구글 순위에 바로 반영됩니다.
> `src/assets/uploads/` 로 보내는 이유가 이것입니다. 경로를 바꾸지 마세요.

### 영상 넣기

유튜브에 먼저 올리고 ID(주소의 `watch?v=` 뒤 11자)만 가져옵니다.
자체 호스팅은 하지 마세요 — 페이지가 느려지고 그게 검색 순위에 반영됩니다.

```mdx
import YouTube from '../../../components/YouTube.astro';

<YouTube id="dQw4w9WgXcQ" title="도어 인터락 동작 시험" />
```

frontmatter 에도 `youtube: dQw4w9WgXcQ` 를 넣으면 구글에 영상으로 등록됩니다.

### 소개 페이지 고치기

`src/pages/about.mdx` 를 열어서 고칩니다. 글과 똑같이 마크다운으로 쓰면 됩니다.
**경력 부분은 꼭 실제 내용으로 채우세요** — 안전 분야는 구글이 글쓴이 신뢰도(E-E-A-T)를 특히 많이 봅니다.

메뉴를 늘리고 싶으면 `src/pages/` 에 `.mdx` 파일을 만들고 `src/consts.ts` 의 `NAV` 에 한 줄 추가합니다.

```mdx
---
layout: ../layouts/Page.astro
title: 작업 의뢰
description: 검색결과에 나올 한 문장.
---

여기부터 마크다운.
```

### 발행

```bash
git add -A && git commit -m "글: 인터락 배선" && git push
```

1~2분 뒤 사이트에 반영됩니다. 진행 상황은 GitHub 저장소 **Actions** 탭에서 볼 수 있습니다.

### frontmatter 항목

| 항목 | 필수 | 설명 |
|---|:--:|---|
| `title` | ✅ | 한글 25~35자가 검색결과에서 안 잘립니다 |
| `description` | ✅ | 비우면 빌드 실패. 구글이 미리보기로 씁니다 |
| `pubDate` | ✅ | `2027-01-01` 형식 |
| `updatedDate` | | 넣으면 구글이 최신 문서로 다시 봅니다 |
| `cover` / `coverAlt` | | 대표 사진과 그 설명 |
| `tags` | | 태그 아카이브 페이지가 자동 생성됩니다 |
| `youtube` | | 유튜브 ID 11자 |
| `draft` | | `true` 면 사이트에 안 올라감 |

필수 항목이 빠지면 **빌드가 실패합니다.** SEO에 필요한 값을 빠뜨린 글이 발행되는 걸 막으려고 일부러 그렇게 했습니다.

### 강조 박스

```html
<div class="callout">참고할 내용</div>
<div class="callout callout--warn"><strong>안전 고지.</strong> 경고할 내용</div>
```

---

## 3. 웹에서 글쓰기 (핸드폰 포함)

파일을 직접 고치지 않고 브라우저에서 쓰는 방법입니다. **저장소가 GitHub에 올라가 있어야 합니다.**

1. [app.pagescms.org](https://app.pagescms.org) 접속 → GitHub 계정으로 로그인
2. Pages CMS GitHub App 에 `interlock-blog` 저장소 접근 권한을 줍니다
3. 목록에서 저장소를 열면 **글** 과 **소개 페이지** 가 보입니다
4. 새 글 → 제목·주소·본문 입력, 사진은 끌어다 놓으면 업로드됩니다
5. 저장하면 GitHub에 커밋되고 1~2분 뒤 사이트에 반영됩니다

설정은 저장소 루트의 `.pages.yml` 에 있습니다. 입력 항목을 바꾸려면 이 파일을 고치세요.

**주의할 점**

- **주소** 칸은 새 글을 만들 때만 정하고 나중에 바꾸지 마세요. 바꾸면 주소가 달라져서 검색 색인이 초기화됩니다.
- **초안** 스위치가 켜져 있으면 사이트에 안 올라갑니다. 다 쓰면 끄세요.
- 핸드폰 브라우저 동작 여부는 Pages CMS 공식 문서에 명시돼 있지 않습니다. 실제로 열어보고 확인하세요.

무료입니다. (역할 관리·클라우드 저장소 같은 기능은 유료)

---

## 4. 구글에 등록하기 — 이걸 해야 검색됩니다

사이트를 띄우는 것만으로는 검색되지 않습니다. 아래를 꼭 하세요.

1. [Google Search Console](https://search.google.com/search-console) 접속
2. 속성 추가 → **URL 접두어** → `https://0702080.github.io/interlock-blog/`
3. 소유권 확인 → **HTML 태그** 방식 선택 → 받은 `content` 값을
   `src/components/BaseHead.astro` 에 한 줄 추가하고 push

   ```html
   <meta name="google-site-verification" content="받은_값" />
   ```
4. 왼쪽 메뉴 **Sitemaps** → `sitemap-index.xml` 입력 → 제출
5. 새 글을 쓸 때마다 **URL 검사** 에 주소를 넣고 "색인 생성 요청" — 색인이 며칠 빨라집니다

네이버 유입도 원하면 [네이버 서치어드바이저](https://searchadvisor.naver.com)에 같은 방식으로 등록하세요.

---

## 5. 순위를 올리는 건 결국 글

기술적인 부분은 다 해놨습니다. 여기서부터는 콘텐츠입니다.

- **롱테일을 노리세요.** "인터락" 보다 "도어 인터락 배선", "안전 인터락 PL d 구성" 처럼 구체적인 쪽이 먼저 잡힙니다
- **1차 자료가 제일 강합니다.** 직접 찍은 설치 사진, 직접 잰 정지 시간, 직접 겪은 실패 — 다른 데 없는 내용이 순위를 만듭니다
- **제목에 찾을 말을 넣으세요.** 검색창에 사람들이 실제로 치는 표현으로
- **글끼리 연결하세요.** 관련 글 링크는 이미 자동으로 붙지만, 본문 안에서 직접 거는 링크가 더 효과적입니다
- **`소개` 페이지를 실제 경력으로 채우세요.** 안전 분야는 글쓴이 신뢰도(E-E-A-T)를 특히 많이 봅니다

색인까지 1~2주, 의미 있는 유입까지 3~6개월로 보시면 됩니다.

---

## 6. 도메인을 사면

`.kr` 도메인은 연 2만원 안팎입니다. 바꿀 곳은 **두 군데**입니다.

```ts
// src/consts.ts
export const SITE_URL  = 'https://interlock.kr';
export const BASE_PATH = '';                      // 하위 경로 없음
```

```js
// astro.config.mjs
site: 'https://interlock.kr',
base: '/',
```

그리고 `public/robots.txt` 의 Sitemap 주소, 저장소 Settings → Pages → Custom domain.

주소가 바뀌면 기존에 쌓인 색인은 초기화됩니다. **옮길 거면 가능한 한 빨리** 옮기는 게 낫습니다.

---

## 명령어

```bash
npm run new <이름>   # 새 글 폴더 만들기
npm run dev          # 개발 서버 — 저장하면 화면 자동 갱신
npm run build        # dist/ 에 정적 파일 생성
npm run preview      # 빌드 결과 확인
npm run clean        # 캐시 삭제 (아래 참고)
```

### 글 폴더 이름을 바꾸거나 옮겼다면

Astro 가 옛 경로를 캐시에 들고 있어서 빌드가 실패할 수 있습니다.
(`Rollup failed to resolve import "astro:content-layer-deferred-module..."`)

```bash
npm run clean && npm run build
```

캐시는 `.astro/` 와 `node_modules/.astro/` 두 군데에 있습니다. `npm run clean` 이 둘 다 지웁니다.

## 구조

```
src/
├─ consts.ts              # 도메인·제목·글쓴이 — 설정은 여기
├─ content.config.ts      # frontmatter 규칙
├─ content/posts/
│  └─ <글이름>/
│     ├─ index.mdx        # 글 (여기에 쓰세요)
│     └─ *.jpg            # 그 글에 쓰는 사진
├─ components/
│  ├─ BaseHead.astro      # title·description·canonical·OG
│  ├─ JsonLd.astro        # 구조화 데이터 (TechArticle·VideoObject·Breadcrumb)
│  └─ YouTube.astro       # 클릭 전까지 iframe 안 만드는 임베드
├─ layouts/               # Base, Post, Page
└─ pages/
   ├─ about.mdx           # 소개 (마크다운으로 고치세요)
   ├─ index.astro         # 홈
   ├─ posts/[...slug]     # 글 상세
   ├─ tags/               # 태그 목록·태그별 모음
   ├─ rss.xml.js
   └─ 404.astro
```

## 샘플 글에 대해

`src/content/posts/` 의 글 3편은 **구조를 보여주는 예시**입니다.
내용은 일반적인 수준에서 정확하게 썼지만, 실제 측정값이나 현장 사례는 들어있지 않습니다.
본인 경험으로 고쳐 쓰거나 지우고 새로 쓰세요. 그래야 검색에서 의미가 있습니다.
