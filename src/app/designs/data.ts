"use client";

import { useState } from "react";

export type Item = { id: string; name: string; checked: boolean };
export type Category = {
  id: string;
  name: string;
  emoji: string;
  collapsed: boolean;
  items: Item[];
};

// 모든 시안이 같은 더미 데이터를 쓴다 (비교하기 쉽도록)
export const LIST_TITLE = "이번 주 장보기";

const initial: Category[] = [
  {
    id: "c1",
    name: "Migros",
    emoji: "🛒",
    collapsed: false,
    items: [
      { id: "i1", name: "우유 2개", checked: true },
      { id: "i2", name: "계란 10구", checked: false },
      { id: "i3", name: "바나나 한 송이", checked: true },
      { id: "i4", name: "플레인 요거트", checked: false },
      { id: "i5", name: "치즈", checked: false },
      { id: "i12", name: "식빵", checked: false },
      { id: "i13", name: "버터", checked: true },
      { id: "i14", name: "토마토 4개", checked: false },
      { id: "i15", name: "양파", checked: false },
      { id: "i16", name: "닭가슴살", checked: false },
      { id: "i17", name: "탄산수 6병", checked: false },
    ],
  },
  {
    id: "c2",
    name: "아시아 마트",
    emoji: "🥢",
    collapsed: false,
    items: [
      { id: "i6", name: "두부", checked: false },
      { id: "i7", name: "김치", checked: true },
      { id: "i8", name: "라면 5봉", checked: false },
      { id: "i9", name: "참기름", checked: false },
    ],
  },
  {
    id: "c3",
    name: "약국",
    emoji: "💊",
    collapsed: false,
    items: [
      { id: "i10", name: "비타민 C", checked: false },
      { id: "i11", name: "반창고", checked: true },
    ],
  },
];

let seq = 100;

/** 시안 미리보기용 로컬 상태. 실제 앱에서는 Firestore로 바뀐다. */
export function useDummyList() {
  const [categories, setCategories] = useState<Category[]>(initial);
  const [target, setTarget] = useState(0);

  const toggle = (catId: string, itemId: string) =>
    setCategories((cs) =>
      cs.map((c) =>
        c.id !== catId
          ? c
          : { ...c, items: c.items.map((i) => (i.id === itemId ? { ...i, checked: !i.checked } : i)) },
      ),
    );

  const toggleCollapse = (catId: string) =>
    setCategories((cs) => cs.map((c) => (c.id === catId ? { ...c, collapsed: !c.collapsed } : c)));

  const addItem = (name: string, catIndex = target) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCategories((cs) =>
      cs.map((c, idx) =>
        idx === catIndex ? { ...c, collapsed: false, items: [...c.items, { id: `n${seq++}`, name: trimmed, checked: false }] } : c,
      ),
    );
  };

  const addCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCategories((cs) => [...cs, { id: `c${seq++}`, name: trimmed, emoji: "🛍️", collapsed: false, items: [] }]);
    setTarget(categories.length);
  };

  const cycleTarget = () => setTarget((t) => (t + 1) % categories.length);

  return { categories, toggle, toggleCollapse, addItem, addCategory, target, setTarget, cycleTarget };
}

export type DummyList = ReturnType<typeof useDummyList>;

/** 체크된 아이템은 아래로 */
export const sortItems = (items: Item[]) => [...items.filter((i) => !i.checked), ...items.filter((i) => i.checked)];

export const progress = (c: Category) => ({
  done: c.items.filter((i) => i.checked).length,
  total: c.items.length,
});
