import { Outlet } from "react-router";
import DashboardSidebar from "./sidebar/DashboardSidebar";
import DashboardTopbar from "./sidebar/DashboardTopbar";
import { useState } from "react";
import { cn } from "@/utils/cn";

export default function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("Dashboard")

  return (
    <div className="max-w-screen-3xl 3xl:container flex bg-brand-light">
      <div
        className={cn(
          isOpen ? "block" : "hidden",
          "fixed z-50 lg:relative lg:block",
        )}
      >
        <DashboardSidebar setTitle={setTitle} setIsOpen={setIsOpen}/>
      </div>
      <div className="w-full h-screen">
        <DashboardTopbar title={title} setIsOpen={setIsOpen} isOpen={isOpen} />
        <div className="px-6 pt-6 bg-brand-light">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
