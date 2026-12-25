import Image from "next/image";
import { Button } from "@heroui/react";
import { FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiTag } from "react-icons/fi";
import { getJobDetails } from "@/lib/api/jobs";
import Link from "next/link";

const currencySymbols = { USD: "$", EUR: "€", GBP: "£", INR: "₹", BDT: "৳" };

// One row in the overview box
const InfoRow = ({ Icon, label, value }) => (
  <div className="flex items-center gap-3">
    <Icon className="h-5 w-5 shrink-0 text-pink-300" />
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm text-white">{value}</p>
    </div>
  </div>
);

// One text section (responsibilities, requirements, benefits)
const Section = ({ title, text }) => (
  <div>
    <h2 className="text-lg font-semibold text-white">{title}</h2>
    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-gray-400">{text}</p>
  </div>
);

const JobDetailsPage = async ({ params }) => {
  const { id } = await params;
  const job = await getJobDetails(id);

  if (!job) {
    return <p className="py-20 text-center text-gray-400">Job not found.</p>;
  }

  // "€1000–€2000/month". The frequency can be "month" or "per month"
  const symbol = currencySymbols[job.currency] || job.currency;
  const frequency = job.salaryFrequency?.replace("per ", "");
  const salary = `${symbol}${job.minSalary}–${symbol}${job.maxSalary}${frequency ? `/${frequency}` : ""}`;

  const location = job.isRemote ? "Remote" : `${job.city}, ${job.country}`;

  const deadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "-";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 text-white sm:px-6 lg:px-8">
      {/* Header: logo, title, company */}
      <div className="flex items-center gap-4">
        {job.companyLogo ? (
          <Image src={job.companyLogo} alt={`${job.companyName} logo`} width={64} height={64} className="h-16 w-16 rounded-xl object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#5C53FE]/20 text-2xl font-semibold text-[#8F89FF]">
            {job.companyName?.charAt(0)}
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold">{job.title}</h1>
          <p className="mt-1 text-gray-400">{job.companyName}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Left: description */}
        <div className="space-y-8 rounded-2xl border border-white/10 bg-[#111111] p-6 lg:col-span-2">
          <Section title="Responsibilities" text={job.responsibilities} />
          <Section title="Requirements" text={job.requirements} />
          {job.benefits && <Section title="Benefits" text={job.benefits} />}
        </div>

        {/* Right: overview and apply button */}
        <div className="h-fit space-y-5 rounded-2xl border border-white/10 bg-[#111111] p-6">
          <h2 className="text-lg font-semibold">Job Overview</h2>
          <InfoRow Icon={FiTag} label="Category" value={job.category} />
          <InfoRow Icon={FiBriefcase} label="Job Type" value={job.jobType} />
          <InfoRow Icon={FiMapPin} label="Location" value={location} />
          <InfoRow Icon={FiDollarSign} label="Salary" value={salary} />
          <InfoRow Icon={FiClock} label="Apply before" value={deadline} />

          
        <Link
            href={`/jobs/${id}/apply`}
            className="flex w-full items-center justify-center 
            rounded-xl bg-[#5C53FE] px-6 py-3 text-sm font-semibold text-white 
            shadow-md transition-all duration-200 hover:bg-[#4A41E0] hover:shadow-lg active:scale-[0.98]"
            >
            Apply Now
        </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;