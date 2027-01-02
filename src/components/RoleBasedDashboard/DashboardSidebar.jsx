"use client"; // needed because we use hooks (useState, useEffect, session)

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import logo from "../../../public/images/logo.png";

// Dashboard links for each role. Add or remove links here.
const navMenu = {
  seeker: [
    { title: "Dashboard", path: "/dashboard/seeker" },
    { title: "Jobs", path: "/dashboard/seeker/jobs" },
    { title: "Applications", path: "/dashboard/seeker/applications" },
    { title: "Settings", path: "/dashboard/seeker/settings" },
    { title: "Saved Jobs", path: "/dashboard/seeker/saved-Jobs" },
    { title: "Billing", path: "/dashboard/seeker/billing" },
  ],
  recruiter: [
    { title: "Dashboard", path: "/dashboard/recruiter" },
    { title: "Manage Jobs", path: "/dashboard/recruiter/manage-Jobs" },
    {title: "Add Job", path: "/dashboard/recruiter/manage-Jobs/add-jobs"},
    {title: "Company", path: "/dashboard/recruiter/company"},
    { title: "Applications", path: "/dashboard/recruiter/applications" },
    { title: "Settings", path: "/dashboard/recruiter/settings" },
  ],
  admin: [
    { title: "Dashboard", path: "/dashboard/admin" },
    { title: "Manage Users", path: "/dashboard/admin/manage-users" },
    { title: "Settings", path: "/dashboard/admin/settings" },
    { title: "Companies", path: "/dashboard/admin/companies" },
    { title: "Payment", path: "/dashboard/admin/payment" },
    { title: "Jobs", path: "/dashboard/admin/jobs" },
  ],
};

// Public page links, shown for every role
const publicLinks = [
  { title: "Home", path: "/" },
  { title: "Browse Jobs", path: "/jobs" },
  { title: "Companies", path: "/company" },
  { title: "Pricing", path: "/pricing" },
];

// mobileOpen: true when the sidebar is open on mobile (comes from layout.jsx)
// onClose: function to close the sidebar on mobile (comes from layout.jsx)
export default function DashboardSidebar({ mobileOpen, onClose }) {
  const router = useRouter();
  const pathname = usePathname(); // current page URL, used to highlight the active link

  // Get the logged in user from Better Auth
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = user?.userRole; 

  // If the session finished loading and there is no user, send them to sign in
  useEffect(() => {
    if (!isPending && !user) router.replace("/signin");
  }, [isPending, user, router]);

  // End the session, then go to the homepage
  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/signin");
    router.refresh();
  };

  // Show a list of links. The link for the current page is purple.
  // The first role link (Dashboard) must match exactly, others also match their sub pages.
  // Clicking a link also closes the sidebar on mobile.
  const renderLinks = (links, isRoleMenu) =>
    links.map((link, index) => {
      const active =
        isRoleMenu && index > 0
          ? pathname.startsWith(link.path)
          : pathname === link.path;

      return (
        <Link
          key={link.path}
          href={link.path}
          onClick={onClose}
          className={`block rounded-lg px-3 py-2 text-sm ${
            active ? "bg-[#5C53FE] text-white" : "text-gray-400 hover:bg-white/10 hover:text-white"
          }`}
        >
          {link.title}
        </Link>
      );
    });

  return (
    <>
      {/* Dark background behind the sidebar on mobile. Click it to close the sidebar. */}
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} />}

      {/* Sidebar:
          mobile  = fixed, slides in and out (translate-x)
          desktop = lg:static, always visible */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-black p-4 text-white transition-transform lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <Link href="/" onClick={onClose}>
          <Image src={logo} alt="Hireloop Logo" width={112} height={36} className="h-9 w-28" />
        </Link>

        {/* User info: avatar, name, email, role (always shown) */}
        <div className="mt-6 flex items-center gap-3 rounded-xl bg-white/5 p-3 text-white">
          <Avatar size="md">
            <Avatar.Image alt={user?.name || "User"} src={user?.image} />

            {/* If there is no image, show the first letter of the name */}
            <Avatar.Fallback className="bg-[#5C53FE] text-white">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </Avatar.Fallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name || (isPending ? "Loading..." : "User")}
            </p>
            <p className="truncate text-xs text-gray-400">{user?.email}</p>
            <p className="text-xs capitalize text-[#8F89FF]">{role}</p>
          </div>
        </div>

        {/* Links: first the role links, then a line, then the public links */}
        <nav className="mt-6 flex-1 space-y-1 overflow-y-auto">
          {/* If the role is missing or unknown, use the seeker links */}
          {renderLinks(navMenu[user?.userRole] || navMenu.seeker, true)}
          <hr className="my-4 border-white/10" />
          {renderLinks(publicLinks, false)}
        </nav>

        {/* Logout button at the bottom */}
        <Button onPress={handleLogout} className="w-full bg-[#5C53FE]">
          Logout
        </Button>
      </aside>
    </>
  );
}