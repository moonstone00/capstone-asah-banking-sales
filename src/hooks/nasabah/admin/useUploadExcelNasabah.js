import { useMutation } from "@tanstack/react-query";
import { api } from "../../../api/fetchApi";

export default function useUploadExcelNasabah() {
  const { mutateAsync, isPending, isSuccess, isError } = useMutation({
    mutationFn: async (formData) => {
      const res = await api.post("/nasabah/upload-excel", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },
  });

  return {
    uploadExcelNasabah: mutateAsync,
    isPending,
    isSuccess,
    isError,
  };
}
