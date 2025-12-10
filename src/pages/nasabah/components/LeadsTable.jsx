import React, { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { Edit2 as Edit2Icon } from "lucide-react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

import { Formik, Form } from "formik";
import * as Yup from "yup";

import { useUpdateNasabah } from "../../../hooks/nasabah/sales/useUpdateNasabah.js"

export default function LeadsTable({ data, totalLeads, role }) {
  const currentRole = role || localStorage.getItem("role") || localStorage.getItem("user") || "sales";

  const { updateNasabah, isUpdating } = useUpdateNasabah();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleOpen = (row) => {
    setSelected(row);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setSelected(null);
  };

  const rows = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const columns = useMemo(() => {
    const base = [
      {
        accessorKey: "customer_name",
        header: "Customer Name",
        cell: ({ row }) => <div className="font-medium text-slate-100">{row.original.customer_name}</div>,
      },
      {
        accessorKey: "contact_info",
        header: "Contact Info",
        cell: ({ row }) => {
          const raw = row.original.contact_info;
          const number = `62${String(raw).replace(/^0/, "")}`; // pastikan format internasional
          return (
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sky-400 underline hover:text-sky-300"
            >
              {`0${raw}`}
            </a>
          );
        },
      },
      {
        accessorKey: "prediksi_result",
        header: "Prediction",
        cell: ({ row }) => {
          const val = row.original.prediksi_result ?? "-";
          const isYes = String(val).toLowerCase() === "yes";
          return (
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${isYes ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/40" : "bg-slate-500/10 text-slate-200 border border-slate-500/40"}`}>
              {val}
            </span>
          );
        },
      },
      {
        accessorKey: "duration",
        header: "Duration",
        cell: ({ row }) => <span className="text-sm text-slate-300">{row.original.duration ?? "-"}</span>,
      },
    ];

    // Show user_nip only for admin
    if (currentRole === "admin") {
      base.push({
        accessorKey: "user_nip",
        header: "User NIP",
        cell: ({ row }) => <div className="w-max text-indigo-300 px-2 py-1 bg-indigo-500/10 border border-indigo-500/40 rounded">{row.original.user_nip}</div>,
      });
    }

    // Show Action edit for sales (or you can allow admin too)
    if (currentRole === "sales" || currentRole === "admin") {
      base.push({
        id: "action",
        header: "Action",
        cell: ({ row }) => (
          <div className="flex justify-center">
            <button onClick={() => handleOpen(row.original)} className="text-sky-400 hover:text-sky-300">
              <Edit2Icon />
            </button>
          </div>
        ),
      });
    }

    return base;
  }, [currentRole]);

  const table = useReactTable({ data: rows, columns, getCoreRowModel: getCoreRowModel() });

  // validation for update form
  const validationSchema = Yup.object({
    duration: Yup.number().required("Duration wajib"),
    prediksi_result: Yup.string().oneOf(["yes", "no"]).required("Prediction wajib"),
  });

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/80">
        <table className="min-w-full text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id} className="border-b border-slate-800 text-xs text-slate-400">
                {hg.headers.map((h) => (
                  <th key={h.id} className="px-6 py-3 text-left font-medium">
                    {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((r) => (
              <tr key={r.id} className="border-b border-slate-900 hover:bg-slate-800/60">
                {r.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-3 align-middle">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}

            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-6 py-6 text-center text-slate-400 text-sm">
                  Tidak ada data yang sesuai filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="px-6 py-3 text-xs text-slate-500 border-t border-slate-800">
          Showing 1 - {rows.length} of {totalLeads ?? rows.length} leads
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Nasabah</DialogTitle>

        {selected && (
          <Formik
            initialValues={{
              duration: selected.duration ?? "",
              prediksi_result: selected.prediksi_result ?? "yes",
            }}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
              updateNasabah({ id: selected.id, ...values });
              setSubmitting(false);
              handleClose();
            }}
          >
            {({ values, handleChange, touched, errors }) => (
              <Form>
                <DialogContent dividers>
                  <TextField
                    fullWidth
                    margin="dense"
                    label="Duration"
                    name="duration"
                    type="number"
                    value={values.duration}
                    onChange={handleChange}
                    error={touched.duration && Boolean(errors.duration)}
                    helperText={touched.duration && errors.duration}
                  />

                  <TextField
                    select
                    fullWidth
                    margin="dense"
                    label="Prediction Result"
                    name="prediksi_result"
                    value={values.prediksi_result}
                    onChange={handleChange}
                    error={touched.prediksi_result && Boolean(errors.prediksi_result)}
                    helperText={touched.prediksi_result && errors.prediksi_result}
                  >
                    <MenuItem value="yes">yes</MenuItem>
                    <MenuItem value="no">no</MenuItem>
                  </TextField>
                </DialogContent>

                <DialogActions>
                  <Button onClick={handleClose} color="inherit">Cancel</Button>
                  <Button type="submit" disabled={isUpdating}>{isUpdating ? "Saving..." : "Save"}</Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        )}
      </Dialog>
    </>
  );
}
