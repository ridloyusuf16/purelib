import { useState } from "react";
import authService from "../../services/authService";
import { Card, Label, TextInput, Button, Spinner } from "flowbite-react";
import { HiEyeSlash, HiEye } from "react-icons/hi2";
import * as zod from "zod";
// import {useForm} from "react-hook-form";
// import {zodResolver} from "@hookform/resolvers/zod";


const registerSchema = zod.object({
  fullName: zod.string(),
//   email: zod.string().email({message: "Invalid email address"}),
//   username: zod.string().required({message: "Username is required"}),
//   password: zod.string().min(6, {message: "Password must be at least 6 characters"}),
//   confirmPassword: zod.string().min(6, {message: "Confirm Password must be at least 6 characters"}),
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords do not match",  
});

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState({
    password: false,
    confirmPassword: false,
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  // const { register, handleSubmit, formState: { errors } } = useForm({
  //   resolver: zodResolver(registerSchema),
  // });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   setError("");

  //   try{
  //     const result = await authService.register(formData);

  //     console.log("result", result);
  //   } catch {
  //     setError("An error occurred during registration.");
  //   } finally {
  //     setIsLoading(false);
  //   }

  // };

  const handleVisible = (field) => {
    setIsVisible((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <Card className="min-w-xs lg:min-w-md lg:p-4">
      <img
        alt="Purelib Logo"
        height="96"
        src="/purelib-logo.png"
        width="200"
        className="mb-8 mx-auto"
      />
      <p className="text-start text-sm text-gray-600 dark:text-gray-400">
        Already have an account?{" "}
        <a
          href="/auth/login"
          className="text-brand-primary hover:underline dark:text-brand-primary-light"
        >
          Log in
        </a>
      </p>
      <form
        className="flex flex-col gap-4"
        method="post"
        onSubmit={handleSubmit}
      >
        <div>
          <div className="mb-2 block">
            <Label htmlFor="fullName" className="text-brand-dark">
              Full Name
            </Label>
          </div>
          <TextInput
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Full Name"
            className="focus:border-brand-secondary"
            value={formData.fullName}
            onChange={handleChange}
            {...register("fullName")}
          />
          {errors.fullName && <p>{errors.fullName.message}</p>}
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="email" className="text-brand-dark">
              Email
            </Label>
          </div>
          <TextInput
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            className="focus:border-brand-secondary"
            value={formData.email}
            onChange={handleChange}
            {...register("email")}
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="username" className="text-brand-dark">
              Username
            </Label>
          </div>
          <TextInput
            id="username"
            name="username"
            type="text"
            placeholder="Username"
            className="focus:border-brand-secondary"
            value={formData.username}
            onChange={handleChange}
            {...register("username")}
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="password" className="text-brand-dark">
              Password
            </Label>
          </div>
          <div className="relative">
            <TextInput
              id="password"
              name="password"
              type={isVisible.password ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => handleVisible("password")}
              aria-label={
                isVisible.password ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {isVisible.password ? (
                <HiEyeSlash className="h-5 w-5" />
              ) : (
                <HiEye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
        <div className="mb-3">
          <div className="mb-2 block">
            <Label htmlFor="confirmPassword" className="text-brand-dark">
              Confirm Password
            </Label>
          </div>
          <div className="relative">
            <TextInput
              id="confirmPassword"
              name="confirmPassword"
              type={isVisible.confirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => handleVisible("confirmPassword")}
              aria-label={
                isVisible.confirmPassword ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {isVisible.confirmPassword ? (
                <HiEyeSlash className="h-5 w-5" />
              ) : (
                <HiEye className="h-5 w-5" />
              )}
            </button>
          </div>
          
        </div>
        {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
        {isLoading ? (
          <Button
            className="bg-brand-primary hover:bg-brand-secondary cursor-pointer"
            type="button"
            disabled={isLoading}
          >
            <Spinner
              size="sm"
              aria-label="Loading spinner"
              className="me-3"
              light
            />
            Loading...
          </Button>
        ) : (
          <Button
            className="bg-brand-primary hover:bg-brand-secondary"
            type="submit"
          >
            Register
          </Button>
        )}
      </form>
    </Card>
  );
};

export default Register;
