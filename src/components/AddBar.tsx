"use client";

import { useState } from "react";
import type { Category } from "@/lib/types";
import { border, catColor, catInk } from "./ui";

/** 하단 고정 추가 바: 장소 칩을 고르고 → 둥근 입력창에 쓰고 → 동그란 + 로 넣기 */
export function AddBar({
  categories,
  targetId,
  onTarget,
  onAdd,
}: {
  categories: Category[];
  targetId: string | null;
  onTarget: (id: string) => void;
  onAdd: (categoryId: string, name: string) => void;
}) {
  const [text, setText] = useState("");
  const idx = Math.max(
    0,
    categories.findIndex((c) => c.id === targetId),
  );
  const target = categories[idx];
  const disabled = !target;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!target || !text.trim()) return;
        onAdd(target.id, text);
        setText("");
      }}
      className="bg-paper px-4 pt-3"
      style={{ borderTop: border, paddingBottom: "calc(env(safe-area-inset-bottom) + 14px)" }}
    >
      {categories.length > 0 && (
        <div className="-mx-1 mb-2 flex gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
          {categories.map((cat, i) => {
            const active = i === idx;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onTarget(cat.id)}
                aria-pressed={active}
                className="min-h-11 shrink-0 rounded-full px-4 text-[16px] transition-colors"
                style={{
                  border: active ? border : "var(--line-w) solid transparent",
                  background: active ? catColor(i) : "var(--muted)",
                  color: active ? catInk(i) : "var(--ink)",
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      )}
      <div className="flex items-center gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          enterKeyHint="done"
          maxLength={120}
          placeholder={disabled ? "먼저 위에서 장소를 추가해 주세요" : `${target.name}에 넣을 물건`}
          className="min-h-13 min-w-0 flex-1 rounded-full bg-paper px-5 text-[17px] outline-none placeholder:text-[#A39A92] disabled:bg-muted"
          style={{ border }}
          aria-label="물건 이름"
        />
        <button
          disabled={disabled}
          className="grid h-13 w-13 shrink-0 place-items-center rounded-full text-[30px] leading-none transition-transform active:scale-90 disabled:opacity-40"
          style={{ background: disabled ? "var(--muted)" : catColor(idx), color: disabled ? "var(--ink)" : catInk(idx), border }}
          aria-label="추가"
        >
          +
        </button>
      </div>
    </form>
  );
}
