"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../data";
import { Butterfly, Cloud, LINE, Mascot } from "@/components/deco";
import { gowun } from "../fonts";

// 나비 하늘: 장소를 2열 타일로 보고, 누르면 펼쳐진다. 체크하면 빈 자리에 나비가 날아와 앉는다.
const c = {
  sky: "#BFD9F2",
  butter: "#FFE58A",
  apricot: "#F9A66C",
  leaf: "#7CC38A",
  pink: "#F6A9C0",
  line: LINE,
};
const wing = [c.butter, c.apricot, c.pink];
const border = `3px solid ${c.line}`;

function Slot({ on, color }: { on: boolean; color: string }) {
  return (
    <span className="relative grid h-9 w-10 shrink-0 place-items-center">
      <span className="absolute inset-1 rounded-full border-[2.5px] border-dashed transition-opacity" style={{ borderColor: c.line, opacity: on ? 0 : 0.35 }} />
      <span className="transition-all duration-300" style={{ opacity: on ? 1 : 0, transform: on ? "translate(0,0) rotate(0)" : "translate(14px,-14px) rotate(25deg) scale(.5)" }}>
        <Butterfly color={color} size={34} />
      </span>
    </span>
  );
}

export default function ButterflySky() {
  const { categories, toggle, addItem, target, setTarget } = useDummyList();
  const [open, setOpen] = useState<string | null>("c1");
  const [text, setText] = useState("");

  return (
    <div className={`${gowun.className} relative flex h-full flex-col`} style={{ background: c.sky, color: c.line }}>
      <Cloud className="absolute left-4 top-12 opacity-90" size={70} color="#fff" />
      <Cloud className="absolute right-[-16px] top-24" size={90} color="#fff" />
      <header className="relative flex flex-col items-center px-5 pb-4 pt-14 text-center">
        <Mascot size={56} pose="cheer" bag={c.butter} />
        <h1 className="mt-2 text-[26px] font-bold">{LIST_TITLE}</h1>
        <button className="mt-2 min-h-11 rounded-full bg-white px-5 text-[15px] font-bold" style={{ border }}>
          링크 복사
        </button>
      </header>

      <main className="relative grid flex-1 auto-rows-min grid-cols-2 gap-3 overflow-y-auto px-4 pb-6">
        {categories.map((cat, i) => {
          const p = progress(cat);
          const color = wing[i % 3];
          if (open !== cat.id)
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setOpen(cat.id);
                  setTarget(i);
                }}
                className="flex min-h-32 flex-col justify-between rounded-[24px] bg-white p-4 text-left"
                style={{ border }}
              >
                <span className="flex flex-wrap gap-0.5">
                  {cat.items.map((it, k) => (
                    <span key={it.id} style={{ opacity: k < p.done ? 1 : 0.25 }}>
                      <Butterfly color={k < p.done ? color : "#fff"} size={18} />
                    </span>
                  ))}
                </span>
                <span>
                  <span className="block text-[18px] font-bold">{cat.name}</span>
                  <span className="text-[14px]">
                    {p.done}/{p.total} 샀어요
                  </span>
                </span>
              </button>
            );
          return (
            <section key={cat.id} className="order-first col-span-2 rounded-[26px] p-3" style={{ background: color, border }}>
              <button onClick={() => setOpen(null)} className="flex min-h-12 w-full items-center gap-2 px-2 text-left">
                <span className="flex-1 text-[21px] font-bold">{cat.name}</span>
                <span className="rounded-full bg-white px-3 py-0.5 text-[15px] font-bold" style={{ border: `2.5px solid ${c.line}` }}>
                  {p.done}/{p.total}
                </span>
                <span className="text-[14px]">접기</span>
              </button>
              <ul className="mt-1 rounded-[20px] bg-white p-1.5" style={{ border }}>
                {sortItems(cat.items).map((it) => (
                  <li key={it.id}>
                    <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-2 px-1 text-left text-[17px]">
                      <Slot on={it.checked} color={color} />
                      <span className={it.checked ? "line-through decoration-2 opacity-40" : ""}>{it.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <button className="flex min-h-32 flex-col items-center justify-center rounded-[24px] border-[3px] border-dashed text-[15px] font-bold" style={{ borderColor: c.line }}>
          <span className="text-[26px] leading-none">＋</span>
          장소 추가
        </button>
      </main>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(text);
          setText("");
        }}
        className="relative px-4 pb-8 pt-3"
        style={{ background: c.leaf, borderTop: border }}
      >
        <div className="flex gap-2">
          <select
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="min-h-12 shrink-0 rounded-2xl bg-white px-2 text-[16px] font-bold outline-none"
            style={{ border }}
            aria-label="추가할 장소"
          >
            {categories.map((cat, i) => (
              <option key={cat.id} value={i}>
                {cat.name}
              </option>
            ))}
          </select>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="물건 이름" className="min-h-12 min-w-0 flex-1 rounded-2xl bg-white px-3 text-[16px] outline-none" style={{ border }} />
          <button className="min-h-12 rounded-2xl px-4 text-[16px] font-bold" style={{ background: c.butter, border }}>
            추가
          </button>
        </div>
      </form>
    </div>
  );
}
