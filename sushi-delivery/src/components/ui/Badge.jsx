import { cn } from "@/lib/utils/format";

const TONE = {
  neutral: "bg-[var(--color-paper-3)] text-[var(--color-ink-muted)] border border-[var(--color-rule)]",
  accent:  "bg-[var(--color-accent-soft)] text-[var(--color-accent-hot)] border border-[var(--color-accent)/0.4]",
  cyber:   "bg-[var(--color-cyber-soft)] text-[var(--color-cyber)] border border-[var(--color-cyber)/0.4]",
  outline: "bg-transparent text-[var(--color-ink-muted)] border border-[var(--color-rule)]",
};

export function Badge({ tone = "neutral", className, children, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
        "font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.08em]",
        TONE[tone],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

export default Badge;
