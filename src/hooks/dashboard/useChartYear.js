import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/fetchApi";

export function useChartYear(year) {
  // ambil role dari localStorage
  const role =
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

  const endpoint =
    role === "admin"
      ? "/dashboard/chart-year"
      : "/dashboard/sales/chart-year";

  const query = useQuery({
    queryKey: ["chart-year", role, year],
    queryFn: async () => {
      const res = await api.get(`${endpoint}?year=${year}`);
      return res.data;
    },
    enabled: Boolean(year),
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error,
  };
}
