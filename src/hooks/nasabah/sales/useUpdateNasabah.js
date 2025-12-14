// hooks/nasabah/useUpdateNasabah.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../../../api/fetchApi.js";


export function useUpdateNasabah() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ id, duration, prediksi_result, date_contact, contacted }) => {
      const res = await api.put(`/nasabah/${id}`, { duration, prediksi_result, date_contact, contacted });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["nasabah"]);
      queryClient.invalidateQueries(["nasabah-sales"]);
    },
    onError: (err) => {
      console.error("Error updating nasabah:", err);
    },
  });

  return {
    updateNasabah: mutation.mutate,
    isUpdating: mutation.isLoading,
    updateError: mutation.error,
  };
}
