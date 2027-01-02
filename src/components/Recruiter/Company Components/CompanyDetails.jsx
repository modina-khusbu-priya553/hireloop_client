import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@heroui/react";
import { FiEdit2, FiBriefcase, FiMapPin, FiUsers } from "react-icons/fi";
import CompanyStatusBadge from "./CompanyStatusBadge";

// One small info box (industry, location, employees)
const InfoItem = ({ Icon, label, value }) => (
  <div className="flex items-center gap-3 rounded-lg bg-[#1c1c1e] p-4">
    <Icon className="h-5 w-5 text-[#8F89FF]" />
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm text-white">{value || "-"}</p>
    </div>
  </div>
);

// company: { name, logo, industry, location, employeeCount, description, status }
const CompanyDetails = ({ company }) => {
  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-[#0e0b0b] p-6">
      {/* Top: logo, name, status and edit button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {company.logo ? (
            // unoptimized: the logo can come from any website, so no next.config.js setup is needed
            <Image
              src={company.logo}
              alt={`${company.name} logo`}
              width={64}
              height={64}
              unoptimized
              className="h-16 w-16 rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#5C53FE]/20 text-2xl font-semibold text-[#8F89FF]">
              {company.name?.charAt(0)}
            </div>
          )}
          <div className="flex gap-2 items-center">
            <h2 className="text-xl font-semibold text-white">{company.name}</h2>
            <div className="mt-1">
              <CompanyStatusBadge status={company.status} />
            </div>
          </div>
        </div>

        {/* Edit Company Details Button */}

        <Link
          href="/"
          className={buttonVariants({ variant: "outline", className: "border-white/20 text-white" })}
        >
          <FiEdit2 /> Edit Profile
        </Link>
      </div>

      {/* Message for pending or rejected company */}
      {company.status === "pending" && (
        <p className="mt-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
          Your company is waiting for admin approval. You can post jobs after it is approved.
        </p>
      )}
      {company.status === "rejected" && (
        <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          Your company was rejected. Please update your company information and try again.
        </p>
      )}

      {/* Industry, location, employees */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <InfoItem Icon={FiBriefcase} label="Industry" value={company.industry} />
        <InfoItem Icon={FiMapPin} label="Location" value={company.location} />
        <InfoItem Icon={FiUsers} label="Employees" value={company.employeeCount} />
      </div>

      {/* Description */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold text-white">About the company</h3>
        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-400">
          {company.description || "No description added yet."}
        </p>
      </div>
    </div>
  );
};

export default CompanyDetails;