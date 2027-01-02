import { FiBriefcase } from "react-icons/fi";
import CompanyRegisterModal from "./CompanyRegisterModal";

// Shown when the recruiter has not registered a company yet
const CompanyEmpty = ({ recruiter, company}) => {
  return (
    <div className="mt-6 flex flex-col items-center rounded-xl border border-white/10 bg-[#111111] px-6 py-14 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5C53FE]/20 text-[#8F89FF]">
        <FiBriefcase className="h-6 w-6" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-white">No company registered yet</h2>
      <p className="mt-1 max-w-sm text-sm text-gray-400">
        Register your company to start posting jobs. An admin will review and approve it.
      </p>

      
      <CompanyRegisterModal recruiter={recruiter} company={company} />
    </div>
  );
};

export default CompanyEmpty;