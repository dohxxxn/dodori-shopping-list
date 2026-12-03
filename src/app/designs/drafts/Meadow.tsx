"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../data";
import { Butterfly, Cloud, Mascot, Tulip } from "@/components/deco";
import { jua } from "../fonts";

// 봄 들판: 노란 하늘 + 연두 언덕, 갈색 외곽선의 파스텔 그림책. 체크하면 꽃봉오리가 튤립으로 핀다.
const c = {
  sky: "#FFE36E",
  cloud: "#FFF6C9",
  meadow: "#8FD19E",
  blue: "#8BAEDB",
  brown: "#6B3A1E",
  pink: "#F49AAE",
};
const line = `3px solid ${c.brown}`;
const tulipColors = [c.pink, c.blue, "#F7A35C"];

export default function Meadow() {
  const { categories, toggle, toggleCollapse, addItem, target, cycleTarget } = useDummyList();
  const [text, setText] = useState("");

  return (
    <div className={`${jua.className} flex h-full flex-col`} style={{ background: c.meadow, color: c.brown }}>
      <main className="flex-1 overflow-y-auto">
        {/* 하늘 */}
        <header className="relative overflow-hidden px-5 pb-14 pt-12 text-center" style={{ background: c.sky }}>
          <Cloud className="absolute -left-4 top-16" size={84} color={c.cloud} />
          <Cloud className="absolute -right-6 top-9" size={104} color={c.cloud} />
          <div className="relative mx-auto h-[86px] w-[180px]">
            <Butterfly className="absolute left-2 top-3 -rotate-12" color={c.cloud} line={c.brown} size={28} />
            <Butterfly className="absolute right-1 top-9 rotate-12" color={c.pink} line={c.brown} size={24} />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
              <Mascot size={60} pose="cheer" bag={c.blue} />
            </div>
          </div>
          <h1 className="relative mt-2 text-[30px] leading-tight">{LIST_TITLE}</h1>
          <button className="relative mt-2 min-h-11 rounded-full bg-white px-4 text-[15px]" style={{ border: line }}>
            링크로 같이 쓰기
          </button>
          {/* 언덕 */}
          <svg viewBox="0 0 390 40" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-10 w-full">
            <path d="M0 22C60 8 120 6 190 16s140 8 200-6v30H0z" fill={c.meadow} />
          </svg>
        </header>

        <div className="space-y-4 px-4 pb-6">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            return (
              <section key={cat.id} className="rounded-[26px] bg-white" style={{ border: line }}>
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-14 w-full items-center gap-2 px-4 text-left">
                  <Tulip color={tulipColors[idx % 3]} line={c.brown} size={22} />
                  <span className="flex-1 text-[20px]">{cat.name}</span>
                  <span className="rounded-full px-3 py-0.5 text-[15px]" style={{ background: c.cloud, border: `2px solid ${c.brown}` }}>
                    {p.done}/{p.total}
                  </span>
                  <span className="w-5 text-center transition-transform" style={{ transform: cat.collapsed ? "rotate(-90deg)" : "none" }}>
                    ▾
                  </span>
                </button>
                {!cat.collapsed && (
                  <ul className="px-2 pb-2">
                    {sortItems(cat.items).map((it) => (
                      <li key={it.id}>
                        <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-3 rounded-2xl px-2 text-left text-[18px]">
                          <span className="grid w-8 place-items-center transition-transform duration-300" style={{ transform: it.checked ? "scale(1.1)" : "scale(.95)" }}>
                            <Tulip color={it.checked ? tulipColors[idx % 3] : "#fff"} line={c.brown} size={26} open={it.checked} />
                          </span>
                          <span className={`transition-opacity ${it.checked ? "line-through decoration-2 opacity-45" : ""}`}>{it.name}</span>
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

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(text);
          setText("");
        }}
        className="flex items-center gap-2 px-4 pb-8 pt-3"
      >
        <div className="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-white p-1.5" style={{ border: line }}>
          <button type="button" onClick={cycleTarget} className="min-h-11 shrink-0 rounded-full px-3 text-[14px]" style={{ background: c.sky }}>
            {categories[target].name}
          </button>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="뭘 살까요?" className="min-w-0 flex-1 bg-transparent px-2 text-[16px] outline-none placeholder:text-[#B08A72]" />
        </div>
        <button className="grid h-14 w-14 shrink-0 place-items-center rounded-full text-3xl" style={{ background: c.pink, border: line }} aria-label="추가">
          +
        </button>
      </form>
    </div>
  );
}
