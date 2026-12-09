import { Button, Card, Spinner, FloatingLabel } from "flowbite-react";
import { HiEye, HiEyeSlash } from "react-icons/hi2";
import useLogin from "./useLogin.jsx";

const Login = () => {
  const {
    register,
    handleSubmit,
    errors,
    visible,
    handleVisible,
    onSubmit,
    isLoading,
    getFieldColor,
  } = useLogin();

  return (
    <Card className="min-w-xs lg:min-w-sm lg:p-4">
      <img
        alt="Purelib Logo"
        height="96"
        src="/purelib-logo.png"
        width="200"
        className="mb-8 mx-auto"
      />
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-start text-brand-dark dark:text-brand-light mb-2">
          Login
        </h1>
        <p className="text-start text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <a
            href="/auth/register"
            className="text-brand-primary hover:underline dark:text-brand-primary-light"
          >
            Register
          </a>
        </p>
      </div>
      <form
        className="flex flex-col gap-4"
        method="post"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <FloatingLabel
            variant="outlined"
            label="Email or Username"
            color={getFieldColor("identifier")}
            {...register("identifier")}
          />
          <p className="text-xs text-red-600 dark:text-red-400 mt-1">
            {errors.identifier?.message}
          </p>
        </div>
        <div>
          <div className="relative">
            <FloatingLabel
              id="password"
              variant="outlined"
              label="Password"
              type={visible ? "text" : "password"}
              color={getFieldColor("password")}
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => handleVisible("password")}
              aria-label={
                visible ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {visible ? (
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
        {errors.root?.message && (
          <div className="text-red-500 text-sm mb-2">
            {errors.root?.message}
          </div>
        )}
        {/* <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember">Remember me</Label>
                </div> */}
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
            Login
          </Button>
        )}
      </form>
    </Card>
  );
};

export default Login;
