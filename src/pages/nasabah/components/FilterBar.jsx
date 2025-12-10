// components/FilterBar.jsx
import React from "react";

export default function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  scoreFilter,
  onScoreFilterChange,
  onReset,
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-slate-900/80 p-4 border border-slate-800">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:max-w-sm">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search (name / contact / prediction - depending on role)"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-full bg-slate-950/60 border border-slate-700 pl-9 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 items-center justify-start md:justify-end text-xs">
          <div className="flex flex-col gap-1">
            <span className="text-slate-400 text-[11px]">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="rounded-full bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            >
              <option value="All">All</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-slate-400 text-[11px]">Prediction</span>
            <select
              value={scoreFilter}
              onChange={(e) => onScoreFilterChange(e.target.value)}
              className="rounded-full bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            >
              <option value="All">All</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
