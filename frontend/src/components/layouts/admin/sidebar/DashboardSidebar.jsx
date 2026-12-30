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
import { Link, useLocation, useNavigate } from "react-router";

const SidebarAdminLayout = ({ setIsOpen, setTitle }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleClick = (title) => {
    setIsOpen(false)
    setTitle(title)
  }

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
          onClick={(e) => {
            e.preventDefault();
            setIsOpen(false);
            setTitle("Dashboard")
            navigate("/dashboard");
          }}
        />
        <SidebarItems>
          <SidebarItemGroup>
            <SidebarItem
              as={Link}
              to="/dashboard"
              icon={HiOutlineChartPie}
              className="pl-4"
              active={pathname === "/dashboard"}
              onClick={() => handleClick("Dashboard")}
            >
              Dashboard
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/books"
              icon={HiOutlineBookOpen}
              className="pl-4"
              active={pathname.startsWith("/dashboard/books")}
              onClick={() => handleClick("Book")}
            >
              Books
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/article"
              icon={HiOutlineNewspaper}
              className="pl-4"
              active={pathname == "/dashboard/article"}
              onClick={() => handleClick("Article")}
            >
              Articles
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/topics"
              icon={HiOutlineViewGrid}
              className="pl-4"
              active={pathname === "/dashboard/topic"}
              onClick={() => handleClick()}
            >
              Topics
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/quotes"
              icon={HiOutlineChatAlt}
              className="pl-4"
              active={pathname === "/dashboard/quote"}
              onClick={() => handleClick()}
            >
              Quotes
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/setting"
              icon={HiOutlineAdjustments}
              className="pl-4"
              active={pathname === "/dashboard/setting"}
              onClick={() => handleClick()}
            >
              Settings
            </SidebarItem>
            <SidebarItem
              as={Link}
              to="/dashboard/user"
              icon={HiOutlineUserGroup}
              className="pl-4"
              active={pathname === "/dashboard/user"}
              onClick={() => handleClick()}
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
