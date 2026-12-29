import Link from "next/link";
import { buttonVariants } from "@heroui/react";

// Shown when the seeker has not applied to any job yet
const EmptyApplications = () => {
  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-[#111111] p-10 text-center">
      <p className="text-gray-400">You have not applied to any job yet.</p>
      <Link href="/jobs" className={buttonVariants({ variant: "primary", className: "mt-4 bg-[#5C53FE] hover:bg-[#4A41E0]" })}>
        Browse Jobs
      </Link>
    </div>
  );
};

export default EmptyApplications;