import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../contexts/AuthContext.jsx";

const GuestRoute = () => {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default GuestRoute;