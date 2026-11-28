# side_project

Next.js App Router 기반 웹 개발 스타터 킷입니다. 레이아웃(헤더·사이드바·푸터), 대시보드, 테이블·리스트, 폼 검증, 전역 상태, 백엔드 API 연동 예제가 포함되어 있습니다. 백엔드가 꺼져 있어도 모든 화면이 샘플 데이터로 동작합니다.

## 기술 스택

| 기술 | 용도 |
|---|---|
| Next.js 16 (App Router, Turbopack) | 라우팅, 정적 생성 |
| TypeScript | 타입 |
| Tailwind CSS v4 | 스타일 (`@tailwindcss/postcss`, `tailwind.config` 없음) |
| shadcn/ui (`radix-nova`) | UI 컴포넌트 (`src/components/ui`) |
| lucide-react | 아이콘 |
| TanStack Query v5 | 서버 데이터 조회·캐시·재시도 |
| TanStack Table v8 | 테이블 정렬·필터·페이지네이션 |
| usehooks-ts | 디바운스, 미디어 쿼리, localStorage 훅 |
| React Hook Form + Zod | 폼 검증 |
| Zustand | 전역 상태 |
| next-themes | 다크 모드 |
| Recharts (shadcn chart) | 차트 |

## 시작하기

요구 사항: Node.js 20.9 이상

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

백엔드 주소는 기본값 `http://localhost:8088`을 씁니다. 다른 주소를 쓰려면 `.env.local`에 설정합니다.

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8088
```

## 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 (타입 검사 포함) |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

## 화면 구성

| 주소 | 셸 | 내용 |
|---|---|---|
| `/` | 공개 (헤더·푸터) | 소개, 기능 카드, 빠른 시작 |
| `/dashboard` | 앱 (사이드바) | 통계 카드, 주간 방문자 차트, 최근 활동 |
| `/examples` | 앱 | 예제 목록 |
| `/examples/showcase` | 앱 | shadcn 컴포넌트 모음 |
| `/examples/form` | 앱 | 문의 폼, 설정 폼 (Select·Checkbox·Switch) |
| `/examples/table` | 앱 | 사용자 표: 검색, 정렬, 페이지네이션, 행 메뉴 |
| `/examples/list` | 앱 | 상태 탭 필터, 카드 목록, 페이지네이션 |
| `/examples/store` | 앱 | Zustand 카운터 |
| `/examples/api` | 앱 | 백엔드 헬스체크와 재시도 |

홈(`page.tsx`)은 `PublicShell`(헤더·푸터, 사이드바 없음)을 직접 씁니다. 사이드바 셸은 `dashboard/layout.tsx`에 있습니다.

## 폴더 구조

```
src/
├─ app/
│  ├─ layout.tsx              # html/body + Providers만 둔다
│  ├─ icon.svg                # 파비콘 (임시 로고)
│  ├─ loading.tsx / error.tsx / not-found.tsx
│  ├─ page.tsx                # 홈 (PublicShell: 헤더·푸터)
│  └─ dashboard/              # 사이드바 셸(layout.tsx) + 대시보드 페이지
├─ components/
│  ├─ providers/              # Theme, Query, Tooltip, Toaster
│  ├─ ui/                     # shadcn/ui 원자 컴포넌트
│  ├─ common/                 # 도메인 무관 조합 (Logo, PageHeader, DataPagination, StatCard …)
│  ├─ layout/                 # 셸과 레이아웃 (SiteHeader, AppSidebar, AppTopbar, Container …)
│  └─ features/               # 도메인이 들어간 화면 조각 (UsersTable, DashboardOverview …)
├─ hooks/                     # TanStack Query 기반 데이터 훅, use-mobile
├─ lib/
│  ├─ api/                    # apiRequest(client), ApiError, 서비스 함수
│  ├─ mock/                   # 백엔드 미연결 시 샘플 데이터
│  ├─ validations/            # Zod 스키마
│  └─ env.ts, utils.ts
├─ store/                     # Zustand 스토어
├─ types/                     # ApiResponse, User, DashboardSummary
└─ config/site.ts             # 사이트 이름, 헤더 메뉴, 사이드바 메뉴
```

컴포넌트 계층 규칙과 라이브러리 선택 이유는 `docs/components.md`를 참고하세요.

## 주요 규칙

- **이름과 메뉴**: 사이트 이름은 `src/config/site.ts`의 `siteConfig.name`에서 한 번만 바꾸면 됩니다. 헤더 메뉴는 `navItems`, 사이드바는 `sidebarGroups`에 추가합니다.
- **페이지 틀**: 페이지는 `PageContainer`로 감쌉니다. `<main>`은 셸(`PublicShell`, `SidebarInset`)이 이미 제공하므로 페이지 안에서 다시 쓰지 않습니다.
- **API 호출 계층**: 컴포넌트에서 `fetch`를 직접 쓰지 않습니다. `lib/api`에 서비스 함수를 만들고, `hooks/`에서 `useQuery`로 감싸 컴포넌트에서 사용합니다.
- **샘플 데이터 대체**: 목록과 대시보드 훅은 `useFallbackQuery`로 실패 시 `lib/mock` 데이터를 씁니다. 헬스체크는 대체하지 않고 실패를 그대로 보여 줍니다.
- **응답 형식**: 백엔드 응답은 `ApiResponse<T>`(`{ success, data, error }`)입니다. `apiRequest<T>`가 `data`만 꺼내며, 실패 시 `ApiError`를 던집니다. 요청은 10초 뒤 시간 초과로 끝납니다.
- **환경 변수**: `NEXT_PUBLIC_API_BASE_URL`은 클라이언트 번들에 포함되므로 비밀값을 넣지 마세요.
- **Tailwind CSS v4**: 설정은 `src/app/globals.css`의 `@theme`에서 합니다. `tailwind.config.*`를 만들지 마세요.
- **shadcn/ui 컴포넌트 추가**: `npx shadcn@latest add <component>`

## 백엔드 연동

1. 백엔드를 `http://localhost:8088`에서 실행합니다. 주소가 다르면 `.env.local`에 `NEXT_PUBLIC_API_BASE_URL`을 설정합니다.
2. 백엔드는 `ApiResponse` 형식으로 응답해야 합니다.
   ```json
   { "success": true, "data": { "status": "UP" }, "error": null }
   ```
   실패 시 `"success": false`와 `"error": { "code": "...", "message": "..." }`를 보냅니다.
