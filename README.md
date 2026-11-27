# Starter Kit

Next.js App Router 기반 웹 개발 스타터 킷입니다. 기본 레이아웃, 폼 검증, 전역 상태, 백엔드 API 연동 예제가 포함되어 있습니다.

## 기술 스택 및 버전

공식 설치 가이드 기준으로 구성했으며, 2026-11-27 확인 시점의 버전입니다.

| 기술 | 버전 | 비고 |
|---|---|---|
| Next.js | 16.4.6 | App Router, Turbopack 기본 |
| React | 19.3.0 | |
| TypeScript | 5.x | |
| Tailwind CSS | 4.3.3 | `@tailwindcss/postcss` 사용, `tailwind.config` 파일 없음 |
| shadcn/ui | CLI 4.23.1 | Radix 기반(`radix-nova`), `components.json`의 `tailwind.config`는 빈 값 |
| lucide-react | 1.82.0 | 아이콘 |
| Zustand | 5.x | 전역 상태 |
| React Hook Form + Zod | 7.x / 4.x | 폼 검증 |

## 시작하기

요구 사항: Node.js 20.9 이상

```bash
npm install
cp .env.example .env.local   # 백엔드 주소 설정 (선택)
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

## 폴더 구조

```
src/
├─ app/                    # App Router 라우트
│  ├─ layout.tsx           # 루트 레이아웃 (헤더/푸터, lang="ko")
│  ├─ page.tsx             # 랜딩 페이지
│  ├─ not-found.tsx        # 404
│  ├─ error.tsx            # 에러 바운더리
│  └─ examples/            # 예제 (폼, 상태, API)
├─ components/
│  ├─ ui/                  # shadcn/ui 컴포넌트 (직접 수정 가능)
│  ├─ layout/              # 헤더, 푸터
│  ├─ common/              # 공통 UI (PageHeader 등)
│  └─ features/            # 기능 단위 컴포넌트
├─ config/site.ts          # 사이트 이름, 메뉴 설정
├─ hooks/                  # 커스텀 훅 (API 호출은 훅을 통해서만)
├─ lib/
│  ├─ api/                 # fetch 래퍼(client), ApiError, API 서비스
│  ├─ validations/         # Zod 스키마
│  ├─ env.ts               # 환경 변수 접근
│  └─ utils.ts             # cn 헬퍼
├─ store/                  # Zustand 스토어
└─ types/api.ts            # ApiResponse<T> 공통 응답 타입
```

## 주요 규칙

- **API 호출 계층**: 컴포넌트에서 `fetch`를 직접 쓰지 않습니다. `lib/api/system.ts`처럼 서비스 함수를 만들고, 컴포넌트에서는 `hooks/`의 훅을 통해 사용합니다.
- **응답 형식**: 백엔드 응답은 `ApiResponse<T>`(`{ success, data, error }`)입니다. `apiRequest<T>`가 `data`만 꺼내며, 실패 시 `ApiError`를 던집니다.
- **환경 변수**: `NEXT_PUBLIC_API_BASE_URL`은 클라이언트 번들에 포함되므로 비밀값을 넣지 마세요. 비어 있으면 `http://localhost:8080`을 씁니다.
- **Tailwind CSS v4**: 설정은 `src/app/globals.css`의 `@theme`에서 합니다. `tailwind.config.*`를 만들지 마세요.
- **shadcn/ui 컴포넌트 추가**: `npx shadcn@latest add <component>`

## 백엔드 연동

1. `.env.local`에 `NEXT_PUBLIC_API_BASE_URL`을 설정합니다.
2. 백엔드는 `ApiResponse` 형식으로 응답해야 합니다.
   ```json
   { "success": true, "data": { "status": "UP" }, "error": null }
   ```
   실패 시 `"success": false`와 `"error": { "code": "...", "message": "..." }`를 보냅니다.
3. CORS 설정에 프론트엔드 주소(`http://localhost:3000`)를 허용하세요.
4. `/examples/api` 페이지에서 `GET /api/health` 연결을 확인할 수 있습니다.

## 새 페이지 추가

1. `src/app/<경로>/page.tsx`를 만듭니다. 페이지는 기본적으로 서버 컴포넌트입니다.
2. 상호작용이 필요하면 `"use client"` 컴포넌트를 `components/features/`에 만들고 페이지에서 불러옵니다.
3. 메뉴에 노출하려면 `src/config/site.ts`의 `navItems`에 추가합니다.
