import { cn } from "@/lib/utils";

export function Badge({ tone = "tech", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset",
        tone === "tech" && "bg-slate-50 text-slate-600 ring-slate-200 dark:bg-slate-800/60 dark:text-slate-300 dark:ring-slate-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
