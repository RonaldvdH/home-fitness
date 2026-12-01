/**
 * Reusable accessible segmented pill toggle following shadcn + Base UI conventions
 * (`cn()`, `data-slot`, `data-state`, `role="group"`, `aria-pressed`).
 */

function joinClasses(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  testId?: string;
}

export interface SegmentedControlProps<T extends string> {
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: 'xs' | 'sm';
  fullWidth?: boolean;
  className?: string;
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  size = 'sm',
  fullWidth = false,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-slot="segmented-control"
      data-full-width={fullWidth ? 'true' : undefined}
      style={
        fullWidth
          ? { gridTemplateColumns: `repeat(${Math.max(1, options.length)}, minmax(0, 1fr))` }
          : undefined
      }
      class={joinClasses(
        'items-center rounded-xl bg-slate-950/85 border border-slate-800 p-0.5',
        fullWidth ? 'grid w-full gap-1' : 'inline-flex gap-0.5',
        size === 'xs' ? 'text-[11px]' : 'text-xs gap-1',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            data-slot="segmented-control-item"
            data-state={active ? 'active' : 'inactive'}
            data-testid={opt.testId}
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            class={joinClasses(
              'rounded-lg font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60',
              fullWidth && 'w-full min-w-0 text-center truncate',
              size === 'xs'
                ? joinClasses(
                    'px-2 font-bold tracking-wide border',
                    fullWidth ? 'py-1.5' : 'py-0.5',
                  )
                : joinClasses('px-3 sm:px-2.5', fullWidth ? 'py-1.5' : 'py-1'),
              active
                ? size === 'xs'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-emerald-400'
                : size === 'xs'
                  ? 'text-slate-400 hover:text-white border-transparent'
                  : 'text-slate-400 hover:text-white',
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
