import { Navigate, Outlet } from "react-router";
// import { useAuth } from "../contexts/AuthContext";
import { useLocalStorage } from "react-use";

const ProtectedRoute = () => {
  // const { isAuthenticated, isLoading } = useAuth();

  const [user,] = useLocalStorage("user", "");
  // if (isLoading) {
  //   return <div>Loading...</div>;
  // }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
