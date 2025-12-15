import { useMutation, useQueryClient } from "@tanstack/react-query";
import {api} from "../../../api/fetchApi.js";

/**
 * useAddNasabahFormInput
 * - addNasabah(data)
 * - isLoading, isError, error, data
 */
export function useAddNasabahFormInput() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (payload) => {
      // POST ke /api/nasabah
      const res = await api.post("/nasabah", payload);
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["nasabah"] });
    },
  });

  return {
    addNasabah: mutation.mutate,
    isLoading: mutation.isLoading,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}

export default useAddNasabahFormInput;
