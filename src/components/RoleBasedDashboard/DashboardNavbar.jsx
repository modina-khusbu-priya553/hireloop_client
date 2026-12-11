"use client";

import Link from "next/link";
import Image from "next/image";
import { Avatar } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import logo from "../../../public/images/logo.png";

// onMenuClick: function that opens the sidebar on mobile (comes from layout.jsx)
export default function DashboardNavbar({ onMenuClick }) {
  // Logged in user (for the name, role and image on the right)
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const role = user?.userRole; 
  

  return (
    <header className="flex h-16 items-center gap-3 border-b border-white/10 bg-black px-4 text-white">
      {/* Menu button, only visible on mobile */}
      <button type="button" onClick={onMenuClick} aria-label="Open menu" className="text-2xl lg:hidden">
        ☰
      </button>

      {/* Logo (on desktop the sidebar already has the logo, so it is hidden there) */}
      <Link href="/" className="lg:hidden">
        <Image src={logo} alt="Hireloop Logo" width={100} height={30} className="h-9 w-28" />
      </Link>

      {/* Search: submits to the /jobs page, like /jobs?q=react */}
      <form action="/jobs" className="w-full max-w-md">
        <input
          name="q"
          type="search"
          placeholder="Search jobs, companies..."
          className="w-full rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-gray-400 focus:border-[#5C53FE]"
        />
      </form>

      {/* Right side: user image, name and role */}
      <div className="ml-auto flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs capitalize text-[#8F89FF]">{role}</p>
        </div>
        <Avatar size="sm">
          <Avatar.Image alt={user?.name || "User"} src={user?.image} />
          <Avatar.Fallback className="bg-[#5C53FE] text-white">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </Avatar.Fallback>
        </Avatar>
      </div>
    </header>
  );
}