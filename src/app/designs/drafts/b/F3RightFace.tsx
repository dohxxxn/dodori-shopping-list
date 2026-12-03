"use client";

import { useState } from "react";
import { LIST_TITLE, progress, sortItems, useDummyList } from "../../data";
import { doHyeon } from "../../fonts";
import { AddBar, BHeader, FaceCheck, b, border, catColors, catInk } from "./shared";

// 얼굴 체크 ③: 이름은 왼쪽에 크게, 얼굴은 오른쪽 엄지 자리에. 장소 목록 위 "+ 장소" 버튼을 누르면 아래에서 시트가 올라온다.
export default function F3RightFace() {
  const { categories, toggle, toggleCollapse, addItem, addCategory, target, setTarget } = useDummyList();
  const [sheet, setSheet] = useState(false);
  const [name, setName] = useState("");

  return (
    <div className={`${doHyeon.className} relative flex h-full flex-col`} style={{ background: b.paper, color: b.line }}>
      <main className="flex-1 overflow-y-auto pb-6">
        <BHeader title={LIST_TITLE} />
        <div className="mt-3 flex items-center justify-between px-5">
          <span className="text-[16px] opacity-60">장소 {categories.length}곳</span>
          <button onClick={() => setSheet(true)} className="min-h-11 rounded-full px-4 text-[16px]" style={{ border, background: b.yellow }}>
            + 장소
          </button>
        </div>
        <div className="mt-2 space-y-4 px-4">
          {categories.map((cat, idx) => {
            const p = progress(cat);
            const bg = catColors[idx % catColors.length];
            return (
              <section key={cat.id} className="rounded-[28px] p-3" style={{ background: bg, border }}>
                <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-12 w-full items-center gap-2 px-2 text-left" style={{ color: catInk[idx % catInk.length] }}>
                  <span className="text-[14px] transition-transform" style={{ transform: cat.collapsed ? "rotate(-90deg)" : "none" }}>
                    ▼
                  </span>
                  <h2 className="flex-1 text-[25px]">{cat.name}</h2>
                  <span className="text-[18px]">
                    {p.done}
                    <span className="opacity-60">/{p.total}</span>
                  </span>
                </button>
                {!cat.collapsed && (
                  <ul className="mt-2 rounded-[20px] bg-white px-3 py-1" style={{ border }}>
                    {sortItems(cat.items).map((it) => (
                      <li key={it.id} className="border-b-2 border-dashed last:border-b-0" style={{ borderColor: "#E4E0DA" }}>
                        <button onClick={() => toggle(cat.id, it.id)} className="flex min-h-13 w-full items-center gap-3 text-left text-[20px]">
                          <span className={`flex-1 ${it.checked ? "line-through decoration-[3px] opacity-40" : ""}`}>{it.name}</span>
                          <FaceCheck on={it.checked} size={40} />
                        </button>
                      </li>
                    ))}
                    {cat.items.length === 0 && <li className="py-4 text-center text-[17px] opacity-50">아직 비어 있어요</li>}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </main>
      <AddBar categories={categories} target={target} setTarget={setTarget} onAdd={addItem} />

      {/* 장소 추가 시트 */}
      {sheet && (
        <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/30" onClick={() => setSheet(false)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              addCategory(name);
              setName("");
              setSheet(false);
            }}
            className="animate-[sheet_.25s_ease-out] rounded-t-[32px] bg-white px-5 pb-10 pt-5"
            style={{ borderTop: border }}
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-black/20" />
            <h3 className="text-[22px]">새 장소</h3>
            <p className="text-[15px] opacity-60">어디서 살지 이름을 붙여 주세요</p>
            <div className="mt-4 flex items-center gap-2">
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="예: 빵집, 다이소"
                className="min-h-13 min-w-0 flex-1 rounded-full px-5 text-[17px] outline-none"
                style={{ border }}
              />
              <button className="grid h-13 w-13 shrink-0 place-items-center rounded-full text-[30px]" style={{ background: catColors[categories.length % catColors.length], border }} aria-label="장소 만들기">
                +
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
