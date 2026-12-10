import { createTheme } from "flowbite-react";

export const customTheme = createTheme({
  navbar: {
    link: {
      base: "block py-2 pl-3 pr-4 md:p-0",
      active: {
        on: "bg-brand-primary text-brand-background md:bg-transparent md:text-brand-primary",
        off: "border-b border-brand-light text-brand-dark hover:bg-brand-light md:border-0 md:hover:bg-transparent md:hover:text-brand-primary",
      },
    },
    bordered: {
      on: "border",
      off: ""
    },
  },
});

export const sidebarTheme = createTheme({
  sidebar: {
    item: {
        base: "group flex items-center justify-center rounded-lg p-2 text-base font-normal text-brand-dark hover:bg-brand-secondary hover:text-white dark:text-white dark:hover:bg-gray-700",
        active: "bg-brand-primary text-white hover:bg-brand-secondary font-medium",
        icon: {
            base: "h-5 w-5 shrink-0 text-brand-dark transition duration-75 group-hover:text-white dark:group-hover:text-white dark:group-hover:text-white",
            active: "text-white dark:text-gray-100"
        },
    },
  },
});
