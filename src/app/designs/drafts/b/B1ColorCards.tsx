"use client";

import { LIST_TITLE, progress, sortItems, useDummyList } from "../../data";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, Dot, b, border, catColors, catInk } from "./shared";

// B-1 색 페이지 세로 쌓기: 원본 B의 색 페이지를 세로로 쌓고, 페이지 이름을 누르면 접힌다.
export default function B1ColorCards() {
  const { categories, toggle, toggleCollapse, addItem, target, setTarget } = useDummyList();

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} />
        <div className="mt-4 space-y-4 px-4">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            const bg = catColors[idx % catColors.length];
            return (
              <section key={cat.id} className="rounded-[28px] p-3" style={{ background: bg, border }}>
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-12 w-full items-center gap-2 px-2 text-left" style={{ color: catInk[idx % catInk.length] }}>
                  <h2 className="flex-1 text-[25px]">{cat.name}</h2>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-[16px]" style={{ border, color: b.line }}>
                    {p.done}/{p.total}
                  </span>
                  <span className="w-6 text-center text-[18px] transition-transform" style={{ transform: cat.collapsed ? "rotate(-90deg)" : "none" }}>
                    ▼
                  </span>
                </button>
                {!cat.collapsed && (
                  <ul className="mt-2 rounded-[20px] bg-white p-2" style={{ border }}>
                    {sortItems(cat.items).map((it) => (
                      <li key={it.id}>
                        <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-3 px-1 text-left text-[19px]">
                          <Dot on={it.checked} color={bg} />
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
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} variant="chips" />
    </div>
  );
}
