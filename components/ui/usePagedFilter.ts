"use client";

import { useState } from "react";

export const usePagedFilter = <T,>(
  items: T[],
  pageSize: number,
  matches: (item: T, filter: string) => boolean = () => true,
) => {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = filter === "all" ? items : items.filter((item) => matches(item, filter));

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
  };
};
