import { useState } from "react";
import {
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
  SidebarLogo,
  ThemeProvider,
} from "flowbite-react";
// import { ADMIN_MENU } from "./sidebarMenu.constant";
import { sidebarTheme } from "../../../../assets/js/theme";
import {
  HiOutlineViewGrid,
  HiOutlineChartPie,
  HiOutlineNewspaper,
  HiOutlineChatAlt,
  HiOutlineAdjustments,
  HiOutlineUserGroup,
  HiOutlineBookOpen,
} from "react-icons/hi";

const SidebarAdminLayout = ({ setIsOpen }) => {
  const [activeLink, setActiveLink] = useState("Dashboard");
  const handleClick = (menu) => {
    setActiveLink(menu);
    setIsOpen(false);
  };
  return (
    <ThemeProvider theme={sidebarTheme}>
      <Sidebar
        aria-label="Sidebar with logo branding example"
        className="h-screen border-r border-gray-100"
      >
        <SidebarLogo
          href="/dashboard"
          img="/purelib-logo.png"
          imgAlt="Purelib logo"
          className="flex justify-center mb-8 mt-2"
        />
        <SidebarItems>
          <SidebarItemGroup>
            <SidebarItem
              href="#"
              icon={HiOutlineChartPie}
              active={activeLink === "Dashboard"}
              onClick={() => handleClick("Dashboard")}
              className="pl-4"
            >
              Dashboard
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineBookOpen}
              className="pl-4"
              active={activeLink === "Books"}
              onClick={() => handleClick("Books")}
            >
              Books
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineNewspaper}
              className="pl-4"
              active={activeLink === "Articles"}
              onClick={() => handleClick("Articles")}
            >
              Articles
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineViewGrid}
              className="pl-4"
              active={activeLink === "Topics"}
              onClick={() => handleClick("Topics")}
            >
              Topics
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineChatAlt}
              className="pl-4"
              active={activeLink === "Quotes"}
              onClick={() => handleClick("Quotes")}
            >
              Quotes
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineAdjustments}
              className="pl-4"
              active={activeLink === "Settings"}
              onClick={() => handleClick("Settings")}
            >
              Settings
            </SidebarItem>
            <SidebarItem
              href="#"
              icon={HiOutlineUserGroup}
              className="pl-4"
              active={activeLink === "Users"}
              onClick={() => handleClick("Users")}
            >
              Users
            </SidebarItem>
          </SidebarItemGroup>
        </SidebarItems>
      </Sidebar>
    </ThemeProvider>
  );
};

export default SidebarAdminLayout;
