import { Outlet } from "react-router";

export default function AuthLayout(){
    return(
        <div className="min-h-screen flex justify-center items-center bg-[#eaf0eb]">
            <Outlet />
        </div>
    )
}