import {
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Avatar,
  Button,
} from "flowbite-react";
import { HiOutlineMenu } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import { useLocalStorage } from "react-use";
import { Link } from "react-router";


const DashboardTopbar = ({ setIsOpen, isOpen, title }) => {
  const [user,] = useLocalStorage("user", "");

  return (
    <div className="bg-brand-background w-full h-14 flex flex-row items-center justify-between px-6">
      <div className="flex flex-row items-center gap-2">
        <Button
          color="light"
          className="bg-brand-background border-0 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <AiOutlineClose className="h-6 w-6" />
          ) : (
            <HiOutlineMenu className="h-6 w-6" />
          )}
        </Button>
        <h1 className="font-semibold text-xl text-brand-dark">{title}</h1>
      </div>
      <div className="flex flex-row gap-2">
        <Dropdown
          arrowIcon={false}
          inline
          label={
            <Avatar
              alt="User settings"
              img="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
              rounded
              className="cursor-pointer"
            />
          }
        >
          <DropdownHeader>
            <span className="block text-sm">{user.fullName}</span>
            <span className="block truncate text-sm font-medium">
              {user.email}
            </span>
          </DropdownHeader>
          <DropdownItem>Profile</DropdownItem>
          <DropdownItem>Cart</DropdownItem>
          <DropdownDivider />
          <DropdownItem as={Link} to="/logout" className="text-red-800 ">Logout</DropdownItem>
        </Dropdown>
        
      </div>
    </div>
  );
};

export default DashboardTopbar;
