import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AlertCircle, Info } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { PageContainer } from "@/components/layout/page-container";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export const metadata: Metadata = {
  title: "컴포넌트 쇼케이스",
};

// 쇼케이스의 각 구역을 제목과 함께 묶는 작은 래퍼
function ShowcaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function ShowcasePage() {
  return (
    <PageContainer size="md" className="space-y-12">
      <PageHeader
        title="컴포넌트 쇼케이스"
        description="src/components/ui에 있는 shadcn/ui 컴포넌트를 한곳에서 확인합니다. 필요한 것만 골라 쓰면 됩니다."
      />

      <ShowcaseSection title="Button">
        <div className="flex flex-wrap gap-3">
          <Button>기본</Button>
          <Button variant="secondary">보조</Button>
          <Button variant="outline">외곽선</Button>
          <Button variant="ghost">고스트</Button>
          <Button variant="destructive">삭제</Button>
          <Button size="sm">작게</Button>
          <Button size="lg">크게</Button>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Badge · Avatar">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="outline">외곽선</Badge>
          <Badge variant="destructive">오류</Badge>
          <Avatar>
            <AvatarFallback>홍</AvatarFallback>
          </Avatar>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="입력 요소">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="show-input">텍스트</Label>
            <Input id="show-input" placeholder="입력하세요" />
          </div>
          <div className="space-y-2">
            <Label>선택</Label>
            <Select defaultValue="one">
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="one">옵션 1</SelectItem>
                <SelectItem value="two">옵션 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="show-textarea">여러 줄</Label>
            <Textarea id="show-textarea" rows={3} placeholder="내용을 입력하세요" />
          </div>
          <div className="flex items-center gap-3">
            <Checkbox id="show-check" defaultChecked />
            <Label htmlFor="show-check">체크박스</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="show-switch" />
            <Label htmlFor="show-switch">스위치</Label>
          </div>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Tabs · Card">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="detail">상세</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="pt-4">
            <Card>
              <CardHeader>
                <CardTitle>개요 탭</CardTitle>
                <CardDescription>탭을 눌러 내용을 바꿉니다.</CardDescription>
              </CardHeader>
            </Card>
          </TabsContent>
          <TabsContent value="detail" className="pt-4">
            <Card>
              <CardContent className="pt-6 text-sm text-muted-foreground">
                상세 내용은 이 영역에 들어갑니다.
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </ShowcaseSection>

      <ShowcaseSection title="Dialog · Sheet · Dropdown · Tooltip">
        <div className="flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">대화상자 열기</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>확인</DialogTitle>
                <DialogDescription>이 작업을 계속할까요?</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button>확인</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">시트 열기</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>시트</SheetTitle>
                <SheetDescription>화면 가장자리에서 열리는 패널입니다.</SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">메뉴</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>작업</DropdownMenuLabel>
              <DropdownMenuItem>항목 1</DropdownMenuItem>
              <DropdownMenuItem>항목 2</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="도움말">
                <Info />
              </Button>
            </TooltipTrigger>
            <TooltipContent>도움말 툴팁</TooltipContent>
          </Tooltip>
        </div>
      </ShowcaseSection>

      <ShowcaseSection title="Alert · Skeleton">
        <div className="space-y-4">
          <Alert>
            <Info />
            <AlertTitle>안내</AlertTitle>
            <AlertDescription>일반 안내 메시지입니다.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle />
            <AlertTitle>오류</AlertTitle>
            <AlertDescription>문제가 발생했을 때 사용하는 메시지입니다.</AlertDescription>
          </Alert>
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </ShowcaseSection>
    </PageContainer>
  );
}
