import { Suspense } from "react";
import { getAllJobs } from "@/lib/api/jobs";
import JobsContent from "./JobsContent";

const JobsList = async () => {
  const jobs = await getAllJobs();

  return <JobsContent jobs={Array.isArray(jobs) ? jobs : []} />;
};

const JobPage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="py-20 text-center">
              <p className="animate-pulse text-gray-400">Loading jobs...</p>
            </div>
          }
        >
          <JobsList />
        </Suspense>
      </div>
    </div>
  );
};

export default JobPage;