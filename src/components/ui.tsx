"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Butterfly, CUSTOM_IMAGES, Mascot } from "./deco";

export const border = "var(--line-w) solid var(--ink)";
export const catColor = (i: number) => `var(--cat-${(i % 4) + 1})`;
export const catInk = (i: number) => `var(--cat-${(i % 4) + 1}-ink)`;

/** 상단: 마스코트 + 나비 4마리 */
export function Hero({ children }: { children?: ReactNode }) {
  return (
    <div className="text-center">
      <div className="relative mx-auto h-[118px] w-[250px]">
        <Butterfly className="absolute left-2 top-11 -rotate-12" color="var(--cat-4)" size={34} />
        <Butterfly className="absolute left-12 top-1 rotate-6" color="var(--cat-2)" size={32} />
        <Butterfly className="absolute right-12 top-2 -rotate-6" color="var(--cat-1)" size={32} />
        <Butterfly className="absolute right-2 top-11 rotate-12" color="var(--cat-3)" size={34} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <Mascot size={64} pose="cheer" />
        </div>
      </div>
      {children}
    </div>
  );
}

/** 얼굴 체크: 체크 전에는 하얀 얼굴, 체크하면 칠해지고 볼이 발그레해진다 */
export function FaceCheck({ on, size = 34 }: { on: boolean; size?: number }) {
  const custom = on ? CUSTOM_IMAGES.checkOn : CUSTOM_IMAGES.checkOff;
  const style = { transform: on ? "rotate(-8deg) scale(1.06)" : "none" };
  if (custom)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={custom} alt="" draggable={false} className="shrink-0 object-contain transition-transform duration-300" style={{ width: size, height: size, ...style }} />;
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 transition-transform duration-300" style={style} aria-hidden>
      <path d="M13 12c0-8 6-8 6 0M21 12c0-8 6-8 6 0" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="5" y="11" width="30" height="26" rx="9" fill={on ? "var(--face)" : "var(--paper)"} stroke="var(--ink)" strokeWidth="3" style={{ transition: "fill .25s ease" }} />
      <circle cx="15" cy="23" r="1.9" fill="var(--ink)" />
      <circle cx="25" cy="23" r="1.9" fill="var(--ink)" />
      <circle cx="11.5" cy="27.5" r="2.4" fill="var(--cheek)" style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }} />
      <circle cx="28.5" cy="27.5" r="2.4" fill="var(--cheek)" style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }} />
      <path d={on ? "M17 27.5q3 3 6 0" : "M17.5 28h5"} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** 아래에서 올라오는 시트 */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end bg-black/30" onClick={onClose} role="dialog" aria-modal>
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-[sheet_.22s_ease-out] rounded-t-[32px] bg-paper px-5 pt-4"
        style={{ borderTop: border, paddingBottom: "calc(env(safe-area-inset-bottom) + 24px)" }}
      >
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-black/15" />
        {children}
      </div>
    </div>
  );
}

/** 이름 고치기용: 둥근 입력창 + 동그란 버튼 */
export function NameField({
  initial = "",
  placeholder,
  button,
  color = "var(--cat-1)",
  onSubmit,
  autoFocus = true,
}: {
  initial?: string;
  placeholder: string;
  button: string;
  color?: string;
  onSubmit: (v: string) => void;
  autoFocus?: boolean;
}) {
  const [v, setV] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (v.trim()) onSubmit(v);
      }}
      className="flex items-center gap-2"
    >
      <input
        autoFocus={autoFocus}
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder={placeholder}
        maxLength={60}
        className="min-h-13 min-w-0 flex-1 rounded-full px-5 text-[17px] outline-none"
        style={{ border }}
      />
      <button className="min-h-13 shrink-0 rounded-full px-5 text-[17px]" style={{ background: color, border }}>
        {button}
      </button>
    </form>
  );
}

/** 아래 토스트 (실행 취소 등) */
export type ToastMsg = { id: number; text: string; action?: { label: string; run: () => void } };

export function useToast() {
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = (text: string, action?: ToastMsg["action"]) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), text, action });
    timer.current = setTimeout(() => setToast(null), action ? 5000 : 3000);
  };
  const hide = () => setToast(null);
  return { toast, show, hide };
}

export function Toast({ toast, onHide, lift }: { toast: ToastMsg | null; onHide: () => void; lift?: boolean }) {
  if (!toast) return null;
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-full z-30 flex justify-center px-4 pb-3"
      style={lift ? { paddingBottom: "calc(env(safe-area-inset-bottom) + 94px)" } : undefined}
    >
      <div
        key={toast.id}
        role="status"
        className="pointer-events-auto flex min-h-12 animate-[toast-in_.2s_ease-out] items-center gap-3 rounded-full bg-ink py-1 pl-5 pr-1.5 text-[16px] text-paper"
      >
        {toast.text}
        {toast.action && (
          <button
            onClick={() => {
              toast.action?.run();
              onHide();
            }}
            className="min-h-10 rounded-full bg-cat-1 px-4 text-ink"
          >
            {toast.action.label}
          </button>
        )}
      </div>
    </div>
  );
}
