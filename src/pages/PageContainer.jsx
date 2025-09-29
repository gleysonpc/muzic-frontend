import { useState } from "react";
import { Outlet } from "react-router";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { BottomTabBar } from "../components/BottomTabBar";

export function PageContainer() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <Outlet />
      </div>
      <BottomTabBar />
    </div>
  );
}
