"use client";

import { getApps, initializeApp } from "firebase/app";
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Firestore,
  type QuerySnapshot,
} from "firebase/firestore";
import type { Category, Item, ListData } from "./types";

/**
 * 저장소 추상화.
 * - Firebase 환경변수가 있으면 Firestore (실시간 구독 포함)
 * - 없으면 데모 모드: 이 브라우저의 localStorage + BroadcastChannel (탭 두 개로 실시간 동기화 확인 가능)
 */
export interface Backend {
  mode: "firestore" | "demo";
  createList(id: string, title: string): Promise<void>;
  getList(id: string): Promise<ListData | null>;
  updateTitle(id: string, title: string): Promise<void>;
  upsertCategories(listId: string, rows: Category[]): Promise<void>;
  upsertItems(listId: string, rows: Item[]): Promise<void>;
  deleteCategories(listId: string, ids: string[]): Promise<void>;
  deleteItems(listId: string, ids: string[]): Promise<void>;
  /** 다른 사람이 바꿨다는 신호를 받는다. 반환값은 구독 해제 함수 */
  subscribe(listId: string, onRemoteChange: () => void): () => void;
  /** 내가 바꿨다고 다른 사람에게 알린다 */
  notify(listId: string): void;
}

// ---------------- Firebase Firestore ----------------
// 구조: lists/{listId}  (title)
//       lists/{listId}/categories/{id}  (name, position)
//       lists/{listId}/items/{id}       (category_id, name, checked, position)

class FirestoreBackend implements Backend {
  mode = "firestore" as const;
  constructor(private db: Firestore) {}

  private cats(listId: string) {
    return collection(this.db, "lists", listId, "categories");
  }
  private items(listId: string) {
    return collection(this.db, "lists", listId, "items");
  }

  async createList(id: string, title: string) {
    const ref = doc(this.db, "lists", id);
    if (!(await getDoc(ref)).exists()) await setDoc(ref, { title, createdAt: serverTimestamp() });
  }

  async getList(id: string) {
    const listSnap = await getDoc(doc(this.db, "lists", id));
    if (!listSnap.exists()) return null;
    const [c, i] = await Promise.all([getDocs(this.cats(id)), getDocs(this.items(id))]);
    const categories = c.docs.map((d) => ({ id: d.id, name: d.get("name"), position: d.get("position") }) as Category);
    const items = i.docs.map(
      (d) => ({ id: d.id, category_id: d.get("category_id"), name: d.get("name"), checked: d.get("checked"), position: d.get("position") }) as Item,
    );
    categories.sort((a, b) => a.position - b.position);
    items.sort((a, b) => a.position - b.position);
    return { list: { id, title: listSnap.get("title") ?? "" }, categories, items };
  }

  async updateTitle(id: string, title: string) {
    await updateDoc(doc(this.db, "lists", id), { title });
  }

  async upsertCategories(listId: string, rows: Category[]) {
    const b = writeBatch(this.db);
    for (const r of rows) b.set(doc(this.cats(listId), r.id), { name: r.name, position: r.position });
    await b.commit();
  }

  async upsertItems(listId: string, rows: Item[]) {
    const b = writeBatch(this.db);
    for (const r of rows) b.set(doc(this.items(listId), r.id), { category_id: r.category_id, name: r.name, checked: r.checked, position: r.position });
    await b.commit();
  }

  async deleteCategories(listId: string, ids: string[]) {
    const b = writeBatch(this.db);
    for (const id of ids) {
      b.delete(doc(this.cats(listId), id));
      const inside = await getDocs(query(this.items(listId), where("category_id", "==", id)));
      inside.forEach((d) => b.delete(d.ref));
    }
    await b.commit();
  }

  async deleteItems(listId: string, ids: string[]) {
    const b = writeBatch(this.db);
    for (const id of ids) b.delete(doc(this.items(listId), id));
    await b.commit();
  }

