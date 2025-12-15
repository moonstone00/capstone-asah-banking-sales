import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "../../api/fetchApi";
import { ROUTES } from "../../routes/ConstantRoute";

export function useLogin() {
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (response) => {
      localStorage.setItem("user", response.user.role);
      localStorage.setItem("fullname", response.user.fullname);
      navigate(ROUTES.dashboard);
    },
    onError: (err) => {
      alert(err?.response?.data?.message || "Login Failed");
    }
  });

  const formik = useFormik({
    initialValues: {
      nip: "",
      password: "",
    },
    validationSchema: Yup.object({
      nip: Yup.string().required("NIP wajib diisi"),
      password: Yup.string().required("Password wajib diisi"),
    }),
    onSubmit: (values) => loginMutation.mutate(values),
  });

  return {
    formik,
    isLoading: loginMutation.isPending
  };
}
