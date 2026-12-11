"use client"; // needed because we use useState

import { useState } from "react";
import DashboardNavbar from "@/components/RoleBasedDashboard/DashboardNavbar";
import DashboardSidebar from "@/components/RoleBasedDashboard/DashboardSidebar";

export default function DashboardLayout({ children }) {
  // Is the sidebar open on mobile? (on desktop it is always visible)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Left side: sidebar */}
      <DashboardSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Right side: top navbar and the page content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar onMenuClick={() => setSidebarOpen(true)} />

        {/* {children} is the current page, like /dashboard or /dashboard/my-jobs */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}