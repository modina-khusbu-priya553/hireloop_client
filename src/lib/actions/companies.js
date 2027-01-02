'use server'

import { revalidatePath } from "next/cache"
import { serverMutation } from "../core/server"

export const createCompany = async (newCompanyData) =>{
    return serverMutation('/api/companies', newCompanyData)
}


// Update Api for Updating company status by Admin,
    // method is PATCH because we are updating the status of the company, not creating a new one
export const UpdatedCompanyStatus = async(companyId, updatedData) =>{
    const result = await serverMutation(`/api/companies/${companyId}`, updatedData, "PATCH");
    revalidatePath('/dashboard/admin/companies'); // Refresh the page after updating the company status
    return result;
}