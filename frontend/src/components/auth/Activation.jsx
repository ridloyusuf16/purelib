import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Button, Spinner } from "flowbite-react";
import { activation } from "@/services/authService";

export default function Activation() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");
  const activatedCode = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    if (!code || activatedCode.current === code) return;
    activatedCode.current = code;

    const activateAccount = async () => {
      try {
        const response = await activation({ code });
        
        if (response.status != 200) {
            setStatus("failed");
            return;
        }

        setStatus("success");
      } catch (err) {
        console.error(err);
        setStatus("failed");
      }
    };

    activateAccount();
  }, [code]);

  if (status === "loading") {
    return (
        <div className="flex flex-col items-center justify-center p-8 gap-3">
          <Spinner size="lg" />
          <p className="text-sm text-slate-500">Activating your account...</p>
        </div>
    );
  }

  return (
      <div className="flex flex-col items-center justify-center p-8">
        <img
          src={
            status === "success"
              ? "/images/activation-success.svg"
              : "/images/activation-failed.svg"
          }
          alt=""
          width="300"
        />
        <h2 className="font-bold text-lg text-brand-dark text-center mt-6">
          {status === "success" ? "Activation Success" : "Activation Failed"}
        </h2>
        <p className="text-sm text-center text-slate-500 mt-2">
          {status === "success"
            ? "Thank you for register account in PureLib."
            : "Confirmation code is invalid."}
        </p>
        <Button
          as={Link}
          to="/auth/login"
          className="text-sm bg-brand-primary hover:bg-brand-secondary mt-4"
        >
          Back to Login
        </Button>
      </div>
  );
}