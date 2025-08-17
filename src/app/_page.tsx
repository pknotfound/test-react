// "use client";

// import { useState } from "react";
// import FilterModal from "../components/FilterModal";
// import { buildFilter, convertFilterListToObject, upsert, upsertMany } from "../components/filterUtils";

// export default function App() {
//   const [filters, setFilters] = useState([]);     // canonical list of applied filters
//   const [applied, setApplied] = useState({});     // composed query object

//   const [quickOpen, setQuickOpen] = useState(false);
//   const [detailedOpen, setDetailedOpen] = useState(false);

//   // App decides how to merge QUICK payload (single item)
//   const handleQuickSubmit = (item) => {
//     const next = upsert(filters, item);
//     setFilters(next);
//     const obj = convertFilterListToObject(buildFilter(next));
//     setApplied(obj);
//   };

//   // App decides how to merge DETAILED payload (array)
//   const handleDetailedSubmit = (items) => {
//     const next = upsertMany(filters, items);
//     setFilters(next);
//     const obj = convertFilterListToObject(buildFilter(next));
//     setApplied(obj);
//   };

//   return (
//     <div style={{ fontFamily: "sans-serif", padding: 20 }}>
//       <h2>Filter Demo — App owns state; Modal only returns payload</h2>

//       <div style={{ display: "flex", gap: 8 }}>
//         <button onClick={() => setQuickOpen(true)} style={btn}>Quick Filter</button>
//         <button onClick={() => setDetailedOpen(true)} style={btnOutline}>Detailed Filters</button>
//       </div>

//       <h3>Applied Filters (App state)</h3>
//       <pre style={pre}>{JSON.stringify(filters, null, 2)}</pre>

//       <h3>Composed Query Object</h3>
//       <pre style={pre}>{JSON.stringify(applied, null, 2)}</pre>

//       {/* QUICK — returns a single item */}
//       <FilterModal
//         variant="quick"
//         open={quickOpen}
//         onClose={() => setQuickOpen(false)}
//         onSubmit={handleQuickSubmit}
//       />

//       {/* DETAILED — returns an array of items */}
//       <FilterModal
//         variant="detailed"
//         open={detailedOpen}
//         onClose={() => setDetailedOpen(false)}
//         onSubmit={handleDetailedSubmit}
//       />
//     </div>
//   );
// }

// const btn = {
//   background: "#2563eb",
//   color: "white",
//   border: "none",
//   padding: "10px 14px",
//   borderRadius: 8,
//   cursor: "pointer",
// };
// const btnOutline = {
//   background: "white",
//   color: "#111",
//   border: "1px solid #cbd5e1",
//   padding: "10px 14px",
//   borderRadius: 8,
//   cursor: "pointer",
// };
// const pre = {
//   background: "#0f172a",
//   color: "#e2e8f0",
//   padding: 12,
//   borderRadius: 8,
//   overflowX: "auto",
// };

// // export default function Page() {
// //   const [modalType, setModalType] = useState<"quick" | "detailed" | null>(null);
// //   const [appliedFilters, setAppliedFilters] = useState({});

// //   return (
// //     <main style={{ padding: 20 }}>
// //       <h2>Next.js Filter Demo</h2>
// //       <button onClick={() => setModalType("quick")}>Open Quick</button>
// //       <button onClick={() => setModalType("detailed")}>Open Detailed</button>

// //       <h3>Applied Filters</h3>
// //       <pre>{JSON.stringify(appliedFilters, null, 2)}</pre>

// //       <FilterModal
// //         type={modalType}
// //         open={modalType !== null}
// //         onClose={() => setModalType(null)}
// //         onSubmit={(details) => {
// //           setAppliedFilters(details);
// //           setModalType(null);
// //         }}
// //       />
// //     </main>
// //   );
// // }