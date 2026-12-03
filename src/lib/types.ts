export type Category = { id: string; name: string; position: number };
export type Item = { id: string; category_id: string; name: string; checked: boolean; position: number };
export type ListData = {
  list: { id: string; title: string };
  categories: Category[];
  items: Item[];
};

export const DEFAULT_TITLE = "우리 장보기";
