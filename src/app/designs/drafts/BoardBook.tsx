"use client";

import { useRef, useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../data";
import { Butterfly, LINE, Mascot } from "@/components/deco";
import { doHyeon } from "../fonts";

// 원색 보드북: 흰 바탕에 검은 굵은 선, 장소마다 한 장씩 넘기는 정사각 색 페이지. 나비가 마스코트 주위를 맴돈다.
const c = {
  paper: "#FFFFFF",
  yellow: "#FFC93C",
  blue: "#2F6BC0",
  green: "#2E8B4E",
  orange: "#F2702A",
  line: LINE,
};
const pageColors = [c.yellow, c.orange, c.blue];
const pageInk = [c.line, c.paper, c.paper];
const border = `3.5px solid ${c.line}`;

function Dot({ on, color }: { on: boolean; color: string }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-200" style={{ border, background: on ? color : c.paper }}>
      {on && (
        <svg viewBox="0 0 16 16" className="h-4 w-4 animate-[pop_.25s_ease-out]">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke={color === c.yellow ? c.line : c.paper} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

export default function BoardBook() {
  const { categories, toggle, addItem, target, setTarget } = useDummyList();
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div className={`${doHyeon.className} flex h-full flex-col`} style={{ background: c.paper, color: c.line }}>
      <header className="relative px-5 pt-12 text-center">
        <div className="relative mx-auto h-[124px] w-[250px]">
          <Butterfly className="absolute left-2 top-10 -rotate-12" color={c.green} size={36} />
          <Butterfly className="absolute left-12 top-0 rotate-6" color={c.orange} size={36} />
          <Butterfly className="absolute right-12 top-1 -rotate-6" color={c.yellow} size={36} />
          <Butterfly className="absolute right-2 top-10 rotate-12" color={c.blue} size={36} />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <Mascot size={66} pose="cheer" bag={c.yellow} />
          </div>
        </div>
        <h1 className="mt-1 text-[30px]">{LIST_TITLE}</h1>
        <button className="mt-1 min-h-11 px-3 text-[16px] underline decoration-[3px] underline-offset-4" style={{ textDecorationColor: c.orange }}>
          링크 복사하기
        </button>
      </header>

      {/* 넘기는 페이지 */}
      <div
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.round(el.scrollLeft / (el.clientWidth * 0.84));
          if (i !== target && categories[i]) setTarget(i);
        }}
        className="flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto px-[8%] py-3 [scrollbar-width:none]"
      >
        {categories.map((cat, idx) => {
          const p = progress(cat);
          const bg = pageColors[idx % 3];
          return (
            <section key={cat.id} className="flex w-[84%] shrink-0 snap-center flex-col rounded-[28px] p-3" style={{ background: bg, border }}>
              <div className="flex items-center justify-between px-2 pb-2 pt-1" style={{ color: pageInk[idx % 3] }}>
                <h2 className="text-[26px]">{cat.name}</h2>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[17px]" style={{ border, color: c.line }}>
                  {p.done}/{p.total}
                </span>
              </div>
              <ul className="flex-1 overflow-y-auto rounded-[20px] bg-white p-2" style={{ border }}>
                {sortItems(cat.items).map((it) => (
                  <li key={it.id}>
                    <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-12 w-full items-center gap-3 px-1 text-left text-[19px]">
                      <Dot on={it.checked} color={bg} />
                      <span className={it.checked ? "line-through decoration-[3px] opacity-40" : ""}>{it.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="flex justify-center gap-2 pb-2">
        {categories.map((cat, i) => (
          <button
            key={cat.id}
            aria-label={`${cat.name} 페이지`}
            onClick={() => scroller.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
            className="grid h-11 w-8 place-items-center"
          >
            <span className="h-3.5 rounded-full transition-all" style={{ width: target === i ? 28 : 14, background: target === i ? pageColors[i % 3] : c.paper, border: `2.5px solid ${c.line}` }} />
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem(text);
          setText("");
        }}
        className="flex gap-2 px-4 pb-8 pt-1"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`${categories[target].name}에 추가`}
          className="min-h-13 min-w-0 flex-1 rounded-2xl px-4 text-[17px] outline-none"
          style={{ border }}
        />
        <button className="min-h-13 rounded-2xl px-5 text-[18px]" style={{ background: c.green, color: c.paper, border }}>
          넣기
        </button>
      </form>
    </div>
  );
}
