import { Routes, Route } from "react-router";

import AuthLayout from "../components/layouts/AuthLayout.jsx";
import GuestLayout from "../components/layouts/PublicLayout.jsx";
import DashboardLayout from "@/components/layouts/admin/DashboardLayout.jsx"

import Login from "@/components/auth/Login";
import Register from "@/components/auth/Register";
import Activation from "@/components/auth/Activation";
import Home from "../pages/home/Home.jsx";

import GuestRoute from "./GuestRoute.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Test from "../pages/Test.jsx";
import DashboardPage from "../pages/dashboard/index.jsx";
import BookListPage from "../pages/dashboard/book/BookListPage.jsx";
import BookDetailPage from "../pages/dashboard/book/BookDetailPage.jsx";
import AddBookPage from "../pages/dashboard/book/AddBookPage.jsx";
import Logout from "../components/auth/Logout.jsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/test" element={<Test/>} />
      {/* Guest Routes */}
      <Route path="/" element={<GuestLayout />}>
        <Route index element={<Home />} />
      </Route>
      
      <Route element={<GuestRoute />}>
        <Route path="/auth" element={<AuthLayout />}>
          <Route index path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="activation" element={<Activation />} />
        </Route>
      </Route>
      <Route path="/logout" element={<Logout/>} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardPage/>} />
            <Route path="books" element={<BookListPage/>}/>
            <Route path="books/create" element={<AddBookPage/>}/>
            <Route path="books/:id" element={<BookDetailPage/>}/>
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
