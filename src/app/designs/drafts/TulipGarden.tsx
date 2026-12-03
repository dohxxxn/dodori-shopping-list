"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../data";
import { LINE, Mascot, Tulip } from "@/components/deco";
import { gaegu } from "../fonts";

// 튤립 화단: 장소마다 튤립 색이 하나씩. 위쪽 탭이 튤립 화분이고, 다 산 만큼 아래 화단에 꽃이 핀다.
const c = {
  sky: "#CFE3F7",
  mint: "#A8DDB5",
  red: "#F07C6C",
  yellow: "#FFD35C",
  blue: "#6E9BD6",
  line: LINE,
};
const flower = [c.red, c.yellow, c.blue];

function Box({ on, color }: { on: boolean; color: string }) {
  return (
    <span
      className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] transition-all duration-200"
      style={{ border: `3px solid ${c.line}`, background: on ? color : "#fff", transform: on ? "rotate(-6deg)" : "none" }}
    >
      {on && (
        <svg viewBox="0 0 16 16" className="h-4.5 w-4.5">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke={c.line} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export default function TulipGarden() {
  const { categories, toggle, addItem, target, setTarget } = useDummyList();
  const [text, setText] = useState("");
  const cat = categories[target];
  const p = progress(cat);
  const color = flower[target % 3];

  return (
    <div className={`${gaegu.className} flex h-full flex-col`} style={{ background: c.sky, color: c.line }}>
      <header className="flex items-center gap-3 px-5 pb-3 pt-14">
        <Mascot size={50} pose="stand" bag="#fff" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[30px] font-bold leading-none">{LIST_TITLE}</h1>
          <p className="text-[17px]">같이 보는 화단이에요</p>
        </div>
        <button className="min-h-11 rounded-full bg-white px-4 text-[18px] font-bold" style={{ border: `3px solid ${c.line}` }}>
          공유
        </button>
      </header>

      {/* 튤립 탭 */}
      <nav className="flex gap-2 px-4">
        {categories.map((k, i) => {
          const active = i === target;
          return (
            <button
              key={k.id}
              onClick={() => setTarget(i)}
              className="flex min-h-14 flex-1 flex-col items-center justify-end rounded-t-[22px] px-1 pt-1 text-[17px] font-bold transition-colors"
              style={{ background: active ? "#fff" : "transparent", border: active ? `3px solid ${c.line}` : "3px solid transparent", borderBottom: "none" }}
            >
              <Tulip color={flower[i % 3]} size={20} open={active} />
              <span className="truncate">{k.name}</span>
            </button>
          );
        })}
      </nav>

      <main className="relative -mt-[3px] mx-4 flex flex-1 flex-col overflow-hidden rounded-b-[26px] rounded-tr-[26px] bg-white" style={{ border: `3px solid ${c.line}` }}>
        <div className="flex items-center justify-between px-4 pt-3 text-[19px]">
          <span>{p.total - p.done}개 남았어요</span>
          <span className="rounded-full px-3 font-bold" style={{ background: color }}>
            {p.done}/{p.total}
          </span>
        </div>
        <ul className="flex-1 overflow-y-auto px-3 py-1">
          {sortItems(cat.items).map((it) => (
            <li key={it.id}>
              <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-3 px-1 text-left text-[22px]">
                <Box on={it.checked} color={color} />
                <span className={it.checked ? "line-through decoration-2 opacity-40" : ""}>{it.name}</span>
              </button>
            </li>
          ))}
        </ul>
        {/* 화단 = 진행도 */}
        <div className="flex items-end justify-center gap-2 px-3 pt-3" style={{ background: c.mint, borderTop: `3px solid ${c.line}` }}>
          {cat.items.map((it, i) => (
            <span key={it.id} className="transition-transform duration-500" style={{ transform: i < p.done ? "translateY(0)" : "translateY(14px)" }}>
              <Tulip color={i < p.done ? color : "#fff"} size={34} open={i < p.done} />
            </span>
          ))}
        </div>
      </main>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(text);
          setText("");
        }}
        className="flex gap-2 px-4 pb-8 pt-3"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`${cat.name}에 심을 물건`}
          className="min-h-13 min-w-0 flex-1 rounded-full bg-white px-5 text-[20px] outline-none"
          style={{ border: `3px solid ${c.line}` }}
        />
        <button className="grid h-13 w-13 shrink-0 place-items-center rounded-full text-[28px] font-bold" style={{ background: color, border: `3px solid ${c.line}` }} aria-label="추가">
          +
        </button>
      </form>
    </div>
  );
}
