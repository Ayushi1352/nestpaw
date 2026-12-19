export const external = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

/** The slugs a [slug] page serves: the last part of its cards' links, each once (every card links to the one common page) */
export const slugsOf = (items: { url: string }[] = []) =>
  [...new Set(items.map((item) => item.url.split("/").pop() ?? ""))].filter(Boolean);
