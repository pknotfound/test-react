"use client";

import { ReactNode, useState } from "react";
import FilterModal from "../components/FilterModal";
import {
  buildFilter,
  convertFilterListToObject,
  upsert,
  upsertMany,
} from "../components/filterUtils";

// shapes returned by FilterModal (quick => single, detailed => array)
export type FilterItem = {
  key: string;
  label: string;
  fieldType: string;
  selectedQueryType: string;
  value: unknown;
};

export type BasePageCtx = {
  // expose state + setters so overrides can compose
  filters: FilterItem[];
  setFilters: React.Dispatch<React.SetStateAction<FilterItem[]>>;
  applied: Record<string, unknown>;
  setApplied: React.Dispatch<React.SetStateAction<Record<string, unknown>>>;
};

type BasePageProps = {
  /** Render any page-specific UI, buttons, tables, etc. */
  render: (api: {
    filters: FilterItem[];
    applied: Record<string, unknown>;
    openQuick: () => void;
    openDetailed: () => void;
  }) => ReactNode;

  /** Optional overrides; if omitted, defaults are used */
  handleQuickSubmit?: (item: FilterItem, ctx: BasePageCtx) => void;
  handleDetailedSubmit?: (items: FilterItem[], ctx: BasePageCtx) => void;
};

export default function BasePage({
  render,
  handleQuickSubmit,
  handleDetailedSubmit,
}: BasePageProps) {
  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [applied, setApplied] = useState<Record<string, unknown>>({});

  const [quickOpen, setQuickOpen] = useState(false);
  const [detailedOpen, setDetailedOpen] = useState(false);

  const ctx: BasePageCtx = { filters, setFilters, applied, setApplied };


  console.log("base page called here")

  // --- defaults replicate your current page.tsx behavior ---
  const defaultQuick = (item: FilterItem) => {
    const next = upsert(filters as any, item as any);
    setFilters(next as any);
    const obj = convertFilterListToObject(buildFilter(next as any));
    setApplied(obj);
  };

  const defaultDetailed = (items: FilterItem[]) => {
    const next = upsertMany(filters as any, items as any);
    setFilters(next as any);
    const obj = convertFilterListToObject(buildFilter(next as any));
    setApplied(obj);
  };

  // pick override if provided, otherwise default
  const onQuickSubmit = (it: FilterItem) =>
    (handleQuickSubmit ?? defaultQuick)(it, ctx);

  const onDetailedSubmit = (arr: FilterItem[]) =>
    (handleDetailedSubmit ?? defaultDetailed)(arr, ctx);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      {render({
        filters,
        applied,
        openQuick: () => setQuickOpen(true),
        openDetailed: () => setDetailedOpen(true),
      })}

      {/* QUICK — returns a single item */}
      <FilterModal
        variant="quick"
        open={quickOpen}
        onClose={() => setQuickOpen(false)}
        onSubmit={onQuickSubmit}
      />

      {/* DETAILED — returns an array */}
      <FilterModal
        variant="detailed"
        open={detailedOpen}
        onClose={() => setDetailedOpen(false)}
        onSubmit={onDetailedSubmit}
      />
    </div>
  );
}
