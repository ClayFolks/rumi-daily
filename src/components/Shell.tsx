import { Bookmark, Library, SunMedium } from "lucide-react";
import type { ReactNode } from "react";
import { Mark } from "@/components/Mark";
import { cn } from "@/lib/utils";

export type NavKey = "today" | "verses" | "kept";

const ITEMS: Array<{ id: NavKey; label: string; icon: typeof SunMedium }> = [
  { id: "today", label: "Today", icon: SunMedium },
  { id: "verses", label: "Verses", icon: Library },
  { id: "kept", label: "Kept", icon: Bookmark },
];

type ShellProps = {
  active: NavKey;
  onNavigate: (key: NavKey) => void;
  children: ReactNode;
};

export function Shell({ active, onNavigate, children }: ShellProps) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl">
      <header className="sticky top-0 z-20 border-b border-paper/10 bg-night/90 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Mark />
          <div>
            <p className="font-literary text-xl leading-none text-paper">Rumi Daily</p>
            <p className="mt-1 font-persian text-sm text-saffron" lang="fa" dir="rtl">
              یک بیت، هر روز
            </p>
          </div>
        </div>
      </header>
      <main className="px-4 pt-5 pb-28">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-20" aria-label="Primary">
        <div className="mx-auto grid max-w-xl grid-cols-3 border-t border-paper/10 bg-night/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const selected = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`nav-${item.id}`}
                aria-current={selected ? "page" : undefined}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-xs tracking-wide",
                  selected ? "text-saffron" : "text-paper/60",
                )}
              >
                <Icon aria-hidden="true" className="size-5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
