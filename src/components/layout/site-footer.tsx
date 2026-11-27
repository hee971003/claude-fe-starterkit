import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <p>
          &copy; {siteConfig.name}. All rights reserved.
        </p>
        <p>Next.js 16 · Tailwind CSS v4 · shadcn/ui</p>
      </div>
    </footer>
  );
}
