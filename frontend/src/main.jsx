import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";

import AdminLayout from "./layouts/AdminLayout.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";
import Login from "./pages/auth/Login.jsx";

import GuestLayout from "./layouts/PublicLayout.jsx";
import Home from "./pages/Home.jsx";

import { AuthProvider } from "./contexts/AuthContext.jsx";
import GuestRoute from "./components/router/GuestRoute.jsx";
import ProtectedRoute from "./components/router/ProtectedRoute.jsx";

import './assets/css/style.css'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Guest Routes */}
          <Route element={<GuestRoute />}>
          <Route path="/" element={<GuestLayout />}>
            <Route index element={<Home />} />
          </Route>
          <Route path="/auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />}/>
          </Route>
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}/>
          </Route>


        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
