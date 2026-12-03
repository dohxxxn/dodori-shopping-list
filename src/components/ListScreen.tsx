"use client";

import { useMemo, useState } from "react";
import { AddBar } from "@/components/AddBar";
import { Butterfly } from "@/components/deco";
import { FaceCheck, Hero, NameField, Sheet, Toast, border, catColor, catInk, useToast } from "@/components/ui";
import { APP_SUBTITLE, APP_TITLE, LIST_ID } from "@/lib/config";
import type { Item } from "@/lib/types";
import { useList } from "@/lib/useList";

const sortItems = (items: Item[]) => [...items.filter((i) => !i.checked), ...items.filter((i) => i.checked)];

export default function ListScreen() {
  const id = LIST_ID;
  const { toast, show, hide } = useToast();
  const api = useList(id, (m) => show(m));
  const { data, status } = api;

  const [targetId, setTargetId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  // 접힘 상태는 기기마다 따로 기억 (데이터가 오기 전엔 목록을 그리지 않으므로 서버/클라이언트 차이 없음)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() =>
    typeof window === "undefined" ? {} : JSON.parse(localStorage.getItem(`wishlist-collapsed:${id}`) ?? "{}"),
  );
  const [addingCat, setAddingCat] = useState(false);
  const [itemSheet, setItemSheet] = useState<string | null>(null);
  const [catSheet, setCatSheet] = useState<string | null>(null);

  const toggleCollapse = (cid: string) =>
    setCollapsed((c) => {
      const next = { ...c, [cid]: !c[cid] };
      localStorage.setItem(`wishlist-collapsed:${id}`, JSON.stringify(next));
      return next;
    });

  const itemsByCat = useMemo(() => {
    const m = new Map<string, Item[]>();
    for (const it of data?.items ?? []) m.set(it.category_id, [...(m.get(it.category_id) ?? []), it]);
    return m;
  }, [data?.items]);

  const effectiveTarget = data?.categories.some((c) => c.id === targetId) ? targetId : (data?.categories[0]?.id ?? null);

  const sheetItem = data?.items.find((i) => i.id === itemSheet);
  const sheetCat = data?.categories.find((c) => c.id === catSheet);
  const sheetCatIdx = data?.categories.findIndex((c) => c.id === catSheet) ?? 0;

  return (
    <div className="min-h-dvh bg-page font-app text-ink md:py-6">
      <div className="relative mx-auto flex h-dvh max-w-[430px] flex-col overflow-hidden bg-paper md:h-[calc(100dvh-48px)] md:rounded-[36px] md:border-[3.5px] md:border-ink md:shadow-[0_30px_60px_-30px_rgba(43,39,51,.5)]">
        {api.mode === "demo" && (
          <p className="bg-cat-1 px-4 py-1.5 text-center text-[13px]" style={{ paddingTop: "calc(env(safe-area-inset-top) + 6px)" }}>
            데모 모드: 이 브라우저에만 저장돼요 (Firebase 연결 전)
          </p>
        )}

        <main className={`flex-1 overflow-y-auto ${adding ? "pb-6" : "pb-28"}`} style={{ paddingTop: api.mode === "demo" ? 16 : "calc(env(safe-area-inset-top) + 24px)" }}>
          {status === "loading" && <Center>불러오는 중…</Center>}
          {status === "error" && <Center>불러오지 못했어요. 인터넷 연결을 확인하고 새로고침해 주세요.</Center>}
          {status === "ready" && data && (
            <>
              <Hero>
                <h1 className="mt-3 text-[32px]">{APP_TITLE}</h1>
                {APP_SUBTITLE && <p className="mt-1 text-[17px] opacity-60">{APP_SUBTITLE}</p>}
              </Hero>

              <div className="mt-4 space-y-4 px-4">
                {data.categories.length === 0 && (
                  <div className="rounded-[28px] bg-muted px-5 py-6 text-center">
                    <p className="text-[21px]">어디서 살지부터 정해요</p>
                    <p className="mt-1 text-[16px] opacity-60">마트, 약국처럼 카테고리를 먼저 만들고 그 안에 물건을 넣어요</p>
                  </div>
                )}

                {data.categories.map((cat, idx) => {
                  const items = itemsByCat.get(cat.id) ?? [];
                  const done = items.filter((i) => i.checked).length;
                  const isCollapsed = collapsed[cat.id];
                  const allDone = items.length > 0 && done === items.length;
                  return (
                    <section key={cat.id} className="rounded-[28px] p-3" style={{ background: catColor(idx), border }}>
                      <div className="flex items-center gap-1" style={{ color: catInk(idx) }}>
                        <button onClick={() => toggleCollapse(cat.id)} className="flex min-h-12 min-w-0 flex-1 items-center gap-2 pl-2 text-left" aria-expanded={!isCollapsed}>
                          <h2 className="truncate text-[25px]">{cat.name}</h2>
                          {allDone && (
                            <span className="flex shrink-0 items-center gap-1 text-[15px]">
                              <span className="inline-block animate-[flutter_.9s_ease-in-out_infinite]">
                                <Butterfly color="var(--paper)" size={22} />
                              </span>
                              다 샀어요!
                            </span>
                          )}
                          <span className="ml-auto grid h-11 min-w-11 shrink-0 place-items-center rounded-full bg-paper px-2 text-[16px] text-ink" style={{ border }}>
                            {done}/{items.length}
                          </span>
                          <span className="w-5 shrink-0 text-center text-[16px] transition-transform" style={{ transform: isCollapsed ? "rotate(-90deg)" : "none" }}>
                            ▼
                          </span>
                        </button>
                        <button onClick={() => setCatSheet(cat.id)} className="grid h-12 w-10 shrink-0 place-items-center text-[22px]" aria-label={`${cat.name} 편집`}>
                          ⋯
                        </button>
                      </div>

                      {!isCollapsed && (
                        <ul className="mt-2 rounded-[20px] bg-paper p-2" style={{ border }}>
                          {sortItems(items).map((it) => (
                            <li key={it.id} className="flex items-center">
                              <button
                                onClick={() => {
                                  if (!it.checked) navigator.vibrate?.(8);
                                  api.toggleItem(it.id);
                                }}
                                className="flex min-h-12 min-w-0 flex-1 items-center gap-3 px-1 text-left text-[19px]"
                                aria-pressed={it.checked}
                              >
                                <span className={it.checked ? "animate-[pop_.3s_ease-out]" : ""} key={String(it.checked)}>
                                  <FaceCheck on={it.checked} />
                                </span>
                                <span className={`break-words transition-opacity ${it.checked ? "line-through decoration-[3px] opacity-40" : ""}`}>{it.name}</span>
                              </button>
                              <button onClick={() => setItemSheet(it.id)} className="grid h-12 w-9 shrink-0 place-items-center text-[20px] opacity-30" aria-label={`${it.name} 편집`}>
                                ⋯
                              </button>
                            </li>
                          ))}
                          {items.length === 0 && (
                            <li className="flex items-center justify-center gap-2 py-4 text-[17px] opacity-60">
                              <FaceCheck on={false} size={26} />
                              아래에서 물건을 넣어 주세요
                            </li>
                          )}
                        </ul>
                      )}
                    </section>
                  );
                })}

                {addingCat ? (
                  <div className="rounded-[28px] p-3" style={{ border: "var(--line-w) dashed var(--ink)" }}>
                    <NameField
                      placeholder="카테고리 이름 (예: 빵집)"
                      button="만들기"
                      color={catColor(data.categories.length)}
                      onSubmit={(v) => {
                        const cid = api.addCategory(v);
                        if (cid) setTargetId(cid);
                        setAddingCat(false);
                      }}
                    />
                    <button onClick={() => setAddingCat(false)} className="mt-1 min-h-11 w-full text-[16px] opacity-60">
                      취소
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setAddingCat(true)}
                    className="flex min-h-16 w-full items-center justify-center gap-2 rounded-[28px] text-[19px]"
                    style={{ border: "var(--line-w) dashed var(--ink)" }}
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full text-[22px]" style={{ border }}>
                      +
                    </span>
                    새 카테고리 추가
                  </button>
                )}
              </div>
            </>
          )}
        </main>

        {status === "ready" && data && (
          <div className="relative">
            <Toast toast={toast} onHide={hide} lift={!adding} />
            <AddBar
              categories={data.categories}
              targetId={effectiveTarget}
              onTarget={setTargetId}
              onAdd={api.addItem}
              open={adding}
              onOpenChange={setAdding}
            />
          </div>
        )}

        {/* 물건 편집 */}
        <Sheet open={!!sheetItem} onClose={() => setItemSheet(null)}>
          {sheetItem && (
            <>
              <h3 className="mb-3 text-[22px]">물건 고치기</h3>
              <NameField
                initial={sheetItem.name}
                placeholder="물건 이름"
                button="저장"
                autoFocus={false}
                onSubmit={(v) => {
                  api.renameItem(sheetItem.id, v);
                  setItemSheet(null);
                }}
              />
              <button
                onClick={() => {
                  const undo = api.deleteItems([sheetItem.id]);
                  setItemSheet(null);
                  if (undo) show(`'${sheetItem.name}' 지웠어요`, { label: "되돌리기", run: undo });
                }}
                className="mt-3 min-h-13 w-full rounded-full text-[17px] text-paper"
                style={{ background: "var(--cat-2)", border }}
              >
                이 물건 지우기
              </button>
            </>
          )}
        </Sheet>

        {/* 장소 편집 */}
        <Sheet open={!!sheetCat} onClose={() => setCatSheet(null)}>
          {sheetCat && (
            <CategoryMenu
              name={sheetCat.name}
              color={catColor(sheetCatIdx)}
              checkedCount={(itemsByCat.get(sheetCat.id) ?? []).filter((i) => i.checked).length}
              onRename={(v) => {
                api.renameCategory(sheetCat.id, v);
                setCatSheet(null);
              }}
              onClearChecked={() => {
                const ids = (itemsByCat.get(sheetCat.id) ?? []).filter((i) => i.checked).map((i) => i.id);
                const undo = api.deleteItems(ids);
                setCatSheet(null);
                if (undo) show(`산 물건 ${ids.length}개를 지웠어요`, { label: "되돌리기", run: undo });
              }}
              onDelete={() => {
                const undo = api.deleteCategory(sheetCat.id);
                setCatSheet(null);
                if (undo) show(`'${sheetCat.name}' 카테고리를 지웠어요`, { label: "되돌리기", run: undo });
              }}
            />
          )}
        </Sheet>
      </div>
    </div>
  );
}

