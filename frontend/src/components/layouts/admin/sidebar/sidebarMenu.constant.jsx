import {
  HiOutlineBookOpen,
  HiOutlineHome,
  HiOutlineClipboardDocument,
  HiOutlineUserGroup,
} from "react-icons/hi2";

export const ADMIN_MENU = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: HiOutlineHome,
  },
  {
    id: "book",
    label: "Books",
    href: "/dashboard/books",
    icon: HiOutlineBookOpen,
  },
  {
    id: "loan",
    label: "Loans",
    href: "/dashboard/loans",
    icon: HiOutlineClipboardDocument,
  },
  {
    id: "user",
    label: "User",
    href: "/dashboard/users",
    icon: HiOutlineUserGroup,
  },
];

export const MEMBER_MENU = [];
