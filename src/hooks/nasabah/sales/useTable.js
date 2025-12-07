import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api/fetchApi.js";

export function useTable() {
  const query = useQuery({
    queryKey: ["nasabah-sales"],
    queryFn: async () => {
      const res = await api.get("/nasabah/me");
      return res.data;
    },
    staleTime: 1000 * 60, // 1 menit cache
    refetchOnWindowFocus: false,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
