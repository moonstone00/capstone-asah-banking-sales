// hooks/nasabah/sales/useTable.js
import { useQuery } from "@tanstack/react-query";
import { api } from "../../../api/fetchApi.js";

export function useTable() {
  const query = useQuery({
    queryKey: ["nasabah-sales"],
    queryFn: async () => {
      const res = await api.get("/nasabah/me");
      return res.data;
    },
    staleTime: 1000 * 60,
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



// hooks/useUpdateNasabah.js
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { api } from "../../../api/fetchApi.js";

// export function useTableSales() {
//   const queryClient = useQueryClient();

//   const mutation = useMutation({
//     mutationFn: async ({ id, duration, prediksi_result }) => {
//       const res = await api.put(`/nasabah/${id}`, { duration, prediksi_result });
//       return res.data;
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries(["nasabah"]);
//     },
//     onError: (err) => {
//       console.error("Error updating nasabah:", err);
//     },
//   });

//   return {
//     updateNasabah: mutation.mutate,
//     isUpdating: mutation.isLoading,
//     updateError: mutation.error,
//   };
// }
