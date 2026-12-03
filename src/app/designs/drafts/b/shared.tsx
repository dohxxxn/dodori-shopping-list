"use client";

import { useState } from "react";
import type { Category } from "../../data";
import { Butterfly, CUSTOM_IMAGES, LINE, Mascot, Tulip } from "@/components/deco";

// B 시안 공통: 흰 바탕, 검정 굵은 선, 원색. 상단은 보리스 + 나비 4마리.
export const b = {
  paper: "#FFFFFF",
  yellow: "#FFC93C",
  orange: "#F2702A",
  blue: "#2F6BC0",
  green: "#2E8B4E",
  line: LINE,
};
export const catColors = [b.yellow, b.orange, b.blue, b.green];
/** 카테고리 색 위에 올라갈 글자색 */
export const catInk = [b.line, b.paper, b.paper, b.paper];
export const border = `3.5px solid ${b.line}`;

export function BHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <header className="px-5 pt-12 text-center">
      <div className="relative mx-auto h-[118px] w-[250px]">
        <Butterfly className="absolute left-2 top-11 -rotate-12" color={b.green} size={34} />
        <Butterfly className="absolute left-12 top-1 rotate-6" color={b.orange} size={32} />
        <Butterfly className="absolute right-12 top-2 -rotate-6" color={b.yellow} size={32} />
        <Butterfly className="absolute right-2 top-11 rotate-12" color={b.blue} size={34} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <Mascot size={64} pose="cheer" />
        </div>
      </div>
      <h1 className="mt-1 text-[30px]">{title}</h1>
      {sub && <p className="text-[16px] opacity-60">{sub}</p>}
    </header>
  );
}

/** 굵은 동그라미 체크. 체크되면 카테고리 색으로 채워짐 */
export function Dot({ on, color }: { on: boolean; color: string }) {
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-200" style={{ border, background: on ? color : b.paper }}>
      {on && (
        <svg viewBox="0 0 16 16" className="h-4 w-4 animate-[pop_.25s_ease-out]">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke={color === b.yellow ? b.line : b.paper} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  );
}

/**
 * 얼굴 체크: 체크 전에는 하얀 얼굴, 체크하면 갈색으로 칠해지고 볼이 발그레해진다.
 * 오리지널 캐릭터(장바구니 봉투 "봉봉이" 얼굴). 손잡이 두 개가 귀처럼 보인다.
 */
export function FaceCheck({ on, size = 34 }: { on: boolean; size?: number }) {
  const custom = on ? CUSTOM_IMAGES.checkOn : CUSTOM_IMAGES.checkOff;
  if (custom)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={custom}
        alt=""
        draggable={false}
        className="shrink-0 object-contain transition-transform duration-300"
        style={{ width: size, height: size, transform: on ? "rotate(-8deg) scale(1.06)" : "none" }}
      />
    );
  const fill = on ? "#B5733F" : b.paper;
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className="shrink-0 transition-transform duration-300"
      style={{ transform: on ? "rotate(-8deg) scale(1.06)" : "none" }}
      aria-hidden
    >
      <path d="M13 12c0-8 6-8 6 0M21 12c0-8 6-8 6 0" fill="none" stroke={b.line} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="5" y="11" width="30" height="26" rx="9" fill={fill} stroke={b.line} strokeWidth="3" style={{ transition: "fill .25s ease" }} />
      <circle cx="15" cy="23" r="1.9" fill={b.line} />
      <circle cx="25" cy="23" r="1.9" fill={b.line} />
      <circle cx="11.5" cy="27.5" r="2.4" fill="#F6A3A3" style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }} />
      <circle cx="28.5" cy="27.5" r="2.4" fill="#F6A3A3" style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }} />
      <path d={on ? "M17 27.5q3 3 6 0" : "M17.5 28h5"} fill="none" stroke={b.line} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

type AddBarProps = {
  categories: Category[];
  target: number;
  setTarget: (i: number) => void;
  onAdd: (name: string) => void;
  /** chips: 위에 장소 칩 줄 / select: 입력창 왼쪽에 장소 고르기 / tulip: 튤립 칩 */
  variant?: "chips" | "select" | "tulip";
  /** 있으면 칩 줄 끝에 "+ 장소" 칩이 생기고, 누르면 입력창이 장소 이름 입력으로 바뀐다 */
  onAddCategory?: (name: string) => void;
};

/** 하단 고정 추가 바: 장소를 고르고, 둥근 입력창에 쓰고, 동그란 + 로 넣기 */
export function AddBar({ categories, target, setTarget, onAdd, variant = "chips", onAddCategory }: AddBarProps) {
  const [text, setText] = useState("");
  const [newCat, setNewCat] = useState(false);
  const color = newCat ? b.paper : catColors[target % catColors.length];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (newCat) {
          if (!text.trim()) return;
          onAddCategory?.(text);
          setNewCat(false);
        } else onAdd(text);
        setText("");
      }}
      className="px-4 pb-8 pt-3"
      style={{ background: b.paper, borderTop: border }}
    >
      {variant !== "select" && (
        <div className="-mx-1 mb-2 flex gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
          {categories.map((cat, i) => {
            const active = !newCat && i === target;
            const cc = catColors[i % catColors.length];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setTarget(i);
                  setNewCat(false);
                }}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-4 text-[16px] transition-colors"
                style={{
                  border: active ? border : `3.5px solid transparent`,
                  background: active ? cc : "#F4F4F4",
                  color: active ? catInk[i % catInk.length] : b.line,
                }}
              >
                {variant === "tulip" && <Tulip color={cc} size={16} open={active} />}
                {cat.name}
              </button>
            );
          })}
          {onAddCategory && (
            <button
              type="button"
              onClick={() => setNewCat((v) => !v)}
              className="min-h-11 shrink-0 rounded-full border-[3px] border-dashed px-4 text-[16px]"
              style={{ borderColor: b.line, background: newCat ? b.line : b.paper, color: newCat ? b.paper : b.line }}
            >
              + 장소
            </button>
          )}
        </div>
      )}
      <div className="flex items-center gap-2">
        <div className="flex min-h-13 min-w-0 flex-1 items-center rounded-full bg-white pl-2 pr-4" style={{ border }}>
          {variant === "select" && (
            <select
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              aria-label="넣을 장소"
              className="mr-1 min-h-10 shrink-0 appearance-none rounded-full px-3 text-[16px] outline-none"
              style={{ background: color, color: catInk[target % catInk.length] }}
            >
              {categories.map((cat, i) => (
                <option key={cat.id} value={i}>
                  {cat.name} ▾
                </option>
              ))}
            </select>
          )}
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={newCat ? "새 장소 이름 (예: 빵집)" : variant === "select" ? "물건 이름" : `${categories[target]?.name ?? ""}에 넣을 물건`}
            className="min-w-0 flex-1 bg-transparent px-2 text-[17px] outline-none placeholder:text-[#A39A92]"
          />
        </div>
        <button
          className="grid h-13 w-13 shrink-0 place-items-center rounded-full text-[30px] leading-none transition-transform active:scale-90"
          style={{ background: color, color: newCat ? b.line : catInk[target % catInk.length], border }}
          aria-label={newCat ? "장소 추가" : "추가"}
        >
          +
        </button>
      </div>
    </form>
  );
}
