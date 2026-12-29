"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Button, buttonVariants } from "@heroui/react";
import logo from "../../../public/images/logo.png";
import { authClient } from "@/lib/auth-client";





const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/plans" }, 
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const { data: session} = authClient.useSession();
  const user = session?.user;

  // Remove Navbar when user is on their dashboard
  const pathname = usePathname();
  if (pathname.includes("dashboard")){
    return null;
  }


  // (/dashboard/seeker, /dashboard/recruiter or /dashboard/admin)
  const links = user
    ? [...navLinks, { label: "Dashboard", href: `/dashboard/${user.userRole || "seeker"}` }]
    : navLinks;

  

  // Handle sign out
  const handleSignOut = async () => {
    try {
      await authClient.signOut({
        fetchOptions: {
        onSuccess: () => {
          router.push("/signin"); // redirect to login page
        },
  },

      }); 

    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const closeMenu = () => setIsOpen(false);

  const linkClass = (href) =>
    `text-sm font-medium transition-colors hover:text-gray-400 ${
      pathname === href ? "text-gray-400" : "text-white"
    }`;

  return (
    <header className="sticky top-4 z-50 px-4">
      {/* Floating transparent black box */}
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-black/70 shadow-lg backdrop-blur-md">
        <nav className="flex h-16 items-center justify-between px-4 sm:px-6">
          <Link href="/" onClick={closeMenu} aria-label="Home">
            <Image src={logo} alt="Hireloop Logo" width={112} height={36} className="h-9 w-28 rounded-md" />
          </Link>

          {/* Desktop: links, divider, buttons (right side) */}
          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-6">
               {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="h-6 w-px bg-white/20" />


              {/* User Avatar */}
            {
              user ?
              <>
                <div className="flex items-center gap-3">
                  <Avatar size="sm" className="cursor-pointer ring-2 ring-teal-700/20">
                    <Avatar.Image alt={user?.name} src={user?.image} />
                    <Avatar.Fallback className="bg-teal-500/10 text-teal-700">
                      {user.name?.charAt(0)}
                    </Avatar.Fallback>
                  </Avatar>

                  <Button
                      onClick={handleSignOut}   
                      className={buttonVariants({
                      variant: "primary",
                      className: "bg-[#5C53FE] hover:bg-[#4A41E0]",})}>
                      Sign Out
                  </Button>


                </div>
              </> :<>
                <div className="flex items-center gap-3">
                  <Link
                    href="/signin"
                    className={buttonVariants({
                      variant: "ghost",
                      className: "text-[#5C53FE] hover:bg-[#4A41E0] hover:text-white",
                    })}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className={buttonVariants({
                      variant: "primary",
                      className: "bg-[#5C53FE] hover:bg-[#4A41E0]",
                    })}
                  >
                    Get Started
                  </Link>
                </div>
              </>
            }

            
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-md p-2 text-white md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d={isOpen ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <div id="mobile-menu" className="border-t border-white/10 px-4 py-4 md:hidden">
            <ul className="flex flex-col gap-4">
               {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={closeMenu} className={`block ${linkClass(link.href)}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Link
                href="/signin"
                onClick={closeMenu}
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full border-[#5C53FE] text-[#5C53FE] hover:bg-[#4A41E0] hover:text-white",
                })}
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                onClick={closeMenu}
                className={buttonVariants({
                  variant: "primary",
                  className: "w-full bg-[#5C53FE] hover:bg-[#4A41E0]",
                })}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}