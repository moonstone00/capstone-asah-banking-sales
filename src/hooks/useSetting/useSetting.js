import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "../../api/fetchApi";

export const useSetting = () => {
  // Ambil profile user
  const { data: profileData, isLoading: isProfileLoading, refetch: refetchProfile } = useQuery({
    queryKey: ["getProfile"],
    queryFn: async () => {
      const { data } = await api.get("/settings/get-profile");
      return data.user;
    },
    refetchOnWindowFocus: false,
  });

  // Update profile
  const updateProfile = useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.put("/settings/profile", payload);
      return data;
    },
  });

  // Update password
  const updatePassword = useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.put("/settings/change-password", payload);
      return data;
    },
  });

  return { profileData, isProfileLoading, refetchProfile, updateProfile, updatePassword };
};
