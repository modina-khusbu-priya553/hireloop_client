"use server";

import { serverMutation } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// create post job api for recruiter
export const createJob = async (newJobData) => {
  const res = await fetch(`${baseUrl}/api/jobs`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(newJobData),
  });

  const text = await res.text();

  try {
    return JSON.parse(text);
  } catch {
    console.error("createJob failed:", res.status, `${baseUrl}/api/jobs`, text.slice(0, 200));
    return { error: `Server error ${res.status}` };
  }
};

