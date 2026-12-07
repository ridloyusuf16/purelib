import { Button, Card, Spinner, Label, TextInput } from "flowbite-react";
import { HiEye, HiEyeSlash } from "react-icons/hi2";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext.jsx";

export default function Login() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });
  const navigate = useNavigate();
  const { login } = useAuth();

  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      console.log("formData", formData);
      await login(formData);
      navigate("/dashboard", { replace: true });
    } catch (e) {
      setError(
        e.response?.data?.message ||
        "Invalid email or password"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="min-w-xs lg:min-w-sm lg:p-4">
      <img
        alt="Purelib Logo"
        height="96"
        src="/purelib-logo.png"
        width="200"
        className="mb-4 mx-auto"
      />
      <p className="text-start text-sm text-gray-600 dark:text-gray-400">
        Don't have an account?{" "}
        <a
          href="/auth/register"
          className="text-brand-primary hover:underline dark:text-brand-primary-light"
        >
          Register
        </a>
      </p>
      <form
        className="flex flex-col gap-4"
        method="post"
        onSubmit={handleSubmit}
      >
        <div>
          <div className="mb-2 block">
            <Label htmlFor="identifier" className="text-brand-dark">
              Email
            </Label>
          </div>
          <TextInput
            id="identifier"
            name="identifier"
            type="text"
            placeholder="Email or username"
            className="focus:border-brand-secondary"
            value={formData.identifier}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <div className="mb-2 block">
            <Label htmlFor="password" className="text-brand-dark">
              Password
            </Label>
          </div>
          <div className="relative">
            <TextInput
              id="password"
              name="password"
              type={isVisible ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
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
                <HiEyeSlash className="h-5 w-5" />
              ) : (
                <HiEye className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
        {error && (
          <div className="text-red-500 text-sm mb-2">{error}</div>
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
}
