
import CompanyDetails from "@/components/Recruiter/Company Components/CompanyDetails";
import CompanyEmpty from "@/components/Recruiter/Company Components/CompanyEmpty";


const RecruiterCompanyPage = async () => {
  // TODO: get the recruiter's company from the API.
  // It stays null until a company is registered.
  const company = null;

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold">My Company</h1>
      <p className="mt-1 text-sm text-gray-400">Manage your company profile.</p>

      {/* Company details, or the register prompt if there is no company */}
      {company ? <CompanyDetails company={company} /> : <CompanyEmpty />}
    </div>
  );
};

export default RecruiterCompanyPage;