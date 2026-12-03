"use client";

import { LIST_TITLE, progress, sortItems, useDummyList } from "../../data";
import { Butterfly } from "@/components/deco";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, b, border, catColors, catInk } from "./shared";

// B-2 흰 종이 + 색 리본: 카드 없이 흰 종이 그대로. 장소 이름은 색 리본, 물건은 점선 줄 위에 놓인다.
function Square({ on, color }: { on: boolean; color: string }) {
  return (
    <span
      className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] transition-all duration-200"
      style={{ border, background: on ? color : b.paper, transform: on ? "rotate(-8deg)" : "none" }}
    >
      {on && (
        <svg viewBox="0 0 16 16" className="h-4 w-4 animate-[pop_.25s_ease-out]">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke={color === b.yellow ? b.line : b.paper} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export default function B2Ribbons() {
  const { categories, toggle, toggleCollapse, addItem, target, setTarget } = useDummyList();
  const left = categories.reduce((n, c) => n + c.items.length - progress(c).done, 0);

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} sub={`아직 ${left}개 남았어요`} />
        <div className="mt-3 px-5">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            const color = catColors[idx % catColors.length];
            return (
              <section key={cat.id} className="pt-4">
                <button
                  onClick={() => toggleCollapse(cat.id)}
                  className="flex min-h-12 w-full items-center gap-2 rounded-full pl-2 pr-4 text-left"
                  style={{ background: color, color: catInk[idx % catInk.length], border }}
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white" style={{ border }}>
                    <Butterfly color={color} size={24} />
                  </span>
                  <span className="flex-1 text-[22px]">{cat.name}</span>
                  <span className="text-[17px]">
                    {p.done}/{p.total}
                  </span>
                  <span className="text-[14px] transition-transform" style={{ transform: cat.collapsed ? "rotate(-90deg)" : "none" }}>
                    ▼
                  </span>
                </button>
                {!cat.collapsed && (
                  <ul className="px-1">
                    {sortItems(cat.items).map((it) => (
                      <li key={it.id} className="border-b-[2.5px] border-dashed last:border-b-0" style={{ borderColor: "#D9D4CE" }}>
                        <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-13 w-full items-center gap-3 text-left text-[19px]">
                          <Square on={it.checked} color={color} />
                          <span className={it.checked ? "line-through decoration-[3px] opacity-40" : ""}>{it.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} variant="select" />
    </div>
  );
}
