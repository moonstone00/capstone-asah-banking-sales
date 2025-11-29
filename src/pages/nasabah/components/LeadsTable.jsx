// LeadsTable.jsx
import React, { useMemo } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

export default function LeadsTable({ leads, totalLeads, onToggleStatus }) {
  const columns = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Customer Name",
        cell: ({ row }) => (
          <div className="font-medium text-slate-100">
            {row.original.name}
          </div>
        ),
      },
      {
        accessorKey: "Notelp",
        header: "Contact Info",
        cell: ({ row }) => (
          <a
            href={`mailto:${row.original.Notelp}`}
            className="text-sm text-sky-400 hover:underline"
          >
            {row.original.Notelp}
          </a>
        ),
      },
      {
        accessorKey: "prediction",
        header: "Prediction",
        cell: ({ row }) => {
          const val = row.original.prediction;
          const isYes = val === "Ya";
          return (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                isYes
                  ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40"
                  : "bg-slate-500/10 text-slate-200 border border-slate-500/40"
              }`}
            >
              {val}
            </span>
          );
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const status = row.original.status;
          const isNew = status === "New";
          return (
            <button
              onClick={() => onToggleStatus(row.original.id)}
              className={`inline-flex items-center rounded-full px-4 py-1 text-xs font-semibold transition
              ${
                isNew
                  ? "bg-indigo-500/10 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/20"
                  : "bg-pink-500/10 text-pink-300 border border-pink-500/40 hover:bg-pink-500/20"
              }`}
            >
              {status}
            </button>
          );
        },
      },
      {
        accessorKey: "lastContact",
        header: "Last Contact",
        cell: ({ row }) => (
          <span className="text-sm text-slate-300">
            {row.original.lastContact || "-"}
          </span>
        ),
      },
      {
        id: "action",
        header: "Action",
        cell: () => (
          <div className="flex justify-center">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-sky-500"
            />
          </div>
        ),
      },
    ],
    [onToggleStatus]
  );

  const table = useReactTable({
    data: leads,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
      <table className="min-w-full text-sm">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr
              key={headerGroup.id}
              className="border-b border-slate-800 text-xs text-slate-400"
            >
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-6 py-3 text-left font-medium"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="border-b border-slate-900 hover:bg-slate-800/60"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-6 py-3 align-middle">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
          {table.getRowModel().rows.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="px-6 py-6 text-center text-slate-400 text-sm"
              >
                Tidak ada data yang sesuai filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="px-6 py-3 text-xs text-slate-500 border-t border-slate-800">
        Showing 1 - {leads.length} of {totalLeads} leads
      </div>
    </div>
  );
}
