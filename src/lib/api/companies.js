import { serverFetch } from "../core/server";
import { getUserSession } from "../core/session";


// get all companies for the admin dashboard
export const getAllCompanies = async() =>{
    return serverFetch(`/api/companies`);
}

// get the company data not all or not the create one but with the company id one


export const getRecruiterCompany = async (recruiterId) => {
    return serverFetch(`/api/my/companies?recruiterId=${recruiterId}`);
};


// Company user session 

export const getLoggedInRecruiterCompany = async () =>{
    const user = await getUserSession();
    return getRecruiterCompany(user?.id);

}