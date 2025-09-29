import { NavLink, useLocation } from "react-router-dom";
import { MdPeople, MdPets, MdHome } from "react-icons/md";

export const TabBarItem = ({ to, title, icon, isActive }) => (
  <li
    className={`rounded-lg mb-0.5 last:mb-0 bg-linear-to-b ${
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
      <div className="flex items-center flex-col justify-center px-4 md:px-8 py-2 ">
        <div className={`shrink-0 fill-current ${isActive ? "text-violet-500" : "text-gray-400 dark:text-gray-500"}`}>
          {icon}
        </div>
        <span className="text-sm font-medium lg:opacity-0 lg:sidebar-expanded:opacity-100 2xl:opacity-100 duration-200">
          {title}
        </span>
      </div>
    </NavLink>
  </li>
);

export const BottomTabBar = () => {
  const location = useLocation();
  const { pathname } = location;
  return (
    <div className="absolute bottom-0 left-0 right-0 block lg:hidden h-16 bg-white/90 dark:bg-gray-800/90">
      <ul className="flex justify-center">
        <TabBarItem to="/" title="Home" isActive={pathname === "/"} icon={<MdHome size={20} />} />
        <TabBarItem to="/users" title="Users" isActive={pathname.includes("users")} icon={<MdPeople size={20} />} />
        <TabBarItem to="/cats" title="Cats" isActive={pathname.includes("cats")} icon={<MdPets size={20} />} />
      </ul>
    </div>
  );
};
