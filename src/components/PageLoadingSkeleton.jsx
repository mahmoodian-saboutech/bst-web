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
        <div className="top-bar pointer-events-auto mx-auto flex min-h-12 max-w-5xl items-center gap-1 rounded-[24px] border border-white/40 bg-white/35 px-1.5 py-1.5 backdrop-blur-md sm:h-14 sm:min-h-14 sm:gap-3 sm:rounded-[28px] sm:px-4 sm:py-0">
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Skeleton className="h-9 w-14 rounded-full sm:h-10 sm:w-36" />
            <Skeleton className="h-9 w-12 rounded-full sm:h-10 sm:w-28" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:items-start">
            <Skeleton className="h-3.5 w-40 max-w-[70%] sm:h-4 sm:w-56" />
            <Skeleton className="hidden h-3 w-32 sm:block" />
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Skeleton className="h-9 w-10 rounded-full sm:h-10 sm:w-14" />
            <Skeleton className="h-9 w-12 rounded-full sm:h-10 sm:w-20" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-4">
        {variant === "home" ? <HomeBodySkeleton /> : <LessonBodySkeleton />}
      </main>

      <footer className="mx-auto mt-16 max-w-3xl px-3">
        <div className="grid gap-3 rounded-[28px] border border-white/40 bg-white/40 px-5 py-5 backdrop-blur-md sm:grid-cols-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-4 w-52" />
        </div>
      </footer>

      <nav className="pager" aria-hidden="true">
        <div className="pointer-events-none mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[28px] border border-white/40 bg-white/40 px-3 py-2 backdrop-blur-md">
          <Skeleton className="h-10 w-20 rounded-full" />
          <div className="flex min-w-0 flex-col items-center gap-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-36" />
            <Skeleton className="h-3 w-44" />
          </div>
          <Skeleton className="h-10 w-20 rounded-full" />
        </div>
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
      <div className="mt-1 rounded-[28px] border border-white/50 bg-white/45 p-4 backdrop-blur-sm">
        <div className="relative mx-auto h-56 w-full max-w-lg">
          <Skeleton className="absolute left-1/2 top-2 size-12 -translate-x-1/2 rounded-full" />
          <Skeleton className="absolute left-[28%] top-[34%] size-11 rounded-full" />
          <Skeleton className="absolute right-[28%] top-[34%] size-11 rounded-full" />
          <Skeleton className="absolute left-[14%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute left-[38%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute right-[14%] bottom-6 size-10 rounded-full" />
          <Skeleton className="absolute right-[38%] bottom-6 size-10 rounded-full" />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Skeleton className="h-10 w-24 rounded-full" />
          <Skeleton className="h-10 w-28 rounded-full" />
          <Skeleton className="h-10 w-20 rounded-full" />
        </div>
      </div>
      <div className="rounded-[28px] border border-white/50 bg-white/45 p-4 backdrop-blur-sm">
        <Skeleton className="mb-3 h-4 w-28" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-[92%]" />
          <Skeleton className="h-3 w-[80%]" />
          <Skeleton className="h-3 w-[86%]" />
          <Skeleton className="h-3 w-[70%]" />
        </div>
      </div>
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
      <div className="overflow-hidden rounded-[28px] border border-white/50 bg-white/55 backdrop-blur-sm">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="grid gap-2 border-b border-white/40 px-4 py-3 last:border-b-0 sm:grid-cols-[7rem_1fr]">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-40 sm:w-56" />
          </div>
        ))}
      </div>
      <div className="rounded-[28px] border border-white/50 bg-white/55 p-5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="size-14 rounded-full" />
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[92%]" />
          <Skeleton className="h-4 w-[84%]" />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Skeleton className="h-11 w-36 rounded-full" />
          <Skeleton className="h-11 w-40 rounded-full" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="mb-2 h-6 w-36" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-[24px] border border-white/50 bg-white/55 px-4 py-3 backdrop-blur-sm"
          >
            <Skeleton className="mt-1 h-4 w-6 shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <Skeleton className="h-3.5 w-[88%]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
