// hooks/nasabah/admin/useTable.js
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api/fetchApi.js";

export function useTable() {
  const query = useQuery({
    queryKey: ["nasabah"],
    queryFn: async () => {
      const res = await api.get("/nasabah");
      return res.data;
    },
  })

  return {
    data: query.data,
    isLoading: query.isLoading,
    error: query.error,
  }
}
