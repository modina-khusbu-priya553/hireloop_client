import Link from "next/link";
import { Button, buttonVariants } from "@heroui/react";
import { FiPlus } from "react-icons/fi";
import { getCompanyJobs } from "@/lib/api/jobs";
import JobTable from "@/components/Recruiter/JobTable";
import EmptyJob from "@/components/Recruiter/EmptyJob";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

const RecruiterManageJobsPage = async () => {

  // get company data
  const company= await getLoggedInRecruiterCompany();
  const companyId = company?._id

  // Jobs of this company from the API
  const data = await getCompanyJobs(companyId);
  const jobs = Array.isArray(data) ? data : [];

  // Plan limit. TODO: jobLimit will come from the company's plan (3 / 10 / 50)
  const jobLimit = 5;
  const activeJobs = jobs.filter((job) => job.status === "active").length;
  const isLimitReached = activeJobs >= jobLimit;

  return (
    <div className="text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Manage Jobs</h1>
          <p className="mt-1 text-sm text-gray-400">
            Active jobs: {activeJobs} of {jobLimit} used on your plan.
          </p>
        </div>

        {/* Post New Job: disabled when the plan limit is reached */}
        {isLimitReached ? (
          <Button isDisabled>
            <FiPlus /> Post New Job
          </Button>
        ) : (
          <Link
            href="/dashboard/recruiter/manage-Jobs/add-jobs"
            className={buttonVariants({ variant: "primary", className: "bg-[#5C53FE] hover:bg-[#4A41E0]" })}
          >
            <FiPlus /> Post New Job
          </Link>
        )}
      </div>

      {isLimitReached && (
        <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          You reached your plan limit of {jobLimit} active jobs. Close a job or upgrade your plan to post a new one.
        </p>
      )}

      {/* Table, or the empty message if there are no jobs */}
      {jobs.length === 0 ? <EmptyJob /> : <JobTable jobs={jobs} />}
    </div>
  );
};

export default RecruiterManageJobsPage;