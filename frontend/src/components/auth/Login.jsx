import { Alert, Button, Card, Spinner, FloatingLabel } from "flowbite-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useLocalStorage } from "react-use";
import { HiEye, HiEyeSlash } from "react-icons/hi2";
import { login, getUser } from "@/services/authService";
import { cn } from "@/utils/cn";

export default function Login() {
  const [error, setError] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [, setToken] = useLocalStorage("token", "");
  const [, setUser] = useLocalStorage("user", "");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();
    const errors = {};

    if (identifier == "") errors.identifier = "Email or username is required.";
    if (password == "") errors.password = "Password is required.";

    if (Object.keys(errors).length > 0) {
      setError(errors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await login({ identifier, password });
      const result = await response.json();

      if (response.status != 200) {
        setError({ error: "Credential is not valid. Try again." });
        return;
      }

      setToken(result.data);

      const res = await getUser(result.data);
      if (response.status != 200) {
        setError({ error: response.message });
        console.log(error);
        return;
      }
      const user = await res.json();
      setUser(user.data);

      navigate("/dashboard");
    } catch (error) {
      setError({ error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="min-w-xs max-w-md lg:min-w-sm lg:p-4">
      <img
        alt="Purelib Logo"
        height="96"
        src="/purelib-logo.png"
        width="180"
        className="mb-8 mx-auto"
      />
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-start text-brand-dark dark:text-brand-light mb-2">
          Login
        </h1>
        <p className="text-start text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/auth/register"
            className="text-brand-primary hover:underline dark:text-brand-primary-light"
          >
            Register
          </Link>
        </p>
      </div>
      {error.error && (
        <Alert
          color="failure"
          className="text-xs"
          onDismiss={() => setError({ error: "" })}
        >
            {error.error}
        </Alert>
      )}
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <FloatingLabel
            variant="outlined"
            label="Email or Username"
            color={error.identifier ? "error" : "default"}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
          {error.identifier && (
            <p className="text-xs text-red-700 mt-1">{error.identifier}</p>
          )}
        </div>
        <div>
          <div className="relative">
            <FloatingLabel
              id="password"
              variant="outlined"
              label="Password"
              color={error.password ? "error" : "default"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={isVisible ? "text" : "password"}
            />
            <button
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              aria-label={
                isVisible ? "Sembunyikan password" : "Tampilkan password"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {isVisible ? (
                <HiEyeSlash
                  className={cn(
                    "h-5 w-5",
                    error.password ? "text-red-500" : "",
                  )}
                />
              ) : (
                <HiEye
                  className={cn(
                    "h-5 w-5",
                    error.password ? "text-red-500" : "",
                  )}
                />
              )}
            </button>
          </div>
          {error.password && (
            <p className="text-xs text-red-700 mt-1">{error.password}</p>
          )}
        </div>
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
            className="bg-brand-primary hover:bg-brand-secondary cursor-pointer"
            type="submit"
          >
            Login
          </Button>
        )}
      </form>
    </Card>
  );
}
