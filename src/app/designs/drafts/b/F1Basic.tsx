"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../../data";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, FaceCheck, b, border, catColors, catInk } from "./shared";

// 얼굴 체크 ①: B-1 색 카드 그대로, 체크 자리에 얼굴. 목록 맨 끝 점선 카드를 눌러 장소를 추가한다.
export default function F1Basic() {
  const { categories, toggle, toggleCollapse, addItem, addCategory, target, setTarget } = useDummyList();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");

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
                  <span className="grid h-11 min-w-11 place-items-center rounded-full bg-white px-2 text-[16px]" style={{ border, color: b.line }}>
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
                          <FaceCheck on={it.checked} />
                          <span className={it.checked ? "line-through decoration-[3px] opacity-40" : ""}>{it.name}</span>
                        </button>
                      </li>
                    ))}
                    {cat.items.length === 0 && <li className="py-4 text-center text-[17px] opacity-50">아래에서 물건을 넣어 주세요</li>}
                  </ul>
                )}
              </section>
            );
          })}

          {/* 장소 추가 */}
          {adding ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) return;
                addCategory(name);
                setName("");
                setAdding(false);
              }}
              className="flex items-center gap-2 rounded-[28px] p-3"
              style={{ border: `3.5px dashed ${b.line}` }}
            >
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="장소 이름 (예: 빵집)"
                className="min-h-12 min-w-0 flex-1 rounded-full px-4 text-[17px] outline-none"
                style={{ border }}
              />
              <button className="min-h-12 rounded-full px-4 text-[17px]" style={{ background: b.green, color: b.paper, border }}>
                만들기
              </button>
              <button type="button" onClick={() => setAdding(false)} className="grid h-12 w-10 place-items-center text-[20px]" aria-label="취소">
                ✕
              </button>
            </form>
          ) : (
            <button onClick={() => setAdding(true)} className="flex min-h-16 w-full items-center justify-center gap-2 rounded-[28px] text-[19px]" style={{ border: `3.5px dashed ${b.line}` }}>
              <span className="grid h-8 w-8 place-items-center rounded-full text-[22px]" style={{ border }}>
                +
              </span>
              새 장소 추가
            </button>
          )}
        </div>
      </main>
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} />
    </div>
  );
}
