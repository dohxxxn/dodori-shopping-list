"use client";

import { useState } from "react";
import { drafts, type Draft } from "./registry";

function Phone({ draft }: { draft: Draft }) {
  const { Component } = draft;
  return (
    <div className="relative h-[812px] w-[390px] shrink-0 overflow-hidden rounded-[52px] border-[10px] border-[#2B2733] bg-white shadow-[0_30px_60px_-30px_rgba(43,39,51,.6)] max-[440px]:h-[680px] max-[440px]:w-full max-[440px]:rounded-[28px] max-[440px]:border-[6px]">
      {/* 상태 표시줄 + 다이내믹 아일랜드 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-7 text-[14px] font-semibold text-black/70">
        <span>9:41</span>
        <span className="absolute left-1/2 top-2.5 h-7 w-28 -translate-x-1/2 rounded-full bg-[#2B2733]" />
        <span>●●●</span>
      </div>
      <div className="h-full">
        <Component />
      </div>
      <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 h-1.5 w-32 -translate-x-1/2 rounded-full bg-black/30" />
    </div>
  );
}

function Palette({ draft, compact }: { draft: Draft; compact?: boolean }) {
  return (
    <ul className={compact ? "flex gap-1" : "grid grid-cols-2 gap-2"}>
      {draft.palette.map((p) => (
        <li key={p.hex + p.name} className="flex items-center gap-2" title={`${p.name} ${p.hex}`}>
          <span className={`${compact ? "h-6 w-6" : "h-8 w-8"} shrink-0 rounded-full border border-black/10`} style={{ background: p.hex }} />
          {!compact && (
            <span className="text-[13px] leading-tight">
              {p.name}
              <br />
              <code className="text-[12px] text-[#6F6880]">{p.hex}</code>
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function DesignsPage() {
  const [view, setView] = useState<"all" | string>("all");
  const [showOld, setShowOld] = useState(false);
  const shown = drafts.filter((d) => !!d.old === showOld);
  const current = shown.find((d) => d.id === view);

  return (
    <div className="min-h-screen bg-[#EEEDF3] text-[#2B2733]">
      <header className="sticky top-0 z-30 border-b border-black/5 bg-[#EEEDF3]/90 px-6 py-4 backdrop-blur">
        <h1 className="text-[22px] font-bold">쇼핑 리스트 디자인 시안</h1>
        <p className="text-[14px] text-[#6F6880]">모든 시안은 같은 데이터예요. 체크·접기·추가를 눌러서 직접 만져 보세요.</p>
        <nav className="mt-3 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => {
              setShowOld((v) => !v);
              setView("all");
            }}
            className="min-h-11 shrink-0 rounded-full border-2 border-dashed border-[#2B2733]/30 px-4 text-[15px]"
          >
            {showOld ? "← 새 시안으로" : "이전 시안 보기"}
          </button>
          {[{ id: "all", name: showOld ? "이전 시안 전체" : "모두 보기", palette: [] as Draft["palette"] }, ...shown].map((d) => (
            <button
              key={d.id}
              onClick={() => setView(d.id)}
              className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-[15px] transition-colors ${
                view === d.id ? "bg-[#2B2733] text-white" : "bg-white hover:bg-white/70"
              }`}
            >
              {d.palette.length > 0 && (
                <span className="flex -space-x-1">
                  {d.palette.slice(1, 4).map((p) => (
                    <span key={p.hex} className="h-3.5 w-3.5 rounded-full ring-2 ring-white" style={{ background: p.hex }} />
                  ))}
                </span>
              )}
              {d.name}
            </button>
          ))}
        </nav>
      </header>

      {view === "all" || !current ? (
        <main className="flex snap-x snap-mandatory gap-10 overflow-x-auto px-6 py-8">
          {shown.map((d) => (
            <figure key={d.id} className="flex w-[390px] shrink-0 flex-col gap-3 max-[440px]:w-[calc(100vw-48px)] max-[440px]:snap-center">
              <Phone draft={d} />
              <figcaption className="space-y-2 px-1">
                <button onClick={() => setView(d.id)} className="text-left text-[18px] font-bold hover:underline">
                  {d.name}
                </button>
                <p className="text-[14px] leading-relaxed text-[#4E4860]">{d.concept}</p>
                <Palette draft={d} compact />
              </figcaption>
            </figure>
          ))}
        </main>
      ) : (
        <main className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 py-8 max-[440px]:px-3 max-[440px]:py-4 md:flex-row md:items-start md:justify-center">
          <Phone key={current.id} draft={current} />
          <aside className="w-full max-w-sm space-y-5">
            <div>
              <h2 className="text-[26px] font-bold">{current.name}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#4E4860]">{current.concept}</p>
            </div>
            <ul className="space-y-1 text-[14px]">
              {current.details.map((t) => (
                <li key={t}>{t}</li>
              ))}
              <li>폰트: {current.font}</li>
            </ul>
            <Palette draft={current} />
          </aside>
        </main>
      )}
    </div>
  );
}
