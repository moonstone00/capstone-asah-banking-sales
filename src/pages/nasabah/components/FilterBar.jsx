// FilterBar.jsx
import React from "react";

export default function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  scoreFilter,
  onScoreFilterChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onReset,
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-slate-900/80 p-4 border border-slate-800">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="w-full md:max-w-sm">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-full bg-slate-950/60 border border-slate-700 pl-9 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center justify-start md:justify-end text-xs">
          {/* Status filter */}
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

          {/* Score / Prediction filter */}
          <div className="flex flex-col gap-1">
            <span className="text-slate-400 text-[11px]">Score Range</span>
            <select
              value={scoreFilter}
              onChange={(e) => onScoreFilterChange(e.target.value)}
              className="rounded-full bg-slate-950/60 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500/60"
            >
              <option value="All">All</option>
              <option value="Ya">Ya</option>
              <option value="Tidak">Tidak</option>
            </select>
          </div>

          {/* Date range filter */}
          <div className="flex flex-col gap-1">
            <span className="text-slate-400 text-[11px]">Date Range</span>
            <div className="flex items-center gap-1 rounded-full bg-slate-950/60 border border-slate-700 px-3 py-1.5">
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => onDateFromChange(e.target.value)}
                className="bg-transparent text-xs text-slate-100 focus:outline-none"
              />
              <span className="text-slate-500 text-[11px]">to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => onDateToChange(e.target.value)}
                className="bg-transparent text-xs text-slate-100 focus:outline-none"
              />
            </div>
          </div>

          {/* Reset */}
          <button
            onClick={onReset}
            className="ml-auto md:ml-0 rounded-full border border-slate-700 px-4 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
