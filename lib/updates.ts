import data from "../public/updates.json";

export const updates = data
  .map((entry) => ({
    ...entry,
    slug: `${entry.date}-${entry.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")}`,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getUpdate(slug: string) {
  return updates.find((entry) => entry.slug === slug) ?? updates.find((entry) => entry.date === slug);
}
