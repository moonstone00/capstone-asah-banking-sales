import React, { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useSearchParams } from "react-router-dom";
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

import { useUpdateNasabah } from "../../../hooks/nasabah/sales/useUpdateNasabah.js";
import { formatDate } from "../../../utils/formatDate";

export default function LeadsTable({ data, totalLeads, role }) {
  const [searchParams] = useSearchParams();
  const filterPrediksi = searchParams.get("prediksi");

  const currentRole =
    role ||
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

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

  const rows = useMemo(() => {
    if (!Array.isArray(data)) return [];

    if (filterPrediksi === "yes" || filterPrediksi === "no") {
      return data.filter(
        (item) =>
          String(item.prediksi_result).toLowerCase() === filterPrediksi
      );
    }
    return data;
  }, [data, filterPrediksi]);

  const columns = useMemo(() => {
    const base = [
      {
        accessorKey: "customer_name",
        header: "Customer Name",
        cell: ({ row }) => (
          <span className="font-medium text-slate-100">
            {row.original.customer_name}
          </span>
        ),
      },
      {
        accessorKey: "contact_info",
        header: "Contact Info",
        cell: ({ row }) => {
          const raw = row.original.contact_info;
          const number = `62${String(raw).replace(/^0/, "")}`;
          return (
            <a
              href={`https://wa.me/${number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 underline"
            >
              {`0${raw}`}
            </a>
          );
        },
      },
      {
        accessorKey: "contacted",
        header: "Contacted",
        cell: ({ row }) => {
          const val = row.original.contacted || "yet";
          const isDone = val === "done";
          return (
            <span
              className={`px-3 py-1 rounded-full text-xs border ${
                isDone
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/40"
                  : "bg-slate-500/10 text-slate-300 border-slate-500/40"
              }`}
            >
              {val}
            </span>
          );
        },
      },
      {
        accessorKey: "prediksi_result",
        header: currentRole === "sales" ? "Call Type" : "Prediction",
        cell: ({ row }) => {
          const val = row.original.prediksi_result ?? "-";
          const isYes = String(val).toLowerCase() === "yes";
          let displayVal = val;

          // Hanya untuk role sales ubah tampilan
          if (currentRole === "sales") {
            if (isYes) displayVal = "telephone";
            else if (String(val).toLowerCase() === "no") displayVal = "chat";
          }

          return (
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-medium border ${
                isYes
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/40"
                  : "bg-rose-500/10 text-rose-300 border-rose-500/40"
              }`}
            >
              {displayVal}
            </span>
          );
        },
      },
      {
        accessorKey: "duration",
        header: "Duration",
        cell: ({ row }) => row.original.duration ?? "-",
      },
    ];

    if (currentRole === "sales") {
      base.push({
        id: "action",
        header: "Action",
        cell: ({ row }) => (
          <button
            onClick={() => handleOpen(row.original)}
            className="text-sky-400 hover:text-sky-300 cursor-pointer"
          >
            <Edit2Icon size={18} />
          </button>
        ),
      });
    }

    base.push({
      id: "created_at",
      header: "Date Created",
      cell: ({ row }) => formatDate(row.original.created_at),
    });

    return base;
  }, [currentRole]);

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const today = new Date().toISOString().split("T")[0];

  const validationSchema = Yup.object({
    duration: Yup.number().required("Duration wajib"),
    prediksi_result: Yup.string().oneOf(["yes", "no"]).required(),
    contacted: Yup.string().oneOf(["yet", "done"]).required(),
    date_contact: Yup.date().max(today).nullable(),
  });

  return (
    <>
      {/* TABLE */}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
        <table className="min-w-full text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th key={h.id} className="px-6 py-3 text-left text-xs">
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((r) => (
              <tr key={r.id}>
                {r.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-6 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm" PaperProps={{
      sx: {
          backgroundColor: "#1e2336", 
          color: "#f1f1f1",  
          border: "#f1f1f1"    
        },
      }}>
        <DialogTitle>Edit Nasabah</DialogTitle>

        {selected && (
          <Formik
            initialValues={{
              duration: selected.duration ?? "",
              prediksi_result: selected.prediksi_result ?? "yes",
              contacted: selected.contacted ?? "yet",
              date_contact: selected.date_contact
                ? selected.date_contact.split("T")[0]
                : "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              updateNasabah({
                id: selected.id,
                ...values,
                date_contact: values.date_contact || null,
              });
              handleClose();
            }}
          >
            {({ values, handleChange }) => (
              <Form>
                <DialogContent>
                  <TextField
                    fullWidth
                    label="Duration"
                    name="duration"
                    type="number"
                    margin="dense"
                    value={values.duration}
                    onChange={handleChange}
                    InputLabelProps={{ 
                      style: { color: "#f1f1f1" } 
                    }}
                    InputProps={{
                      style: { color: "#f1f1f1" }, // teks input
                      sx: {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border normal
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat hover
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat fokus
                        },
                      },
                    }}
                  />

                  <TextField
                    select
                    fullWidth
                    label="Prediction"
                    name="prediksi_result"
                    margin="dense"
                    value={values.prediksi_result}
                    onChange={handleChange}
                    InputLabelProps={{ 
                      style: { color: "#f1f1f1" } 
                    }}
                    InputProps={{
                      style: { color: "#f1f1f1" }, // teks input
                      sx: {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border normal
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat hover
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat fokus
                        },
                      },
                    }}
                  >
                    <MenuItem value="yes">yes</MenuItem>
                    <MenuItem value="no">no</MenuItem>
                  </TextField>

                  <TextField
                    select
                    fullWidth
                    label="Contacted"
                    name="contacted"
                    margin="dense"
                    value={values.contacted}
                    onChange={handleChange}
                    disabled={selected.contacted === "done"}
                    InputLabelProps={{ 
                      style: { color: "#f1f1f1" } 
                    }}
                    InputProps={{
                      style: { color: "#f1f1f1" }, // teks input
                      sx: {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border normal
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat hover
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat fokus
                        },
                      },
                    }}
                  >
                    <MenuItem value="yet">yet</MenuItem>
                    <MenuItem value="done">done</MenuItem>
                  </TextField>

                  <TextField
                    fullWidth
                    label="Contact Date"
                    type="date"
                    name="date_contact"
                    margin="dense"
                    value={values.date_contact}
                    onChange={handleChange}
                    InputLabelProps={{ 
                      style: { color: "#f1f1f1" } 
                    }}
                    InputProps={{
                      style: { color: "#f1f1f1" }, // teks input
                      sx: {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border normal
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat hover
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#f1f1f1", // border saat fokus
                        },
                      },
                    }}
                  />
                </DialogContent>

                <DialogActions>
                  <Button onClick={handleClose}>Cancel</Button>
                  <Button type="submit" disabled={isUpdating}>
                    Save
                  </Button>
                </DialogActions>
              </Form>
            )}
          </Formik>
        )}
      </Dialog>
    </>
  );
}

