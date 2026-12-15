import React, { Suspense } from "react";
import AddNewJobsFormPage from "./AddNewJobsForm";
import { getLoggedInRecruiterCompany } from "@/lib/api/companies";

// The data is fetched here, inside <Suspense>
const AddJobContent = async () => {

    // get company data from here
  const company = await getLoggedInRecruiterCompany();

  return <AddNewJobsFormPage company={company} />;
};

const PostJobPage = () => {
  return (
    <div>
      <Suspense fallback={<div className="mt-6 h-64 animate-pulse rounded-xl border border-white/10 bg-[#111111]" />}>
        <AddJobContent />
      </Suspense>
    </div>
  );
};

export default PostJobPage;