"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getBackend, uuid } from "./backend";
import { DEFAULT_TITLE, type Category, type Item, type ListData } from "./types";

type Status = "loading" | "ready" | "error";
export type Undo = () => void;

const nextPos = (arr: { position: number }[]) => (arr.length ? Math.max(...arr.map((x) => x.position)) + 1 : 1);

/**
 * 리스트 하나의 상태 + 동작.
 * 모든 동작은 낙관적으로 화면부터 바꾸고(apply), 서버에 보낸 뒤, 성공하면 다른 사람에게 알린다.
 * 실패하면 서버 상태를 다시 읽어 되돌린다.
 */
export function useList(listId: string, onError?: (msg: string) => void) {
  const backend = getBackend();
  const [data, setData] = useState<ListData | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const pending = useRef(0);
  const dirty = useRef(false);
  const errRef = useRef(onError);
  useEffect(() => {
    errRef.current = onError;
  });

  const refetch = useCallback(async () => {
    // 내가 보낸 변경이 아직 처리 중이면, 끝난 뒤에 읽는다 (화면이 잠깐 되돌아가는 것 방지)
    if (pending.current > 0) {
      dirty.current = true;
      return;
    }
    try {
      const d = await backend.getList(listId);
      if (pending.current > 0) {
        dirty.current = true;
        return;
      }
      if (!d) {
        // 처음 열면 리스트가 아직 없으니 만든다 (이미 있으면 아무 일도 안 함)
        await backend.createList(listId, DEFAULT_TITLE);
        const created = await backend.getList(listId);
        if (created) {
          setData(created);
          setStatus("ready");
        } else setStatus("error");
      } else {
        setData(d);
        setStatus("ready");
      }
    } catch {
      setStatus((s) => (s === "ready" ? s : "error"));
    }
  }, [backend, listId]);

  useEffect(() => {
    const first = setTimeout(() => void refetch(), 0);
    const unsub = backend.subscribe(listId, () => void refetch());
    const onVisible = () => document.visibilityState === "visible" && void refetch();
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onVisible);
    return () => {
      clearTimeout(first);
      unsub();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onVisible);
    };
  }, [backend, listId, refetch]);

  const run = useCallback(
    (local: (d: ListData) => ListData, remote: () => Promise<void>) => {
      setData((d) => (d ? local(d) : d));
      pending.current++;
      remote()
        .then(() => backend.notify(listId))
        .catch(() => {
          dirty.current = true;
          errRef.current?.("저장하지 못했어요. 인터넷 연결을 확인해 주세요.");
        })
        .finally(() => {
          pending.current--;
          if (pending.current === 0 && dirty.current) {
            dirty.current = false;
            void refetch();
          }
        });
    },
    [backend, listId, refetch],
  );

  // ---------- 장소 ----------
  const addCategory = (name: string) => {
    const n = name.trim();
    if (!n || !data) return null;
    const cat: Category = { id: uuid(), name: n, position: nextPos(data.categories) };
    run((d) => ({ ...d, categories: [...d.categories, cat] }), () => backend.upsertCategories(listId, [cat]));
    return cat.id;
  };

  const renameCategory = (id: string, name: string) => {
    const cat = data?.categories.find((c) => c.id === id);
    const n = name.trim();
    if (!cat || !n) return;
    const next = { ...cat, name: n };
    run((d) => ({ ...d, categories: d.categories.map((c) => (c.id === id ? next : c)) }), () => backend.upsertCategories(listId, [next]));
  };

  const restore = (cats: Category[], items: Item[]): Undo => () =>
    run(
      (d) => ({
        ...d,
        categories: [...d.categories.filter((c) => !cats.some((x) => x.id === c.id)), ...cats].sort((a, b) => a.position - b.position),
        items: [...d.items.filter((i) => !items.some((x) => x.id === i.id)), ...items].sort((a, b) => a.position - b.position),
      }),
      async () => {
        if (cats.length) await backend.upsertCategories(listId, cats);
        if (items.length) await backend.upsertItems(listId, items);
      },
    );

  const deleteCategory = (id: string): Undo | null => {
    const cat = data?.categories.find((c) => c.id === id);
    if (!cat || !data) return null;
    const items = data.items.filter((i) => i.category_id === id);
    run(
      (d) => ({ ...d, categories: d.categories.filter((c) => c.id !== id), items: d.items.filter((i) => i.category_id !== id) }),
      () => backend.deleteCategories(listId, [id]),
    );
    return restore([cat], items);
  };

  // ---------- 물건 ----------
  const addItem = (categoryId: string, name: string) => {
    const n = name.trim();
    if (!n || !data) return;
    const item: Item = { id: uuid(), category_id: categoryId, name: n, checked: false, position: nextPos(data.items) };
    run((d) => ({ ...d, items: [...d.items, item] }), () => backend.upsertItems(listId, [item]));
  };

  const updateItem = (id: string, patch: Partial<Pick<Item, "name" | "checked">>) => {
    const it = data?.items.find((i) => i.id === id);
    if (!it) return;
    const next = { ...it, ...patch };
    run((d) => ({ ...d, items: d.items.map((i) => (i.id === id ? next : i)) }), () => backend.upsertItems(listId, [next]));
  };

  const toggleItem = (id: string) => {
    const it = data?.items.find((i) => i.id === id);
    if (it) updateItem(id, { checked: !it.checked });
  };

  const deleteItems = (ids: string[]): Undo | null => {
    if (!data || !ids.length) return null;
    const removed = data.items.filter((i) => ids.includes(i.id));
    run((d) => ({ ...d, items: d.items.filter((i) => !ids.includes(i.id)) }), () => backend.deleteItems(listId, ids));
    return restore([], removed);
  };

  return {
    data,
    status,
    mode: backend.mode,
    addCategory,
    renameCategory,
    deleteCategory,
    addItem,
    renameItem: (id: string, name: string) => name.trim() && updateItem(id, { name: name.trim() }),
    toggleItem,
    deleteItems,
  };
}

export type ListApi = ReturnType<typeof useList>;
