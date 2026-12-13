import { GlassCard } from "@/components/liquid-glass"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * Layout-matched loading chrome for route transitions.
 * Mirrors Shell (top bar + main + pager) so the page does not jump when the chunk lands.
 */
export function PageLoadingSkeleton({ variant = "lesson" }) {
  return (
    <div
      className="page-loading"
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label="در حال بارگذاری صفحه"
    >
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-2 sm:px-3 sm:pt-3">
        <GlassCard
          tint={0.42}
          blur={8}
          className="top-bar pointer-events-none mx-auto flex min-h-12 max-w-5xl items-center gap-1 rounded-[24px] px-1.5 py-1.5 sm:h-14 sm:min-h-14 sm:gap-3 sm:rounded-[28px] sm:px-4 sm:py-0"
        >
          <div className="relative z-10 flex shrink-0 items-center gap-1 sm:gap-2">
            <Skeleton className="h-9 w-14 rounded-full sm:h-10 sm:w-36" />
            <Skeleton className="h-9 w-12 rounded-full sm:h-10 sm:w-28" />
          </div>
          <div className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:items-start">
            <Skeleton className="h-3.5 w-40 max-w-[70%] sm:h-4 sm:w-56" />
            <Skeleton className="hidden h-3 w-32 sm:block" />
          </div>
          <div className="relative z-10 flex shrink-0 items-center gap-1 sm:gap-2">
            <Skeleton className="h-9 w-10 rounded-full sm:h-10 sm:w-14" />
            <Skeleton className="h-9 w-12 rounded-full sm:h-10 sm:w-20" />
          </div>
        </GlassCard>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-4">
        {variant === "home" ? <HomeBodySkeleton /> : <LessonBodySkeleton />}
      </main>

      <footer className="mx-auto mt-16 max-w-3xl px-3">
        <GlassCard tint={0.5} blur={8} className="grid gap-3 px-5 py-5 sm:grid-cols-2">
          <Skeleton className="relative z-10 h-4 w-48" />
          <Skeleton className="relative z-10 h-4 w-40" />
          <Skeleton className="relative z-10 h-4 w-36" />
          <Skeleton className="relative z-10 h-4 w-52" />
        </GlassCard>
      </footer>

      <nav className="pager" aria-hidden="true">
        <GlassCard
          tint={0.48}
          blur={8}
          className="pointer-events-none mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-3 py-2"
        >
          <Skeleton className="relative z-10 h-10 w-20 rounded-full" />
          <div className="relative z-10 flex min-w-0 flex-col items-center gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-36" />
            <Skeleton className="h-3 w-44" />
          </div>
          <Skeleton className="relative z-10 h-10 w-20 rounded-full" />
        </GlassCard>
      </nav>

      <span className="sr-only">در حال بارگذاری صفحه…</span>
    </div>
  )
}

function LessonBodySkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Skeleton className="size-8 rounded-xl" />
        <Skeleton className="h-8 w-48 sm:w-64" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[94%]" />
        <Skeleton className="h-4 w-[88%]" />
        <Skeleton className="h-4 w-[72%]" />
      </div>
      <GlassCard tint={0.5} blur={6} className="mt-1 p-4">
        <div className="relative z-10 mx-auto h-56 w-full max-w-lg">
          <Skeleton className="absolute left-1/2 top-2 size-12 -translate-x-1/2 rounded-full" />
          <Skeleton className="absolute left-[28%] top-[34%] size-11 rounded-full" />
          <Skeleton className="absolute right-[28%] top-[34%] size-11 rounded-full" />
          <Skeleton className="absolute left-[14%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute left-[38%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute right-[14%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute right-[38%] bottom-6 size-10 rounded-full" />
        </div>
        <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-2">
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-20 rounded-full" />
        </div>
      </GlassCard>
      <GlassCard tint={0.5} blur={6} className="p-4">
        <Skeleton className="relative z-10 mb-3 h-4 w-28" />
        <div className="relative z-10 flex flex-col gap-2">
          <Skeleton className="h-3 w-[92%]" />
          <Skeleton className="h-3 w-[80%]" />
          <Skeleton className="h-3 w-[86%]" />
          <Skeleton className="h-3 w-[70%]" />
        </div>
      </GlassCard>
    </div>
  )
}

function HomeBodySkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4 py-4">
        <Skeleton className="size-16 shrink-0 rounded-2xl sm:size-20" />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Skeleton className="h-3.5 w-48" />
          <Skeleton className="h-7 w-56 sm:w-72" />
          <Skeleton className="h-5 w-40" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[96%]" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[78%]" />
      </div>
      <GlassCard tint={0.55} blur={6} className="overflow-hidden p-0">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="relative z-10 grid gap-2 border-b border-white/40 px-4 py-3 last:border-b-0 sm:grid-cols-[7rem_1fr]">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-40 sm:w-56" />
          </div>
        ))}
      </GlassCard>
      <GlassCard tint={0.55} blur={6} className="p-5">
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="size-14 rounded-full" />
        </div>
        <div className="relative z-10 mt-4 flex flex-col gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[92%]" />
          <Skeleton className="h-4 w-[84%]" />
        </div>
        <div className="relative z-10 mt-5 flex flex-wrap gap-2">
          <Skeleton className="h-11 w-36 rounded-full" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
      </GlassCard>
      <div className="flex flex-col gap-2">
        <Skeleton className="mb-2 h-6 w-36" />
        {[0, 1, 2, 3, 4].map((i) => (
          <GlassCard key={i} tint={0.5} blur={5} className="rounded-[24px] p-0">
            <div className="relative z-10 flex items-start gap-3 px-4 py-3">
              <Skeleton className="mt-1 h-4 w-6 shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
                <Skeleton className="h-3.5 w-[88%]" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
