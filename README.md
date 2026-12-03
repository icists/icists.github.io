# icists.org

ICISTS 웹사이트입니다. [Astro](https://astro.build)로 만든 정적 사이트이고, GitHub Pages에서 무료로 호스팅합니다.

- 배포 주소: https://icists.github.io (도메인 연결 후 https://www.icists.org)
- `main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드해서 배포합니다.

## 왜 Astro인가

- 결과물이 순수 HTML/CSS라서 GitHub Pages에 그대로 올라가고, 서버나 유료 서비스가 필요 없습니다.
- 텍스트·이미지는 `src/content`의 YAML 파일에, 디자인은 `src/components`·`src/styles`에 따로 둘 수 있습니다. 리디자인 때 콘텐츠는 그대로 두고 디자인만 바꾸면 됩니다.
- 콘텐츠 형식을 스키마로 검사하므로, 빠진 항목이나 잘못된 이미지 경로가 있으면 빌드 단계에서 바로 알려 줍니다.
- 이미지를 빌드할 때 자동으로 줄이고 webp로 바꿔서, 원본 사진을 그대로 넣어도 페이지가 가볍습니다.
- 나중에 블로그를 옮길 때 Markdown 글을 그대로 쓸 수 있습니다.

## 폴더 구조

```
src/
  content/            ← 사이트의 모든 텍스트·링크·이미지 지정 (여기만 고치면 내용이 바뀜)
    site.yaml           헤더 메뉴, 푸터, 연락처
    home/ko.yaml        홈(한국어)  /  home/en.yaml  홈(영어)
    pages/*.yaml        About Us·Projects·Contact 각 페이지
    scof/2022.yaml      SCOF 2022  /  scof/2023.yaml  SCOF 2023
  content.config.ts   ← 각 YAML 파일에 들어가야 할 항목 정의
  assets/images/      ← 사이트에서 쓰는 사진 (빌드 때 자동 최적화)
  components/         ← 화면 조각(헤더, 푸터, 히어로 등)과 그 스타일
  layouts/            ← 모든 페이지가 공유하는 뼈대
  pages/              ← 주소 하나당 파일 하나 (예: pages/divisions.astro → /divisions)
  styles/global.css   ← 색상·글꼴 같은 공통 디자인 값
public/               ← 그대로 복사되는 파일 (파비콘, PDF)
  s/                    옛 Squarespace 주소(/s/...pdf)를 유지하는 PDF
```

## 내용 고치기

1. `src/content`에서 해당 페이지의 YAML 파일을 엽니다. 각 파일 맨 위에 어느 주소의 페이지인지 적혀 있습니다.
2. 글자를 고치고 저장합니다. 본문 칸에서는 `**굵게**`, `[링크](https://...)` 같은 Markdown을 쓸 수 있습니다.
3. 사진을 바꾸려면 `src/assets/images/` 아래에 파일을 넣고, YAML의 경로를 그 파일로 바꿉니다. 경로는 YAML 파일 기준의 상대 경로입니다(예: `../../assets/images/home/hero.jpg`).
4. `main`에 커밋하면 1~2분 뒤 사이트에 반영됩니다. GitHub 웹에서 파일을 직접 고쳐도 됩니다.

예) SCOF 페이지에 Notion 링크 버튼을 달려면 `src/content/scof/2023.yaml`의 `notionUrl:` 뒤에 공개 Notion 주소를 붙여 넣습니다. 비워 두면 버튼이 숨겨집니다. `embedNotion: true`로 바꾸면 페이지 안에 Notion을 바로 보여 줍니다.

## 내 컴퓨터에서 실행하기

Node.js 22.23 이상(또는 24)이 필요합니다.

```sh
npm install      # 처음 한 번
npm run dev      # http://localhost:4321 에서 미리 보기 (저장하면 바로 반영)
npm run build    # dist/ 폴더에 배포용 파일 생성
npm run preview  # 빌드 결과 미리 보기
```

## 배포

`.github/workflows/deploy.yml`이 `main`에 push될 때마다 빌드해서 GitHub Pages에 올립니다. 저장소 Settings → Pages의 Source는 **GitHub Actions**로 되어 있어야 합니다. Actions 탭에서 수동으로 다시 배포할 수도 있습니다.

## 도메인(icists.org) 연결

도메인을 관리하는 곳(Amazon Route 53 등)의 DNS에서 다음과 같이 설정합니다.

| 이름 | 종류 | 값 |
| --- | --- | --- |
| `icists.org` | A | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `icists.org` | AAAA | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `www.icists.org` | CNAME | `icists.github.io` |

그다음:

1. 저장소 Settings → Pages → Custom domain에 `www.icists.org`를 입력하고 저장합니다. DNS 확인이 끝나면 **Enforce HTTPS**를 켭니다.
2. `astro.config.mjs`의 `site`를 `https://www.icists.org`로 바꿔 커밋합니다.
3. 기존 Squarespace용 DNS 레코드(A, CNAME 등)는 지워야 충돌이 나지 않습니다. 메일(MX) 레코드는 건드리지 않습니다.

## 옛 주소 유지

Squarespace 시절 주소는 모두 그대로 씁니다(`/what-we-do`, `/divisions`, `/scof-2023` 등). 다른 이름으로 들어오던 주소(`/about-us`, `/projects`, `/graffiti`, `/scof` 등)는 `astro.config.mjs`의 `redirects`에서 새 위치로 넘겨 줍니다.

## 리디자인할 때

- `src/content`와 `src/assets`는 그대로 둡니다.
- `src/components`, `src/layouts`, `src/styles`, `src/pages`의 마크업과 스타일을 새로 만듭니다.
- 콘텐츠 항목을 추가하거나 바꾸려면 `src/content.config.ts`의 스키마도 같이 고칩니다.

## 글꼴

- 제목: Gmarket Sans Bold (SIL OFL 1.1, `src/styles/fonts/`)
- 본문: Outfit, Pretendard (npm 패키지, OFL)
- 숫자·라벨: League Gothic (npm 패키지, OFL)
