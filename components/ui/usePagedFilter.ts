"use client";

import { useMemo, useState } from "react";

export const usePagedFilter = <T,>(
  items: T[],
  matches: (item: T, filter: string) => boolean,
  pageSize: number,
  initialFilter = "all",
) => {
  const [filter, setFilter] = useState(initialFilter);
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((item) => matches(item, filter))),
    [items, filter, matches],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const selectFilter = (next: string) => {
    setFilter(next);
    setPage(1);
  };

  return {
    filter,
    selectFilter,
    page: safePage,
    setPage,
    totalPages,
    visible,
    filtered,
    totalCount: filtered.length,
  };
};
