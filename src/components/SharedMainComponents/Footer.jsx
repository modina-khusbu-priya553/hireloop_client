"use client";
import React from 'react';
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaPinterestP, FaLinkedinIn } from "react-icons/fa6";
import logo from "../../../public/images/logo.png";
import { usePathname } from 'next/navigation';

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Job discovery", href: "/jobs" },
      { label: "Worker AI", href: "/worker-ai" },
      { label: "Companies", href: "/company" },
      { label: "Salary data", href: "/salary-data" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { label: "Help center", href: "/help" },
      { label: "Career library", href: "/career-library" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brand Guideline", href: "/brand-guideline" },
      { label: "Newsroom", href: "/newsroom" },
    ],
  },
];

// Replace "#" with your real social page links
const socialLinks = [
  { label: "Facebook", href: "#", Icon: FaFacebookF, color: "text-gray-400" },
  { label: "Pinterest", href: "#", Icon: FaPinterestP, color: "text-[#5C53FE]" },
  { label: "LinkedIn", href: "#", Icon: FaLinkedinIn, color: "text-gray-400" },
];

const Footer = () => {

    // Remove Footer when user is on their dashboard
    const pathname = usePathname();
    if (pathname.includes("dashboard")){
      return null;
    }
    return (
    <footer className="bg-black text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top: logo on the left, link columns on the right */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Link href="/" aria-label="Home">
              <Image src={logo} alt="Hireloop Logo" width={112} height={36} className="h-9 w-28 rounded-md" />
            </Link>
            <p className="mt-4 text-sm leading-6">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-16">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold text-[#5C53FE]">{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: social icons on the left, copyright on the right */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-6 md:flex-row md:justify-between">
          <div className="flex gap-3">
            {socialLinks.map(({ label, href, Icon, color }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={`rounded-md bg-white/10 p-2 transition-colors hover:bg-white/20 ${color}`}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>

          <p className="text-center text-sm">
            Copyright 2024 — Hireloop{" "}
            <Link href="/terms" className="hover:text-white">
              Terms & Policy
            </Link>{" "}
            -{" "}
            <Link href="/privacy" className="hover:text-white">
              Privacy Guideline
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;