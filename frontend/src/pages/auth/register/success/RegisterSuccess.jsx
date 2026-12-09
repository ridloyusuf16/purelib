import { Card, Button } from "flowbite-react";

const RegisterSuccess = () => {
  return (
    <Card>
      <div className="flex flex-col items-center justify-center p-8">
        <img src="/images/registration-success.svg" alt="" width="200" />

        <h2 className="font-bold text-lg text-brand-dark text-center mt-5">
          Create Account Success
        </h2>
        <p className="text-sm text-center text-slate-500 mt-2">
          Please check your email for account activation!
        </p>

        <Button as="a" href="/auth/login" className="text-sm bg-brand-primary hover:bg-brand-secondary mt-4">
          Back to Login
        </Button>
      </div>
    </Card>
  );
};

export default RegisterSuccess;
