// src/components/common/index.tsx

// ─── LoadingSpinner ───────────────────────────────────────────
export function LoadingSpinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
      <div className="h-8 w-8 rounded-full border-2 border-violet-200 border-t-violet-600 animate-spin" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

// ─── ErrorState ──────────────────────────────────────────────
export function ErrorState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 p-10 text-center">
      <p className="text-base font-semibold text-red-700">
        Something went wrong
      </p>
      <p className="text-sm text-red-500 max-w-sm">{message}</p>
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────
export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed py-20 text-center">
      <p className="text-base font-semibold text-muted-foreground">{title}</p>
      {description && (
        <p className="text-sm text-muted-foreground max-w-xs">{description}</p>
      )}
    </div>
  );
}
