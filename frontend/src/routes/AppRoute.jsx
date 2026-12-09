import { Routes, Route } from "react-router";

import AdminLayout from "../components/layouts/AdminLayout.jsx";
import AuthLayout from "../components/layouts/AuthLayout.jsx";
import GuestLayout from "../components/layouts/PublicLayout.jsx";

import Login from "../pages/auth/login";
import Register from "../pages/auth/register/index.jsx";
import RegisterSuccess from "../pages/auth/register/success/index.jsx";
import Activation from "../pages/auth/activation/index.jsx";
import Home from "../pages/home/Home.jsx";

import GuestRoute from "./GuestRoute.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Dashboard from "../pages/dashboard/index.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Guest Routes */}
      <Route path="/" element={<GuestLayout />}>
        <Route index element={<Home />} />
      </Route>
      
      <Route element={<GuestRoute />}>
        <Route path="/auth" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="register/success" element={<RegisterSuccess />} />
          <Route path="activation" element={<Activation />} />
        </Route>
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
