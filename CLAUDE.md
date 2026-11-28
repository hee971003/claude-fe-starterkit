# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm install            # 의존성 설치 (Node.js 20.9 이상)
npm run dev            # 개발 서버 (http://localhost:3000, Turbopack)
npm run build          # 프로덕션 빌드 (타입 검사 포함)
npm run start          # 빌드 결과 실행
npm run lint           # ESLint (eslint.config.mjs, next core-web-vitals + typescript)
npx tsc --noEmit       # 타입만 검사 (스크립트 없음)
npx shadcn@latest add <component>   # shadcn/ui 컴포넌트 추가
```

- 테스트 러너는 설정되어 있지 않습니다(테스트 스크립트, 테스트 의존성, 테스트 파일 없음). 단일 테스트 실행 방법도 없으므로, 검증은 `npm run lint`, `npx tsc --noEmit`, `npm run build`와 `npm run dev`에서의 직접 확인으로 합니다.
- 백엔드 기본 주소는 `http://localhost:8088`입니다(`src/lib/env.ts`). 다른 주소는 `.env.local`의 `NEXT_PUBLIC_API_BASE_URL`로 바꿉니다.

## 필수 참고

- 이 프로젝트는 Next.js 16.4.6입니다. 학습 데이터의 Next.js와 API·컨벤션이 다를 수 있으므로, 코드를 작성하기 전에 `node_modules/next/dist/docs/`의 관련 가이드를 읽고 deprecation 안내를 따르세요 (`AGENTS.md` 참고).
- `next.config.ts`는 `cacheComponents: true`, `partialPrefetching: true`를 사용합니다.
- Tailwind CSS v4입니다. 설정은 `src/app/globals.css`의 `@theme`에서 하며, `tailwind.config.*`는 만들지 않습니다.
- `@tanstack/react-table`은 v8로 고정되어 있습니다. v9는 API가 달라 shadcn 데이터 테이블 패턴과 맞지 않습니다.
- 경로 별칭 `@/*`는 `src/*`에 매핑됩니다 (`tsconfig.json`).

## 아키텍처 (큰 흐름)

### 라우트 구조와 셸

- `src/app/layout.tsx`는 `html`/`body`와 `Providers`만 둡니다. 헤더, 푸터, 사이드바는 라우트 그룹 레이아웃이 맡습니다.
- `(marketing)/layout.tsx`는 `PublicShell`(헤더 + `<main>` + 푸터)을 씁니다. 사이드바가 없습니다.
- `(app)/layout.tsx`는 전체 폭 헤더 아래에 `SidebarProvider`를 두고, `AppSidebar`와 `SidebarInset`(`<main>` 역할)을 나란히 둡니다. 푸터는 `SidebarInset` 안에 있어서 본문과 같은 중심에 정렬됩니다.
- `not-found.tsx`와 `error.tsx`도 `PublicShell`을 써서 헤더와 푸터를 유지합니다.
- 페이지는 `PageContainer`(`components/layout/page-container.tsx`)로 틀을 잡습니다. `PageContainer`는 `div`이므로 `<main>`을 중첩하지 않습니다.
- 폭 기준은 `Container`의 `size`(sm·md·lg·full)에서 한 번에 정합니다. 헤더와 푸터도 같은 `Container`를 씁니다.

### 데이터 흐름: 컴포넌트 → 훅 → 서비스 → apiRequest

1. `src/lib/api/client.ts`의 `apiRequest<T>(path, init)`: 공통 fetch 래퍼입니다. `NEXT_PUBLIC_API_BASE_URL`을 붙이고, 응답을 `ApiResponse<T>`로 검사한 뒤 `data`만 반환합니다. 10초 시간 초과는 `ApiError(0, "TIMEOUT")`, 연결 실패는 `NETWORK_ERROR`입니다.
2. `src/lib/api/*.ts`: 엔드포인트별 서비스 함수입니다. `signal?: AbortSignal`을 받아 TanStack Query의 취소 신호를 그대로 전달합니다.
3. `src/hooks/*.ts`: `useQuery`를 감싼 훅입니다.
   - `useFallbackQuery`(`use-fallback-query.ts`): 실패하면 `fallbackData`를 쓰고 `isFallback: true`를 줍니다. `useUsers`, `useDashboardSummary`가 씁니다.
   - `useHealthCheck`: 샘플로 대체하지 않습니다. 연결 실패가 그대로 보여야 하기 때문입니다.
