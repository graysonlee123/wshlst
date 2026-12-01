import { type CollectionEntry, getCollection, getEntry } from "astro:content";

export type Owner = CollectionEntry<"owners">;
export type Item = CollectionEntry<"items">;

const PRIORITY_RANK = { high: 0, medium: 1, low: 2 } as const;

/** Owner slug for an item, derived from its folder. */
export const ownerOf = (item: Item): string => item.id.split("/")[0] ?? "";

export const getOwners = () => getCollection("owners");

export const getOwner = (slug: string) => getEntry("owners", slug);

/** Visible items for one owner, sorted by priority then newest. */
export async function getItems(owner: string): Promise<Item[]> {
  const items = await getCollection(
    "items",
    (i) => ownerOf(i) === owner && i.data.status !== "archived",
  );
  return items.sort(
    (a, b) =>
      PRIORITY_RANK[a.data.priority] - PRIORITY_RANK[b.data.priority] ||
      b.data.added.getTime() - a.data.added.getTime(),
  );
}

/** Fail build if an items/<owner>/ folder has no matching owner file. */
export async function assertNoOrphans(): Promise<void> {
  const known = new Set((await getOwners()).map((o) => o.id));
  const orphans = new Set((await getCollection("items")).map(ownerOf).filter((o) => !known.has(o)));
  if (orphans.size) {
    throw new Error(`Items without owner file: ${[...orphans].join(", ")}`);
  }
}

export const formatPrice = (n: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(n);
