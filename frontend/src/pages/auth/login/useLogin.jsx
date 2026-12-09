import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../../../contexts/AuthContext";

const loginSchema = zod.object({
  identifier: zod.string().min(1, "Email or username is required."),
  password: zod.string().min(1, "Password is required."),
});

const useLogin = () => {
  const [visible, setVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState()
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields, isSubmitted },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "all",
  });

  const getFieldColor = (name) => {
    const hasInteracted = Boolean(
      touchedFields[name] || dirtyFields[name] || isSubmitted,
    );

    if (!hasInteracted) return "default";
    if (errors[name]) return "error";
    return "success";
  };

  const handleVisible = () => {
    setVisible(!visible);
  };

  const onSubmit = async (credential) => {
    setIsLoading(true);
    try {
      await login(credential);

      navigate("/dashboard");
    } catch (error) {
      setError(error.message)
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    visible,
    handleVisible,
    onSubmit,
    isLoading,
    getFieldColor,
    error
  };
};

export default useLogin;