4. `src/components/features/*`: 훅을 사용해 화면을 그립니다. 컴포넌트에서 `fetch`를 직접 호출하지 않습니다.

백엔드 응답은 Spring Boot의 `ApiResponse`(`{ success, data, error: { code, message } }`)와 같아야 하며, 프론트 타입(`src/types/api.ts`)도 이 형식을 따릅니다.

### 전역 Provider

- `components/providers/providers.tsx`가 Theme, `QueryClientProvider`, `TooltipProvider`, `Toaster`를 묶습니다.
- QueryClient는 브라우저에서 한 번만 만들고 서버에서는 요청마다 새로 만듭니다(`environmentManager.isServer()`). 기본값은 `staleTime` 60초, `retry: 1`입니다.

### 컴포넌트 계층

`L0 기반(providers) → L1 ui → L2 common → L3 layout → L4 features → L5 page`

위 계층만 아래 계층을 import합니다. `ui`는 `common`과 `features`를 모르고, `common`은 `User` 같은 도메인 타입을 모릅니다. 자세한 내용은 `docs/components.md`에 있습니다.

### 사이드바와 헤더

- 사이드바는 shadcn `Sidebar`(`collapsible="icon"`)입니다. 모바일 시트, 접기 상태, ⌘B 단축키를 라이브러리가 처리합니다. 고정 위치는 `className="top-14 h-[calc(100svh-3.5rem)]"`로 헤더 아래에 맞춥니다.
- `useIsMobile`(`src/hooks/use-mobile.ts`)은 shadcn Sidebar가 쓰는 훅이며 `usehooks-ts`의 `useMediaQuery`로 구현되어 있습니다.
- 헤더의 `MobileNav`는 lg(1024px) 미만에서 헤더 메뉴와 사이드바 메뉴를 함께 보여 줍니다.

### 메뉴와 이름

- 사이트 이름과 메뉴는 `src/config/site.ts`의 `siteConfig`에서 관리합니다. `navItems`는 헤더, `sidebarGroups`는 사이드바, 모바일 시트, 브레드크럼에 쓰입니다.
- 로고는 `components/common/logo.tsx`입니다. 현재는 임시 SVG 마크이고, 교체할 때 이 파일의 `LogoMark`만 바꾸면 됩니다.

## 상태와 폼

- 전역 상태는 Zustand를 씁니다 (`src/store/counter-store.ts`가 예시). `persist`는 SSR hydration 불일치를 피하려고 쓰지 않습니다.
- 폼은 React Hook Form과 Zod를 씁니다. 검증 스키마는 `src/lib/validations/`에 두고, Select·Checkbox·Switch는 `Controller`로 연결합니다 (`settings-form.tsx`가 예시).
- 유틸 훅은 `usehooks-ts`로 통일했습니다. SSR이 있는 화면에서는 `initializeWithValue: false`를 씁니다.
- 테이블 검색은 `useDebounceValue`로 디바운스합니다. 정렬과 페이지 나누기는 TanStack Table이 맡습니다.

## 환경 변수

- `NEXT_PUBLIC_API_BASE_URL`만 사용합니다. `NEXT_PUBLIC_` 접두사 때문에 클라이언트 번들에 포함되므로, 비밀값은 넣지 않습니다.
- `src/lib/env.ts`가 이 값을 읽습니다. 직접 `process.env`를 읽는 코드를 여러 곳에 만들지 말고 `env` 객체를 사용하세요.
