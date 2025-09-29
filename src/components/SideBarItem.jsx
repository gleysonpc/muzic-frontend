import { NavLink } from "react-router-dom";

export const SideBarItem = ({ to, title, icon, isActive }) => (
  <li
    className={`pl-4 pr-3 py-2 rounded-lg mb-0.5 last:mb-0 bg-linear-to-r ${
      isActive && "from-violet-500/[0.12] dark:from-violet-500/[0.24] to-violet-500/[0.04]"
    }`}
  >
    <NavLink
      end
      to={to}
      className={`block text-gray-800 dark:text-gray-100 truncate transition duration-150 ${
        isActive ? "" : "hover:text-gray-900 dark:hover:text-white"
      }`}
    >
      <div className="flex items-center">
        <div className={`shrink-0 fill-current ${isActive ? "text-violet-500" : "text-gray-400 dark:text-gray-500"}`}>
          {icon}
        </div>
        <span className="text-sm font-medium ml-4 lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
          {title}
        </span>
      </div>
    </NavLink>
  </li>
);
