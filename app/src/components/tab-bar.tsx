"use client";

import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import clsx from "clsx";

interface TabBarItem {
  id: string;
  label: string;
  icon: ReactNode;
}

interface TabBarProps extends ComponentPropsWithoutRef<"nav"> {
  items: readonly TabBarItem[];
  activeId: string;
  onTabChange: (id: string) => void;
}

export function TabBar({ items, activeId, onTabChange, className, ...props }: TabBarProps) {
  return (
    <nav
      className={clsx(
        "grid grid-cols-4 gap-2 rounded-3xl bg-slate-900/70 p-2 text-xs text-slate-300 backdrop-blur",
        className
      )}
      {...props}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={clsx(
              "flex flex-col items-center gap-1 rounded-2xl px-2 py-2 transition-all",
              isActive
                ? "bg-primary-500/90 text-white shadow-[0_8px_20px_rgba(47,130,255,0.4)]"
                : "hover:bg-slate-800/80"
            )}
          >
            <span className="text-lg" aria-hidden>
              {item.icon}
            </span>
            <span className="text-[11px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
