import {
  Card,
  Button,
  Spinner,
  FloatingLabel,
} from "flowbite-react";
import { HiEyeSlash, HiEye } from "react-icons/hi2";
import useRegister from "./useRegister";

const Register = () => {
  const {
    register,
    handleSubmit,
    errors,
    visible,
    handleVisible,
    handleRegisterSubmit,
    isLoading,
    getFieldColor,
  } = useRegister();

  return (
    <Card className="min-w-xs lg:min-w-md lg:p-6 my-4">
      <img
        alt="Purelib Logo"
        height="96"
        src="/purelib-logo.png"
        width="200"
        className="mb-8 mx-auto"
      />
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-start text-brand-dark dark:text-brand-light mb-2">
          Register
        </h1>
        <p className="text-start text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <a
            href="/auth/login"
            className="text-brand-primary hover:underline dark:text-brand-primary-light"
          >
            Log in
          </a>
        </p>
      </div>
      <form
        className="flex flex-col gap-4"
        method="post"
        onSubmit={handleSubmit(handleRegisterSubmit)}
      >
        <div>
          <FloatingLabel
            variant="outlined"
            label="Full Name"
            color={getFieldColor("fullName")}
            {...register("fullName")}
          />
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.fullName?.message}
          </p>
        </div>
        <div>
          <FloatingLabel
            variant="outlined"
            label="Email"
            color={getFieldColor("email")}
            {...register("email")}
          />
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.email?.message}
          </p>
        </div>
        <div>
          <FloatingLabel
            variant="outlined"
            label="Username"
            color={getFieldColor("username")}
            {...register("username")}
          />
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.username?.message}
          </p>
        </div>
        <div>
          <div className="relative">
            <FloatingLabel
              id="password"
              variant="outlined"
              label="Password"
              type={visible.password ? "text" : "password"}
              color={getFieldColor("password")}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => handleVisible("password")}
              aria-label={
                visible.password ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {visible.password ? (
                <HiEyeSlash className="h-5 w-5" />
              ) : (
                <HiEye className="h-5 w-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.password?.message}
          </p>
        </div>
        <div>
          <div className="relative">
            <FloatingLabel
              id="confirmPassword"
              variant="outlined"
              label="Confirm Password"
              type={visible.confirmPassword ? "text" : "password"}
              color={getFieldColor("confirmPassword")}
              {...register("confirmPassword")}
            />
            <button
              type="button"
              onClick={() => handleVisible("confirmPassword")}
              aria-label={
                visible.confirmPassword ? "Sembunyikan confirmPassword" : "Tampilkan confirmPassword"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {visible.confirmPassword ? (
                <HiEyeSlash className="h-5 w-5" />
              ) : (
                <HiEye className="h-5 w-5" />
              )}
            </button>
          </div>
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.confirmPassword?.message}
          </p>
        </div>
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