3. 사용하는 엔드포인트는 `GET /api/v1/health`, `GET /api/v1/users`, `GET /api/v1/dashboard/summary`입니다. 실서버는 `/api/v1` 접두사를 쓰며, 사용자 응답에는 `role`, `status`가 없을 수 있어 선택 필드로 두었습니다. `dashboard/summary`는 아직 실서버에 없어서 샘플 데이터가 표시됩니다.
4. CORS 설정에 프론트엔드 주소(`http://localhost:3000`)를 허용하세요.
5. 백엔드가 없으면 목록과 대시보드는 샘플 데이터와 "샘플 데이터" 배지, "다시 시도" 버튼을 보여 주고, `/examples/api`는 연결 오류를 보여 줍니다.

## 새 페이지 추가

1. `src/app/<경로>/page.tsx`를 만들고 `PageContainer`와 `PageHeader`로 틀을 잡습니다. 사이드바 셸이 필요하면 `dashboard/layout.tsx`를 참고해 `src/app/<경로>/layout.tsx`도 만듭니다.
2. 상호작용이 필요하면 `"use client"` 컴포넌트를 `components/features/`에 만들고 페이지에서 불러옵니다.
3. 메뉴에 노출하려면 `src/config/site.ts`의 `sidebarGroups`에 항목을 추가합니다.
4. 사이드바 없는 공개 페이지라면 페이지 안에서 `PublicShell`로 감쌉니다.
