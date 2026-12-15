import { Suspense } from "react";
import JobCard from "@/components/Jobs/JobCard";
import { getAllJobs } from "@/lib/api/jobs";

// Data is fetched here, inside <Suspense>
const JobsList = async () => {
  const jobs = await getAllJobs();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  );
};

const JobPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<p className="text-gray-400">Loading jobs...</p>}>
        <JobsList />
      </Suspense>
    </div>
  );
};

export default JobPage;