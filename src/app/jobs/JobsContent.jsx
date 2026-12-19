"use client";

import { useState } from "react";
import JobCard from "@/components/Jobs/JobCard";
import JobSearchFilter, { initialFilters } from "@/components/Jobs/JobSearchFilter";

const JobsContent = ({ jobs = [] }) => {
  const [filters, setFilters] = useState(initialFilters);

  // Keep only the jobs that match the filters
  const keyword = filters.keyword.toLowerCase().trim();

  const filteredJobs = jobs.filter((job) => {
    if (keyword && !`${job.title} ${job.companyName}`.toLowerCase().includes(keyword)) return false;
    if (filters.category !== "all" && job.category !== filters.category) return false;
    if (filters.jobType !== "all" && job.jobType !== filters.jobType) return false;
    if (filters.workMode === "remote" && !job.isRemote) return false;
    if (filters.workMode === "onsite" && job.isRemote) return false;
    return true;
  });

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="space-y-3 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          Discover Your <span className="text-[#8F89FF]">Dream Job</span>
        </h1>
        <p className="mx-auto max-w-2xl text-gray-400">
          Explore opportunities from leading companies and find a job that matches your skills.
        </p>
      </div>

      {/* Search and filter */}
      <JobSearchFilter onFilterChange={setFilters} />

      {/* Results */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Available Jobs</h2>
          <p className="text-sm text-gray-400">{filteredJobs.length} jobs found</p>
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/20 py-16 text-center">
            <h3 className="text-lg font-semibold">No jobs found</h3>
            <p className="mt-2 text-sm text-gray-400">Try changing your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsContent;