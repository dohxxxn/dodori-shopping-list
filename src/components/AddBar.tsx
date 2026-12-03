"use client";

import { useEffect, useRef, useState } from "react";
import type { Category } from "@/lib/types";
import { border, catColor, catInk } from "./ui";

/**
 * 물건 추가: 평소엔 오른쪽 아래 동그란 + 버튼만 떠 있고,
 * 누르면 하단 바(장소 칩 → 둥근 입력창 → + 로 넣기)가 열린다. × 로 다시 접는다.
 */
export function AddBar({
  categories,
  targetId,
  onTarget,
  onAdd,
  open,
  onOpenChange,
}: {
  categories: Category[];
  targetId: string | null;
  onTarget: (id: string) => void;
  onAdd: (categoryId: string, name: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const idx = Math.max(
    0,
    categories.findIndex((c) => c.id === targetId),
  );
  const target = categories[idx];
  const disabled = !target;

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="absolute right-4 z-20 grid h-15 w-15 place-items-center rounded-full text-[34px] leading-none shadow-[0_3px_0_var(--ink)] transition-transform active:scale-90"
        style={{
          bottom: "calc(env(safe-area-inset-bottom) + 18px)",
          background: disabled ? "var(--muted)" : catColor(idx),
          color: disabled ? "var(--ink)" : catInk(idx),
          border,
        }}
        aria-label="물건 추가하기"
      >
        +
      </button>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!target || !text.trim()) return;
        onAdd(target.id, text);
        setText("");
      }}
      onKeyDown={(e) => e.key === "Escape" && onOpenChange(false)}
      className="animate-[sheet_.18s_ease-out] bg-paper px-4 pt-3"
      style={{ borderTop: border, paddingBottom: "calc(env(safe-area-inset-bottom) + 14px)" }}
    >
      <div className="mb-2 flex items-center gap-2">
        <div className="-mx-1 flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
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
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[22px] leading-none text-ink/70 active:bg-muted"
          aria-label="입력창 닫기"
        >
          ✕
        </button>
      </div>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={disabled}
          enterKeyHint="done"
          maxLength={120}
          placeholder={disabled ? "먼저 위에서 카테고리를 추가해 주세요" : `${target.name}에 넣을 물건`}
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
