import Link from "next/link";
import Image from "next/image";
import { Card } from "@heroui/react";
import { FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiArrowRight } from "react-icons/fi";

const currencySymbols = { USD: "$", EUR: "€", GBP: "£", INR: "₹", BDT: "৳" };

// One small rounded label with an icon (location, job type, salary)
const Chip = ({ Icon, text }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-white">
    <Icon className="h-4 w-4 text-pink-300" />
    {text}
  </span>
);


const JobCard = ({ job }) => {
  const symbol = currencySymbols[job.currency] || job.currency;

  // "€27–€40/hour"
  const frequency = job.salaryFrequency?.replace("per ", "");
  const salary = `${symbol}${job.minSalary}–${symbol}${job.maxSalary}${frequency ? `/${frequency}` : ""}`;

  const location = job.isRemote ? "Remote" : `${job.city}, ${job.country}`;

  const deadline = job.deadline
    ? new Date(job.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";

  return (
    <Card className="h-full gap-4 rounded-3xl border border-white/5 bg-[#171717] p-6 text-white shadow-none">
      {/* Company logo and name */}
      <div className="flex items-center gap-3">
        {job.companyLogo ? (
          // unoptimized: the logo can come from any website
          <Image
            src={job.companyLogo}
            alt={`${job.companyName} logo`}
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5C53FE]/20 font-semibold text-[#8F89FF]">
            {job.companyName?.charAt(0)}
          </div>
        )}
        <p className="text-sm text-gray-300">{job.companyName}</p>
      </div>

      {/* Title and short description */}
      <div>
        <h3 className="text-2xl font-semibold">{job.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-400">{job.responsibilities}</p>
      </div>

      {/* Location, job type, salary */}
      <div className="flex flex-wrap gap-2">
        <Chip Icon={FiMapPin} text={location} />
        <Chip Icon={FiBriefcase} text={job.jobType} />
        <Chip Icon={FiDollarSign} text={salary} />
      </div>

      {/* Bottom: apply link and deadline */}
      <div className="mt-auto flex items-center justify-between pt-4">
        <Link
          href={`/jobs/${job._id}`}
          className="inline-flex items-center gap-2 font-medium transition-colors hover:text-[#8F89FF]"
        >
          Apply Now <FiArrowRight />
        </Link>

        {deadline && (
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <FiClock className="h-3 w-3" /> {deadline}
          </span>
        )}
      </div>
    </Card>
  );
};

export default JobCard;