"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../data";
import { LINE, Leaf, Mascot } from "@/components/deco";
import { sunflower } from "../fonts";

// 노란 낙엽 줍기: 화면 전체가 진한 노란 그림책 한 페이지. 카드 없이 목록이 바로 놓이고, 체크하면 나뭇잎이 초록으로 물든다.
const c = {
  yellow: "#FFC93C",
  cream: "#FFF3C4",
  green: "#2E8B4E",
  orange: "#F2702A",
  blue: "#2F6BC0",
  line: LINE,
};
const accent = [c.orange, c.blue, c.green];

export default function YellowLeaves() {
  const { categories, toggle, toggleCollapse, addItem, target, cycleTarget } = useDummyList();
  const [text, setText] = useState("");

  return (
    <div className={`${sunflower.className} flex h-full flex-col`} style={{ background: c.yellow, color: c.line }}>
      <header className="flex items-start gap-3 px-6 pb-2 pt-14">
        <div className="min-w-0 flex-1">
          <h1 className="text-[32px] font-bold leading-[1.1]">{LIST_TITLE}</h1>
          <button className="mt-2 flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-medium" style={{ border: `3px solid ${c.line}` }}>
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke={c.line} strokeWidth="2.4" strokeLinecap="round">
              <path d="M8 12l4-4M7 9l-2 2a3 3 0 004 4l2-2M13 11l2-2a3 3 0 00-4-4L9 7" />
            </svg>
            링크 공유
          </button>
        </div>
        <Mascot size={62} pose="wave" bag={c.cream} />
      </header>

      <main className="flex-1 overflow-y-auto px-6 pb-6">
        {categories.map((cat, idx) => {
          const p = progress(cat);
          return (
            <section key={cat.id} className="pt-5">
              <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-12 w-full items-end gap-3 text-left">
                <span className="relative text-[24px] font-bold">
                  {cat.name}
                  <svg viewBox="0 0 100 8" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2 w-full">
                    <path d="M2 5c20-4 40 2 60-1s28 1 36-1" fill="none" stroke={accent[idx % 3]} strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
                {/* 진행도: 주운 나뭇잎 개수 */}
                <span className="mb-1.5 ml-auto flex items-center gap-0.5" aria-label={`${p.done}/${p.total}`}>
                  {cat.items.map((_, i) => (
                    <Leaf key={i} color={i < p.done ? c.green : c.cream} size={24} />
                  ))}
                </span>
                <span className="mb-0.5 text-[15px] font-medium">
                  {p.done}/{p.total}
                </span>
              </button>
              {!cat.collapsed && (
                <ul className="mt-2">
                  {sortItems(cat.items).map((it) => (
                    <li key={it.id}>
                      <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-13 w-full items-center gap-3 text-left text-[19px] font-medium">
                        <span className="transition-transform duration-300" style={{ transform: it.checked ? "rotate(-14deg)" : "none" }}>
                          <Leaf color={it.checked ? c.green : "#fff"} size={44} />
                        </span>
                        <span className={it.checked ? "line-through decoration-[2.5px] opacity-45" : ""}>{it.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </main>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(text);
          setText("");
        }}
        className="px-4 pb-8 pt-3"
      >
        <div className="flex items-center gap-2 rounded-[22px] bg-white p-2" style={{ border: `3.5px solid ${c.line}` }}>
          <button type="button" onClick={cycleTarget} className="min-h-11 shrink-0 rounded-2xl px-3 text-[14px] font-bold text-white" style={{ background: accent[target % 3] }}>
            {categories[target].name}
          </button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="물건 이름" className="min-w-0 flex-1 bg-transparent px-1 text-[16px] outline-none" />
          <button className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-[24px] text-white" style={{ background: c.green }} aria-label="추가">
            +
          </button>
        </div>
      </form>
    </div>
  );
}
