export function useTable() {
  return useQuery({
    queryKey: ["nasabah"],
    queryFn: async () => {
      const res = await api.get("/nasabah");
      return res.data;
    },
  });
}
