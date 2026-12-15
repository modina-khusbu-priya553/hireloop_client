import { serverFetch } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// get the company data not all or not the create one but with the company id one


export const getCompanyJobs = async (companyId, status = 'active') => {
    const res = await fetch(
        `${baseUrl}/api/jobs?companyId=${companyId}&status=${status}`,
        {
            cache: 'no-store',
        }
    );

    return res.json();
};

// GET api for all jobs

export const getAllJobs = async () => {
    return serverFetch(`/api/jobs`);
};
