"use client";

import Link from "next/link";
import { Button, FieldError, Form, Input, Label, TextArea, TextField } from "@heroui/react";
import { submitApplication } from "@/lib/api/application";
import { toast } from "react-toastify";
import { useState } from "react";

const inputClass = "border border-white/10 bg-[#1c1c1e] text-white shadow-none placeholder:text-gray-500";
const labelClass = "text-sm text-gray-300";

const JobApplyForm = ({ job, applicant }) => {

    const [loading, setLoading] = useState(false);
  if (!job) {
    return <p className="py-20 text-center text-gray-400">Job not found.</p>;
  }

  //  send this data to the API
  const handleJobSubmit =  async(e) => {
    e.preventDefault();
    if (loading) return;

    const formElement = e.currentTarget;
    const form = Object.fromEntries(new FormData(formElement));

    const payload = {
        ...form,
        jobId: job?._id,
        jobTitle: job?.title,
        companyName: job?.companyName,
        applicantId: applicant?.id,
        applicantName: applicant?.name,
        applicantEmail: applicant?.email,
        status: 'applied',
    };

   

    // handle submit api
    try {
      setLoading(true);

      const res = await submitApplication(payload);

      if (res?.insertedId) {
        toast.success("Application submitted successfully!");
        formElement.reset();
      } else {
        toast.error(res?.message || "Application submission failed.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }

    
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link href={`/jobs/${job?._id}`} className="text-sm text-gray-400 hover:text-white">
          ← Back to job
        </Link>

        {/* Job and applicant info */}
        <h1 className="mt-4 text-3xl font-bold">Apply for {job.title}</h1>
        <p className="mt-1 text-gray-400">{job.companyName}</p>
        <p className="mt-4 text-sm text-gray-400">
          Applying as <span className="text-white">{applicant.name}</span> ({applicant.email})
        </p>

        {/* Form */}
        <Form onSubmit={handleJobSubmit} className="mt-8 flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#111111] p-6">
          <TextField isRequired name="resumeLink" type="url" fullWidth>
            <Label className={labelClass}>Resume Link</Label>
            <Input placeholder="https://drive.google.com/your-resume" className={inputClass} />
            <FieldError />
          </TextField>

          <TextField name="portfolioLink" type="url" fullWidth>
            <Label className={labelClass}>Portfolio or LinkedIn (optional)</Label>
            <Input placeholder="https://linkedin.com/in/your-name" className={inputClass} />
            <FieldError />
          </TextField>

          <TextField name="coverLetter" fullWidth>
            <Label className={labelClass}>Cover Letter (optional)</Label>
            <TextArea rows={5} placeholder="Tell the recruiter why you are a good fit..." className={`${inputClass} w-full`} />
          </TextField>

          <Button type="submit"
            isDisabled={loading} className="bg-[#5C53FE] hover:bg-[#4A41E0]">
            {loading ? "Submitting..." : "Submit Application"}
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default JobApplyForm;