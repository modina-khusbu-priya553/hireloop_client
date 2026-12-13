import Link from "next/link";
import { buttonVariants } from "@heroui/react";
import { FiBriefcase, FiPlus } from "react-icons/fi";

// Shown when the recruiter has not registered a company yet
const CompanyEmpty = () => {
  return (
    <div className="mt-6 flex flex-col items-center rounded-xl border border-white/10 bg-[#111111] px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5C53FE]/20 text-[#8F89FF]">
        <FiBriefcase className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-white">No company registered yet</h2>
      <p className="mt-1 max-w-sm text-sm text-gray-400">
        Register your company to start posting jobs. An admin will review and approve it.
      </p>
      <Link
        href="/dashboard/recruiter/company/register"
        className={buttonVariants({ variant: "primary", className: "mt-6 bg-[#5C53FE] hover:bg-[#4A41E0]" })}
      >
        <FiPlus /> Register Company
      </Link>
    </div>
  );
};

export default CompanyEmpty;