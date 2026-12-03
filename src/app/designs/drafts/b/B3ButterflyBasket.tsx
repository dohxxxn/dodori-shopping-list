"use client";

import { LIST_TITLE, progress, useDummyList } from "../../data";
import { Butterfly } from "@/components/deco";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, Dot, b, border, catColors } from "./shared";

// B-3 나비 바구니: 흰 카드 위에 살 것만 크게. 산 물건은 아래 "담았어요" 칸에 작은 스티커로 모이고, 산 만큼 나비가 색칠된다.
export default function B3ButterflyBasket() {
  const { categories, toggle, toggleCollapse, addItem, target, setTarget } = useDummyList();

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} />
        <div className="mt-4 space-y-4 px-4">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            const color = catColors[idx % catColors.length];
            const todo = cat.items.filter((i) => !i.checked);
            const done = cat.items.filter((i) => i.checked);
            return (
              <section key={cat.id} className="overflow-hidden rounded-[26px] bg-white" style={{ border }}>
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-14 w-full items-center gap-2 px-4 text-left" style={{ borderBottom: cat.collapsed ? "none" : border }}>
                  <span className="h-5 w-5 rounded-full" style={{ background: color, border: `3px solid ${b.line}` }} />
                  <h2 className="text-[23px]">{cat.name}</h2>
                  <span className="ml-auto flex items-center" aria-label={`${p.done}/${p.total}`}>
                    {cat.items.map((it, k) => (
                      <span key={it.id} className="-ml-1 transition-transform duration-300" style={{ transform: k < p.done ? "rotate(-10deg)" : "none" }}>
                        <Butterfly color={k < p.done ? color : b.paper} size={24} />
                      </span>
                    ))}
                  </span>
                </button>
                {!cat.collapsed && (
                  <>
                    <ul className="px-3 py-1">
                      {todo.map((it) => (
                        <li key={it.id}>
                          <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-3 px-1 text-left text-[20px]">
                            <Dot on={false} color={color} />
                            {it.name}
                          </button>
                        </li>
                      ))}
                      {todo.length === 0 && <li className="py-3 text-center text-[17px] opacity-60">여기는 다 샀어요!</li>}
                    </ul>
                    {done.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 px-3 pb-3 pt-2" style={{ background: "#F6F4F1", borderTop: `2.5px dashed ${b.line}` }}>
                        <span className="mr-1 text-[14px] opacity-60">담았어요</span>
                        {done.map((it) => (
                          <button
                            key={it.id}
                            onClick={() => toggle(cat.id, it.id)}
                            className="min-h-11 rounded-full bg-white px-3 text-[15px] line-through decoration-2 opacity-70"
                            style={{ border: `2.5px solid ${b.line}` }}
                            aria-label={`${it.name} 체크 해제`}
                          >
                            {it.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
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
