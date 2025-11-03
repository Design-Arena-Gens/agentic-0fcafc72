import clsx from "clsx";
import type { ReactNode } from "react";

export function MobileShell({
  children,
  background = "from-slate-900 via-slate-950 to-black"
}: {
  children: ReactNode;
  background?: string;
}) {
  return (
    <div className="min-h-screen bg-slate-950 py-10">
      <div className="mx-auto flex h-[720px] w-[360px] flex-col rounded-[3rem] border border-slate-800 bg-slate-950 shadow-[0_40px_120px_rgba(15,23,42,0.6)]">
        <div className="relative flex-1 overflow-hidden rounded-[3rem]">
          <div className={clsx("absolute inset-0 bg-gradient-to-br", background)} />
          <div className="relative flex h-full flex-col">{children}</div>
        </div>
      </div>
    </div>
  );
}
