import { useEffect, useState } from "react";
import { useSearchParams} from "react-router";
import { Card, Button } from "flowbite-react";
import authService from "../../../features/auth/authService";

export default function ActivationPage() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");

  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isMounted = true;

    const activateAccount = async () => {
      try {
        const payload = {
          code: code,
        };
        const response = await authService.activation(payload);

        if (!isMounted) return;
        if (!response.status == 200) {
          setStatus("failed");
          return;
        }

        setStatus("success");
      } catch (err) {
        if (!isMounted) return;
        setStatus("failed");
        console.error(err)
      }
    };

    activateAccount();

    return () => {
      isMounted = false;
    };
  }, [code]);

  return (
    <Card>
      <div className="flex flex-col items-center justify-center p-8">
        <img src={status == "success" ? "/images/activation-success.svg" : "/images/activation-failed.svg"} alt="" width="300" />
        <h2 className="font-bold text-lg text-brand-dark text-center mt-6">
          {status == "success" ? "Activation Success" : "Activation Failed"}
        </h2>
        <p className="text-sm text-center text-slate-500 mt-2">
          {status == "success" ? "Thank you for register account in PureLib" : "Confirmation code is invalid"}
        </p>
        <Button
          as="a"
          href="/auth/login"
          className="text-sm bg-brand-primary hover:bg-brand-secondary mt-4"
        >
          Back to Login
        </Button>
      </div>
    </Card>
  );
}
