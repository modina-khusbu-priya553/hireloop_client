'use server'

import { serverMutation } from "../core/server";

// create post job application for seeker
export const submitApplication = async (applicationData) =>{
  return serverMutation('/api/application', applicationData);
}