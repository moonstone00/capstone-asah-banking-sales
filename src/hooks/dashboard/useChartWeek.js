// hooks/dashboard/useChartWeek.js
import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/fetchApi";
import dayjs from "dayjs";

export function useChartWeek(selectedDate) {
  const role =
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

// menentukan endpoint berdasarkan role
  const endpoint =
    role === "admin"
      ? "/dashboard/chart/week"
      : "/dashboard/sales/chart/week";

  const query = useQuery({
    queryKey: ["chart-week", role, selectedDate],
    queryFn: async () => {
      const res = await api.get(
        `${endpoint}?date=${dayjs(selectedDate).format("YYYY-MM-DD")}`
      );
      return res.data;
    },
    enabled: !!selectedDate,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error,
  };
}
