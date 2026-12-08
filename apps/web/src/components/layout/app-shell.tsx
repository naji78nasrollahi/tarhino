"use client";

import type { HealthCheckResponse } from "@tarhino/shared";
import {
  ArrowUpIcon,
  MenuIcon,
  PanelLeftIcon,
  PlusIcon,
  SparklesIcon,
  SquarePenIcon,
} from "lucide-react";
import * as React from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface AppShellProps {
  initialHealth: HealthCheckResponse | null;
}

const SAMPLE_CHIPS = [
  { label: "Mobile-first UI", prompt: "Explore mobile-first layout tokens" },
  { label: "shadcn/ui Kit", prompt: "Inspect ChatGPT-style component radii" },
  { label: "NestJS + Prisma", prompt: "Check backend API & database status" },
];

function SidebarNavContent({
  health,
  onNewAction,
}: {
  health: HealthCheckResponse | null;
  onNewAction: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-13 items-center justify-between px-3">
        <span className="px-2 text-sm font-semibold tracking-tight">Tarhino</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="New workspace item"
          onClick={onNewAction}
          className="rounded-full"
        >
          <SquarePenIcon className="size-[18px]" />
        </Button>
      </div>

      <div className="px-2.5 pb-2">
        <Button
          type="button"
          variant="ghost"
          onClick={onNewAction}
          className="h-10 w-full justify-start gap-2.5 rounded-xl px-3 text-sm font-medium"
        >
          <SparklesIcon className="text-muted-foreground size-4" />
          <span>New Session</span>
        </Button>
      </div>

      <Separator className="bg-sidebar-border" />

      <ScrollArea className="flex-1 px-2.5 py-3">
        <div className="space-y-1">
          <p className="text-muted-foreground px-3 pb-1.5 text-[11px] font-medium tracking-wider uppercase">
            Workspace
          </p>
          <button
            type="button"
            className="bg-sidebar-accent text-sidebar-accent-foreground flex h-10 w-full items-center rounded-xl px-3 text-left text-sm font-medium transition-colors"
          >
            Foundation Ready
          </button>
        </div>
      </ScrollArea>

      <div className="border-sidebar-border pb-safe border-t p-3">
        <div className="text-muted-foreground flex items-center justify-between rounded-xl px-2 py-1.5 text-xs">
          <span>API Status</span>
          <Badge variant={health?.status === "ok" ? "secondary" : "outline"}>
            <span
              className={cn(
                "size-1.5 rounded-full",
                health?.status === "ok" ? "bg-emerald-500" : "bg-amber-500",
              )}
            />
            {health ? health.status : "offline"}
          </Badge>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ initialHealth }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = React.useState(true);
  const [draft, setDraft] = React.useState("");

  const handleReset = () => {
    setDraft("");
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-background text-foreground flex h-dvh w-full overflow-hidden">
      {/* Desktop collapsible sidebar (260px like ChatGPT) */}
      <aside
        className={cn(
          "border-sidebar-border bg-sidebar hidden shrink-0 overflow-hidden border-r transition-[width] duration-200 md:block",
          desktopSidebarOpen ? "w-[260px]" : "w-0 border-r-0",
        )}
      >
        <div className="h-full w-[260px]">
          <SidebarNavContent health={initialHealth} onNewAction={handleReset} />
        </div>
      </aside>

      {/* Main Mobile-First Viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar (52px height, mobile-first touch targets) */}
        <header className="pt-safe flex h-13 shrink-0 items-center justify-between px-3 md:px-4">
          <div className="flex items-center gap-1.5">
            {/* Mobile Sheet Drawer */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                  className="rounded-full md:hidden"
                >
                  <MenuIcon className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <SheetHeader className="sr-only">
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription>Tarhino workspace navigation</SheetDescription>
                </SheetHeader>
                <SidebarNavContent health={initialHealth} onNewAction={handleReset} />
              </SheetContent>
            </Sheet>

            {/* Desktop Sidebar Toggle */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Toggle sidebar"
              className="hidden rounded-full md:inline-flex"
              onClick={() => setDesktopSidebarOpen((prev) => !prev)}
            >
              <PanelLeftIcon className="size-[18px]" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="h-9 gap-1.5 rounded-xl px-2.5 text-base font-semibold tracking-tight"
            >
              <span>Tarhino</span>
              <span className="text-muted-foreground text-xs font-normal">Base</span>
            </Button>
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="New session"
              className="rounded-full md:hidden"
              onClick={handleReset}
            >
              <SquarePenIcon className="size-[18px]" />
            </Button>
          </div>
        </header>

        {/* Scrollable Content Region */}
        <main className="flex-1 overflow-y-auto px-4">
          <div className="mx-auto flex min-h-full w-full max-w-[768px] flex-col items-center justify-center py-8 text-center">
            <div className="border-border bg-card mb-5 inline-flex size-12 items-center justify-center rounded-2xl border shadow-xs">
              <SparklesIcon className="size-5" />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">
              Ready to build Tarhino
            </h1>
            <p className="text-muted-foreground mt-2 max-w-md text-sm leading-relaxed">
              Mobile-first Next.js 16.5 &amp; NestJS 12 monorepo powered by Bun, Turborepo, Prisma,
              and a ChatGPT-proportioned shadcn/ui theme.
            </p>

            {/* ChatGPT-style pill chips */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {SAMPLE_CHIPS.map((chip) => (
                <Button
                  key={chip.label}
                  type="button"
                  variant="chip"
                  size="sm"
                  className="h-9 px-3.5 text-[13px]"
                  onClick={() => setDraft(chip.prompt)}
                >
                  {chip.label}
                </Button>
              ))}
            </div>
          </div>
        </main>

        {/* Sticky Bottom ChatGPT-style Composer Shell */}
        <footer className="pb-safe shrink-0 px-3 pt-1 pb-3 sm:px-4 sm:pb-5">
          <div className="mx-auto w-full max-w-[768px]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDraft("");
              }}
              className="shadow-composer border-border bg-composer focus-within:border-ring flex flex-col rounded-[26px] border px-3.5 py-2.5 transition-colors"
            >
              <textarea
                rows={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Describe the next feature..."
                aria-label="Prompt input"
                className="text-foreground placeholder:text-muted-foreground max-h-40 min-h-[36px] w-full resize-none bg-transparent px-1.5 py-1.5 text-[16px] leading-6 focus:outline-none sm:text-[15px]"
              />

              <div className="mt-1 flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Add attachment"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <PlusIcon className="size-[18px]" />
                  </Button>
                </div>

                <Button type="submit" size="icon-sm" disabled={!draft.trim()} aria-label="Send">
                  <ArrowUpIcon className="size-4 stroke-[2.25]" />
                </Button>
              </div>
            </form>

            <p className="text-muted-foreground mt-2 text-center text-[11px]">
              Monorepo base • Next.js 16.5 • NestJS 12 • Prisma • Bun
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