  /** Firestore 실시간 구독: 다른 기기에서 바뀌면 콜백 (내 기기에서 보낸 변경은 건너뜀) */
  subscribe(listId: string, onRemoteChange: () => void) {
    let ready = 0;
    const handle = (snap: QuerySnapshot) => {
      if (ready < 2) {
        ready++; // 처음 두 번(장소·물건 첫 스냅샷)은 이미 읽은 데이터라 무시
        return;
      }
      if (!snap.metadata.hasPendingWrites) onRemoteChange();
    };
    const u1 = onSnapshot(this.cats(listId), handle);
    const u2 = onSnapshot(this.items(listId), handle);
    return () => {
      u1();
      u2();
    };
  }

  notify() {
    // Firestore 는 저장하면 다른 기기에 알아서 전달된다
  }
}

// ---------------- 데모 (localStorage) ----------------

const KEY = (id: string) => `wishlist-demo:${id}`;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

class DemoBackend implements Backend {
  mode = "demo" as const;
  private bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("wishlist-demo") : null;

  private read(id: string): ListData | null {
    const raw = localStorage.getItem(KEY(id));
    return raw ? (JSON.parse(raw) as ListData) : null;
  }
  private async write(id: string, fn: (d: ListData) => void) {
    await sleep(120); // 네트워크 흉내 (낙관적 업데이트 확인용)
    const d = this.read(id);
    if (!d) throw new Error("list not found");
    fn(d);
    localStorage.setItem(KEY(id), JSON.stringify(d));
  }

  async createList(id: string, title: string) {
    if (!this.read(id)) localStorage.setItem(KEY(id), JSON.stringify({ list: { id, title }, categories: [], items: [] }));
  }
  async getList(id: string) {
    await sleep(80);
    const d = this.read(id);
    if (!d) return null;
    d.categories.sort((a, b) => a.position - b.position);
    d.items.sort((a, b) => a.position - b.position);
    return d;
  }
  updateTitle(id: string, title: string) {
    return this.write(id, (d) => void (d.list.title = title));
  }
  upsertCategories(listId: string, rows: Category[]) {
    return this.write(listId, (d) => {
      for (const r of rows) {
        const i = d.categories.findIndex((c) => c.id === r.id);
        if (i >= 0) d.categories[i] = r;
        else d.categories.push(r);
      }
    });
  }
  upsertItems(listId: string, rows: Item[]) {
    return this.write(listId, (d) => {
      for (const r of rows) {
        if (!d.categories.some((c) => c.id === r.category_id)) continue;
        const i = d.items.findIndex((x) => x.id === r.id);
        if (i >= 0) d.items[i] = r;
        else d.items.push(r);
      }
    });
  }
  deleteCategories(listId: string, ids: string[]) {
    return this.write(listId, (d) => {
      d.categories = d.categories.filter((c) => !ids.includes(c.id));
      d.items = d.items.filter((i) => !ids.includes(i.category_id));
    });
  }
  deleteItems(listId: string, ids: string[]) {
    return this.write(listId, (d) => void (d.items = d.items.filter((i) => !ids.includes(i.id))));
  }
  subscribe(listId: string, onRemoteChange: () => void) {
    const handler = (e: MessageEvent) => {
      if (e.data?.listId === listId) onRemoteChange();
    };
    this.bc?.addEventListener("message", handler);
    return () => this.bc?.removeEventListener("message", handler);
  }
  notify(listId: string) {
    this.bc?.postMessage({ listId });
  }
}

// ---------------- 선택 ----------------

let instance: Backend | null = null;

export function getBackend(): Backend {
  if (instance) return instance;
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  if (!config.apiKey || !config.projectId) return (instance = new DemoBackend());
  const app = getApps()[0] ?? initializeApp(config);
  const db = getFirestore(app);
  // 로컬 에뮬레이터로 시험할 때만: NEXT_PUBLIC_FIRESTORE_EMULATOR=localhost:8085
  const emu = process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR;
  if (emu) {
    const [host, port] = emu.split(":");
    connectFirestoreEmulator(db, host, Number(port));
  }
  return (instance = new FirestoreBackend(db));
}

/** crypto.randomUUID 는 https/localhost 에서만 있어서, 없으면 직접 만든다 */
export function uuid(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
