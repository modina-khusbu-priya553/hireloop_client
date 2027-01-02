import CompanyDetails from "@/components/Recruiter/Company Components/CompanyDetails";
import CompanyEmpty from "@/components/Recruiter/Company Components/CompanyEmpty";
import { getRecruiterCompany } from "@/lib/api/companies";
import { getUserSession } from "@/lib/core/session";
import { Suspense } from "react";

const CompanyContent = async () => {
  // user info
  const user = await getUserSession();

  // company info. It stays null until a company is registered.
  let company = null;
  try {
    const companyData = await getRecruiterCompany(user?.id);
    company = companyData?._id ? companyData : null;
    

  } catch (error) {
    // e.g. the server sent an empty response because there is no company yet
    console.error("Could not get the company:", error);
  }
 

  return company ? <CompanyDetails company={company} recruiter={user} /> : <CompanyEmpty recruiter={user} company={company} />;
};

// Shown while the user and company data are loading
const CompanyLoading = () => (
  <div className="mt-6 h-64 animate-pulse rounded-xl border border-white/10 bg-[#111111]" />
);

const RecruiterCompanyPage = () => {
  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold">My Company</h1>
      <p className="mt-1 text-sm text-gray-400">Manage your company profile.</p>

      <Suspense fallback={<CompanyLoading />}>
        <CompanyContent />
      </Suspense>
    </div>
  );
};

export default RecruiterCompanyPage;