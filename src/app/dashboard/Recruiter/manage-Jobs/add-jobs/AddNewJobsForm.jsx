"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Button, FieldError, Fieldset, Form, Input, Label, ListBox, Select, TextArea, TextField } from "@heroui/react";
import { createJob } from "@/lib/actions/jobs";

const inputClass = "border border-white/10 bg-[#1c1c1e] text-white shadow-none placeholder:text-gray-500";
const labelClass = "text-sm text-gray-300";

const categories = ["Engineering & Tech", "Design", "Marketing", "Sales", "Finance", "Human Resources", "Other"];
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const currencies = ["USD", "EUR", "GBP", "INR", "BDT"];
const frequencies = ["per hour", "per month", "per year"];

const AddNewJobsForm = ({ company }) => {
  const router = useRouter();
  const [isRemote, setIsRemote] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = Object.fromEntries(new FormData(formEl));

    const payload = {
      ...form,
      minSalary: Number(form.minSalary),
      maxSalary: Number(form.maxSalary),
      isRemote,
      // city and country are disabled (not in the form) when the job is remote
      city: isRemote ? "" : form.city,
      country: isRemote ? "" : form.country,
      companyId: company?._id,
      companyName: company?.name,
      companyLogo: company?.logo,
      isPubliclyVisible: true,
      status: "active",
    };

    const res = await createJob(payload);

    if (res.insertedId) {
      toast.success("Job posted successfully");
      router.push("/dashboard/recruiter/manage-Jobs");
    } else {
      toast.error("Could not post the job. Please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-4xl text-white">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
        <div className="space-y-2">
          <p className="text-xs text-gray-400">
            <Link href="/dashboard/recruiter/manage-jobs">Manage Jobs</Link> {">"}{" "}
            <span className="text-[#8F89FF]">Create New Listing</span>
          </p>
          <div>
            <h1 className="mt-1 text-3xl font-bold">Post a New Job</h1>
            <p className="mt-1 text-sm text-gray-400">Fill in the details to attract qualified talent.</p>
          </div>

          <div className="border border-white/10 rounded-xl">
            <span className="flex items-center gap-1 p-2">
              <p className="text-sm text-gray-400">Posting as:</p>
              <h2 className="text-sm font-semibold">{company?.name}</h2>
            </span>
          </div>
        </div>
        <Button type="submit" form="add-job-form" className="bg-[#5C53FE] hover:bg-[#4A41E0]">
          Publish Job
        </Button>
      </div>

      {/* Company Status Alert before posting job */}

      {company.status?.toLowerCase() !== "approved" && (
        <div className="mt-8 rounded-lg border border-yellow-500 bg-yellow-500/10 p-4">
          <p className="text-sm text-yellow-300">
            Your company is not approved yet. Please wait for approval before posting jobs.
          </p>
        </div>
      )}

      {/*Conditional Post Job Form */}

      { company.status?.toLowerCase() === "approved" && <Form id="add-job-form" onSubmit={handleSubmit} className="mt-8 w-full gap-8">
        {/* 1. Basic information */}
        <Fieldset className="w-full">
          <Fieldset.Legend className="mb-4 text-sm font-semibold">1. Basic Information</Fieldset.Legend>
          <Fieldset.Group className="grid gap-4 md:grid-cols-2">
            <div className="md:col-span-2">
              <TextField isRequired name="title" fullWidth>
                <Label className={labelClass}>Job Title</Label>
                <Input placeholder="Frontend Developer" className={inputClass} />
                <FieldError />
              </TextField>
            </div>

            <TextField isReadOnly name="companyName" defaultValue={company?.name} fullWidth>
              <Label className={labelClass}>Company Name</Label>
              <Input className={inputClass} />
            </TextField>

            <Select isRequired name="category" placeholder="Select category" fullWidth>
              <Label className={labelClass}>Job Category</Label>
              <Select.Trigger className={inputClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <FieldError />
              <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
                <ListBox>
                  {categories.map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>

            {/* Job type */}
            <div className="md:col-span-2">
              <p className={`mb-1 ${labelClass}`}>Job Type</p>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {jobTypes.map((type, index) => (
                  <label key={type}>
                    <input type="radio" name="jobType" value={type} defaultChecked={index === 0} className="peer sr-only" />
                    <span className="block cursor-pointer rounded-lg border border-white/10 bg-[#1c1c1e] py-3 text-center text-sm text-gray-400 peer-checked:border-[#5C53FE] peer-checked:text-white">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </Fieldset.Group>
        </Fieldset>

        {/* 2. Location, salary and deadline */}
        <Fieldset className="w-full">
          <Fieldset.Legend className="mb-4 text-sm font-semibold">2. Location, Salary & Deadline</Fieldset.Legend>
          <Fieldset.Group className="grid gap-4 md:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-[#1c1c1e] p-3 text-sm md:col-span-2">
              <input type="checkbox" checked={isRemote} onChange={(e) => setIsRemote(e.target.checked)} />
              Remote work allowed
            </label>

            <TextField isRequired={!isRemote} isDisabled={isRemote} name="city" fullWidth>
              <Label className={labelClass}>City</Label>
              <Input placeholder="New York" className={inputClass} />
              <FieldError />
            </TextField>

            <TextField isRequired={!isRemote} isDisabled={isRemote} name="country" fullWidth>
              <Label className={labelClass}>Country</Label>
              <Input placeholder="USA" className={inputClass} />
              <FieldError />
            </TextField>

            <TextField isRequired name="minSalary" fullWidth>
              <Label className={labelClass}>Min Salary</Label>
              <Input type="number" min={0} placeholder="25" className={inputClass} />
              <FieldError />
            </TextField>

            <TextField isRequired name="maxSalary" fullWidth>
              <Label className={labelClass}>Max Salary</Label>
              <Input type="number" min={0} placeholder="40" className={inputClass} />
              <FieldError />
            </TextField>

            <Select name="currency" defaultValue="USD" fullWidth>
              <Label className={labelClass}>Currency</Label>
              <Select.Trigger className={inputClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
                <ListBox>
                  {currencies.map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>

            <Select name="salaryFrequency" defaultValue="per year" fullWidth>
              <Label className={labelClass}>Frequency</Label>
              <Select.Trigger className={inputClass}>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
                <ListBox>
                  {frequencies.map((item) => (
                    <ListBox.Item key={item} id={item} textValue={item}>
                      {item}
                      <ListBox.ItemIndicator />
                    </ListBox.Item>
                  ))}
                </ListBox>
              </Select.Popover>
            </Select>

            <div className="md:col-span-2">
              <TextField isRequired name="deadline" fullWidth>
                <Label className={labelClass}>Application Deadline</Label>
                <Input type="date" className={`${inputClass} scheme:dark`} />
                <FieldError />
              </TextField>
            </div>
          </Fieldset.Group>
        </Fieldset>

        {/* 3. Description */}
        <Fieldset className="w-full">
          <Fieldset.Legend className="mb-4 text-sm font-semibold">3. Responsibilities & Requirements</Fieldset.Legend>
          <Fieldset.Group className="grid gap-4">
            <TextField isRequired name="responsibilities" fullWidth>
              <Label className={labelClass}>Key Responsibilities</Label>
              <TextArea rows={4} placeholder="What will this person do every day?" className={`${inputClass} w-full`} />
              <FieldError />
            </TextField>

            <TextField isRequired name="requirements" fullWidth>
              <Label className={labelClass}>Qualifications & Requirements</Label>
              <TextArea rows={4} placeholder="Skills and experience needed" className={`${inputClass} w-full`} />
              <FieldError />
            </TextField>

            <TextField name="benefits" fullWidth>
              <Label className={labelClass}>Benefits (optional)</Label>
              <TextArea rows={3} placeholder="Health insurance, bonus..." className={`${inputClass} w-full`} />
            </TextField>
          </Fieldset.Group>
        </Fieldset>
      </Form>}
    </div>
  );
};

export default AddNewJobsForm;