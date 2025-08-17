"use client";

import BasePage, { BasePageCtx, FilterItem } from "../components/BasePage";
import {
  buildFilter,
  convertFilterListToObject,
  upsertMany,
} from "../components/filterUtils";

export default function Page() {
  return (
    <BasePage
      // (optional) override only what you need
      handleDetailedSubmit={(items: FilterItem[], ctx: BasePageCtx) => {
        // example customization: drop empty values before composing
        const cleaned = items.filter((it) =>
          Array.isArray(it.value) ? it.value.length > 0 : it.value !== "" && it.value !== null && it.value !== undefined
        );
        const next = upsertMany(ctx.filters as any, cleaned as any);
        ctx.setFilters(next as any);
        ctx.setApplied(convertFilterListToObject(buildFilter(next as any)));
      }}
      // render the page UI via a render-prop
      render={({ filters, applied, openQuick, openDetailed }) => (
        <>
          <h2>Filter Demo — via BasePage</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={openQuick} style={btn}>Quick Filter</button>
            <button onClick={openDetailed} style={btnOutline}>Detailed Filters</button>
          </div>

          <h3>Applied Filters</h3>
          <pre style={pre}>{JSON.stringify(filters, null, 2)}</pre>

          <h3>Composed Query</h3>
          <pre style={pre}>{JSON.stringify(applied, null, 2)}</pre>
        </>
      )}
    />
  );
}

const btn = { background: "#2563eb", color: "#fff", border: "none", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };
const btnOutline = { background: "#fff", color: "#111", border: "1px solid #cbd5e1", padding: "10px 14px", borderRadius: 8, cursor: "pointer" };
const pre = { background: "#0f172a", color: "#e2e8f0", padding: 12, borderRadius: 8, overflowX: "auto" };
