import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import authService from "../../../features/auth/authService.js";
import { useNavigate } from "react-router";

const useRegister = () => {
  const [visible, setVisible] = useState({
    password: false,
    confirmPassword: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate()

  const registerSchema = zod
    .object({
      // fullName: zod.string().min(1, { message: "Full Name is required" }),
      fullName: zod
        .string()
        .min(1, "Full Name is required")
        .regex(
          /^[a-zA-Z\s]+$/,
          "Full Name can only contain letters and spaces",
        ),
      email: zod
        .string()
        .min(1, "Email is required")
        .email({ message: "Invalid email address" }),
      username: zod.string().min(1, { message: "Username is required" }),
      password: zod
        .string()
        .min(1, { message: "Password is required" })
        .min(6, { message: "Password must be at least 6 characters" }),
      confirmPassword: zod
        .string()
        .min(1, { message: "Confirm Password is required" }),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    });

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields, isSubmitted },
  } = useForm({
    resolver: zodResolver(registerSchema),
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

  const handleVisible = (field) => {
    setVisible((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const handleRegisterSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await authService.register(data);

      navigate('/auth/register/success')
      return result;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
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
    handleRegisterSubmit,
    isLoading,
    getFieldColor,
  };
};

export default useRegister;
