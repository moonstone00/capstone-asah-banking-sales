import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/fetchApi";

export function useNasabah() {
   const role =
    localStorage.getItem("role") ||
    localStorage.getItem("user") ||
    "sales";

    const endpoint =
    role === "admin"
      ? "/dashboard/all-nasabah"
      : "/dashboard/sales/all-nasabah";

    const query = useQuery({
        queryKey: ["all-nasabah"],
        queryFn: async () => {
            const res = await api.get(endpoint);
            return res.data;
        }
    })

    return {
        data: query.data,
        isLoading: query.isLoading,
        error: query.error,
    }
}