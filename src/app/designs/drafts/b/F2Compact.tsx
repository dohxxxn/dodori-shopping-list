"use client";

import { useState } from "react";
import { LIST_TITLE, progress, useDummyList } from "../../data";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, FaceCheck, b, border, catColors, catInk } from "./shared";

// 얼굴 체크 ②: 긴 목록용 촘촘한 줄. 산 물건은 "산 물건 n개" 아래로 접혀서 살 것만 길게 보인다.
// 장소 추가는 하단 바의 "+ 장소" 칩.
export default function F2Compact() {
  const { categories, toggle, toggleCollapse, addItem, addCategory, target, setTarget } = useDummyList();
  const [showDone, setShowDone] = useState<Record<string, boolean>>({});

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} />
        <div className="mt-4 space-y-3 px-3">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            const bg = catColors[idx % catColors.length];
            const todo = cat.items.filter((i) => !i.checked);
            const done = cat.items.filter((i) => i.checked);
            const open = showDone[cat.id];
            return (
              <section key={cat.id} className="rounded-[24px] p-2" style={{ background: bg, border }}>
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-11 w-full items-center gap-2 px-2 text-left" style={{ color: catInk[idx % catInk.length] }}>
                  <h2 className="text-[22px]">{cat.name}</h2>
                  {/* 진행 막대 */}
                  <span className="mx-1 h-3.5 flex-1 overflow-hidden rounded-full bg-white" style={{ border: `2.5px solid ${b.line}` }}>
                    <span className="block h-full transition-all duration-500" style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%`, background: b.green }} />
                  </span>
                  <span className="text-[16px]">
                    {p.done}/{p.total}
                  </span>
                  <span className="text-[14px] transition-transform" style={{ transform: cat.collapsed ? "rotate(-90deg)" : "none" }}>
                    ▼
                  </span>
                </button>
                {!cat.collapsed && (
                  <div className="mt-1.5 overflow-hidden rounded-[18px] bg-white" style={{ border }}>
                    <ul>
                      {todo.map((it) => (
                        <li key={it.id} className="border-b-2 last:border-b-0" style={{ borderColor: "#EFECE8" }}>
                          <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-11 w-full items-center gap-2.5 px-2.5 text-left text-[17px]">
                            <FaceCheck on={false} size={28} />
                            {it.name}
                          </button>
                        </li>
                      ))}
                      {todo.length === 0 && <li className="py-3 text-center text-[16px] opacity-60">여기는 다 샀어요!</li>}
                    </ul>
                    {done.length > 0 && (
                      <>
                        <button
                          onClick={() => setShowDone((s) => ({ ...s, [cat.id]: !open }))}
                          className="flex min-h-11 w-full items-center gap-2 px-3 text-left text-[15px]"
                          style={{ background: "#F6F4F1", borderTop: `2.5px dashed ${b.line}` }}
                        >
                          <span className="flex -space-x-2">
                            {done.slice(0, 3).map((it) => (
                              <FaceCheck key={it.id} on size={22} />
                            ))}
                          </span>
                          산 물건 {done.length}개
                          <span className="ml-auto text-[13px]">{open ? "숨기기 ▲" : "보기 ▼"}</span>
                        </button>
                        {open && (
                          <ul style={{ background: "#F6F4F1" }}>
                            {done.map((it) => (
                              <li key={it.id}>
                                <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-11 w-full items-center gap-2.5 px-2.5 text-left text-[17px]">
                                  <FaceCheck on size={28} />
                                  <span className="line-through decoration-[2.5px] opacity-40">{it.name}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} onAddCategory={addCategory} />
    </div>
  );
}
