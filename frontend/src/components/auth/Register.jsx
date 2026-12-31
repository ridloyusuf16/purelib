import { Link } from "react-router";
import { Alert, Card, Button, Spinner, FloatingLabel } from "flowbite-react";
import { HiEyeSlash, HiEye } from "react-icons/hi2";
import { useState } from "react";
import { cn } from "@/utils/cn";
import { register } from "@/services/authService";

function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState({});
  const [visible, setVisible] = useState({
    password: false,
    confirmPassword: false,
  });
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function clearForm(){
    setFullName("")
    setEmail("")
    setUsername("")
    setPassword("")
    setConfirmPassword("")
  }
  const handleVisible = (field) => {
    setVisible((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = "Fullname is required.";
    if (!email.trim()) newErrors.email = "Email is required.";
    if (!username.trim()) newErrors.username = "Username is required.";
    if (!password) newErrors.password = "Password is required.";
    if (!confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Confirmation Password not match.";
    }

    setError(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    try {
      const response = await register({
        fullName,
        email,
        username,
        password,
        confirmPassword,
      });
      const result = await response.json();

      if (response.status != 200) {
        setError({ error: result.message });
        return;
      }

      clearForm();
      setIsSuccess(true);
    } catch (error) {
      setError({ error: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="min-w-xs max-w-md lg:min-w-md lg:p-6 my-4">
      <img
        alt="Purelib Logo"
        height="48"
        src="/purelib-logo.png"
        width="180"
        className="mb-6 mx-auto"
      />
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-start text-brand-dark dark:text-brand-light mb-2">
          Register
        </h1>
        <p className="text-start text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-brand-primary hover:underline dark:text-brand-primary-light"
          >
            Log in
          </Link>
        </p>
      </div>
      {error.error && (
        <Alert
          color="failure"
          className="text-sm"
          onDismiss={() => setError({ error: "" })}
        >
          <span className="font-medium">Error!</span>
          <br /> {error.error}
        </Alert>
      )}
      {isSuccess && (
        <Alert color="success" className="text-sm" onDismiss={() => setIsSuccess(false)} >
          <span className="font-medium">Registration success!</span><p className="text-xs mt-1">Check your email for account activation.</p>
        </Alert>
      )}
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <FloatingLabel
            variant="outlined"
            label="Full Name"
            color={error.fullName ? "error" : "default"}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          {error.fullName && (
            <p className="text-xs text-red-700 mt-1">{error.fullName}</p>
          )}
        </div>
        <div>
          <FloatingLabel
            variant="outlined"
            type="email"
            label="Email"
            color={error.email ? "error" : "default"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {error.email && (
            <p className="text-xs text-red-700 mt-1">{error.email}</p>
          )}
        </div>
        <div>
          <FloatingLabel
            variant="outlined"
            label="Username"
            color={error.username ? "error" : "default"}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {error.username && (
            <p className="text-xs text-red-700 mt-1">{error.username}</p>
          )}
        </div>
        <div>
          <div className="relative">
            <FloatingLabel
              id="password"
              variant="outlined"
              label="Password"
              color={error.password ? "error" : "default"}
              type={visible.password ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
        <div>
          <div className="relative">
            <FloatingLabel
              id="confirmPassword"
              variant="outlined"
              label="Confirm Password"
              color={error.confirmPassword ? "error" : "default"}
              type={visible.confirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => handleVisible("confirmPassword")}
              aria-label={
                visible.confirmPassword
                  ? "Sembunyikan confirmPassword"
                  : "Tampilkan confirmPassword"
              }
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {visible.confirmPassword ? (
                <HiEyeSlash
                  className={cn(
                    "h-5 w-5",
                    error.confirmPassword ? "text-red-500" : "",
                  )}
                />
              ) : (
                <HiEye
                  className={cn(
                    "h-5 w-5",
                    error.confirmPassword ? "text-red-500" : "",
                  )}
                />
              )}
            </button>
          </div>
          {error.confirmPassword && (
            <p className="text-xs text-red-700 mt-1">{error.confirmPassword}</p>
          )}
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
            className="bg-brand-primary hover:bg-brand-secondary hover:cursor-pointer"
            type="submit"
          >
            Register
          </Button>
        )}
      </form>
    </Card>
  );
}

export default Register;
