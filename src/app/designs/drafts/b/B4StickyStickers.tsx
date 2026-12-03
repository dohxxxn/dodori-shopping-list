"use client";

import { LIST_TITLE, progress, sortItems, useDummyList } from "../../data";
import { Tulip } from "@/components/deco";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, b, border, catColors, catInk } from "./shared";

// B-4 스티커 머리표: 스크롤해도 장소 이름표가 위에 붙어 있다. 물건 하나하나가 둥근 알약 칸이고, 체크하면 튤립이 핀다.
const tilt = ["-2deg", "1.5deg", "-1deg", "2deg"];

export default function B4StickyStickers() {
  const { categories, toggle, toggleCollapse, addItem, target, setTarget } = useDummyList();

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} />
        {categories.map((cat, idx) => {
          const p = progress(cat);
          const color = catColors[idx % catColors.length];
          return (
            <section key={cat.id} className="mt-2">
              <div className="sticky top-0 z-10 bg-white/95 px-4 pb-2 pt-3">
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-11 w-full items-center gap-2 text-left">
                  <span
                    className="rounded-xl px-4 py-1.5 text-[22px] shadow-[3px_3px_0_#2A1E17]"
                    style={{ background: color, color: catInk[idx % catInk.length], border, transform: `rotate(${tilt[idx % tilt.length]})` }}
                  >
                    {cat.name}
                  </span>
                  <span className="ml-auto text-[18px]">
                    {p.done}
                    <span className="opacity-50">/{p.total}</span>
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-full text-[18px]" style={{ border }}>
                    {cat.collapsed ? "+" : "−"}
                  </span>
                </button>
              </div>
              {!cat.collapsed && (
                <ul className="space-y-2 px-4">
                  {sortItems(cat.items).map((it) => (
                    <li key={it.id}>
                      <button
                        onClick={() => toggle(cat.id, it.id)}
                        className="flex min-h-14 w-full items-center gap-3 rounded-full pl-3 pr-5 text-left text-[19px] transition-colors"
                        style={{ border, background: it.checked ? "#F4F2EF" : b.paper }}
                      >
                        <span className="grid w-8 place-items-center transition-transform duration-300" style={{ transform: it.checked ? "scale(1.08)" : "scale(.95)" }}>
                          <Tulip color={it.checked ? color : b.paper} size={22} open={it.checked} />
                        </span>
                        <span className={it.checked ? "line-through decoration-[3px] opacity-40" : ""}>{it.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </main>
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} variant="tulip" />
    </div>
  );
}