function CategoryMenu({
  name,
  color,
  checkedCount,
  onRename,
  onClearChecked,
  onDelete,
}: {
  name: string;
  color: string;
  checkedCount: number;
  onRename: (v: string) => void;
  onClearChecked: () => void;
  onDelete: () => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <h3 className="mb-3 text-[22px]">카테고리 고치기</h3>
      <NameField initial={name} placeholder="카테고리 이름" button="저장" color={color} autoFocus={false} onSubmit={onRename} />
      <div className="mt-3 space-y-2">
        <button disabled={checkedCount === 0} onClick={onClearChecked} className="min-h-13 w-full rounded-full bg-muted text-[17px] disabled:opacity-40" style={{ border }}>
          산 물건 {checkedCount}개 한 번에 지우기
        </button>
        {confirm ? (
          <button onClick={onDelete} className="min-h-13 w-full rounded-full text-[17px] text-paper" style={{ background: "var(--cat-2)", border }}>
            정말 지울까요? 안에 든 물건도 같이 지워져요
          </button>
        ) : (
          <button onClick={() => setConfirm(true)} className="min-h-13 w-full rounded-full text-[17px]" style={{ border }}>
            이 카테고리 지우기
          </button>
        )}
      </div>
    </>
  );
}

function Center({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-[60vh] flex-col items-center justify-center px-8 text-center text-[18px]">{children}</div>;
}
