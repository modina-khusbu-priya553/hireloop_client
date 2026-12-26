

import { serverFetch, serverMutation } from "../core/server";

// create post job application for seeker
export const submitApplication = async (applicationData) =>{
  return serverMutation('/api/application', applicationData);
}


// GET job application data with specific job/applicant id

export const getJobApplicationDataByApplicant = async(applicantId) =>{
    return serverFetch(`/api/my/application?applicantId=${applicantId}`);
}