"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Button, FieldError, Fieldset, Form, Input, Label, ListBox, Select, TextArea, TextField,
} from "@heroui/react";
import { FiArrowRight, FiGlobe } from "react-icons/fi";
import { createJob } from "@/lib/actions/jobs";
import { toast } from "react-toastify";
import { redirect } from "next/navigation";

// Dark styles shared by all inputs
const inputClass = "border border-white/10 bg-[#1c1c1e] text-white shadow-none placeholder:text-gray-500";
const labelClass = "text-sm text-gray-300";
const legendClass =
  "mb-4 flex items-center gap-2 text-sm font-semibold text-white before:h-1.5 before:w-1.5 before:rounded-full before:bg-[#5C53FE]";

const categories = [
  "Engineering & Tech", "Design", "Marketing", "Sales", "Finance",
  "Human Resources", "Customer Support", "Operations", "Other",
];
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const currencies = ["USD", "EUR", "GBP", "INR", "BDT"];
const frequencies = [
  { id: "hour", label: "per hour" },
  { id: "month", label: "per month" },
  { id: "year", label: "per year" },
];

// One text input
function Field({ label, name, placeholder, type = "text", isRequired, isDisabled, isReadOnly, defaultValue, min }) {
  return (
    <TextField name={name} defaultValue={defaultValue} isRequired={isRequired} isDisabled={isDisabled} isReadOnly={isReadOnly} fullWidth className="w-full">
      <Label className={labelClass}>{label}</Label>
      <Input
        type={type}
        min={min}
        placeholder={placeholder}
        className={`${inputClass} ${type === "date" ? "[color-scheme:dark]" : ""}`}
      />
      <FieldError />
    </TextField>
  );
}

// One textarea
function AreaField({ label, name, placeholder, isRequired, rows = 4 }) {
  return (
    <TextField name={name} isRequired={isRequired} fullWidth className="w-full">
      <Label className={labelClass}>{label}</Label>
      <TextArea rows={rows} placeholder={placeholder} className={`${inputClass} w-full`} />
      <FieldError />
    </TextField>
  );
}

// One dropdown. options: [{ id, label }]
function SelectField({ label, name, options, defaultValue, placeholder, isRequired }) {
  return (
    <Select name={name} isRequired={isRequired} defaultValue={defaultValue} placeholder={placeholder} fullWidth>
      <Label className={labelClass}>{label}</Label>
      <Select.Trigger className={inputClass}>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <FieldError />
      <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
        <ListBox>
          {options.map((option) => (
            <ListBox.Item key={option.id} id={option.id} textValue={option.label} className="text-white">
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}

const toOptions = (list) => list.map((item) => ({ id: item, label: item }));

const AddNewJobsForm = ({company}) => {
  const [isRemote, setIsRemote] = useState(false);

  // Earliest date allowed for the deadline (today)
  const today = new Date().toISOString().split("T")[0];

 const handleSubmit = async (e) => {
  e.preventDefault();
  const formEl = e.currentTarget; 
  const form = Object.fromEntries(new FormData(formEl));

  // Data to send to the API
  const payload = {
    ...form,
    minSalary: Number(form.minSalary),
    maxSalary: Number(form.maxSalary),
    isRemote,
    city: isRemote ? "" : form.city.trim(),
    country: isRemote ? "" : form.country.trim(),
    isPubliclyVisible: true,
    status: "active",
    companyId: "company_123",
  };

  const res = await createJob(payload);

  if (res.insertedId) {
    toast.success("Job posted successfully");
    formEl.reset();
    setIsRemote(false);
    redirect("/dashboard/recruiter/company")
  } else {
    toast.error("Could not post the job. Please try again.");
  }

  console.log(payload);
};

  return (
    <div>
        {/* Header */}
        <div className="flex w-full items-start justify-between gap-4 border-b border-white/10 pb-6">
            <div>
            <p className="text-xs text-gray-400">
                <Link href="/dashboard/recruiter/manage-jobs">Manage Jobs</Link>
                {" > "}
                <span className="text-[#8F89FF]">Create New Listing</span>
            </p>
            <h1 className="mt-1 text-3xl font-bold">Post a New Job</h1>
            <p className="mt-1 text-sm text-gray-400">
                Fill in the position specifications to attract qualified talent across our network.
            </p>
            </div>
            <Button type="submit" form="add-job-form" className="bg-[#5C53FE] hover:bg-[#4A41E0]">
            Publish Job <FiArrowRight />
            </Button>
        </div>
        <Form onSubmit={handleSubmit} id="add-job-form" className="mx-auto max-w-4xl text-white ">
        

        {/* 1. Basic information */}
        <Fieldset className="w-full mt-10">
            <Fieldset.Legend className={legendClass}>1. Basic Information</Fieldset.Legend>
            <Fieldset.Group className="grid gap-4 md:grid-cols-2">

            <div className="md:col-span-2">
                <Field label="Job Title" name="title" placeholder="Frontend Developer" isRequired />
            </div>
            {/* TODO: Later this will come from the recruiter's company */}
            <Field label="Company Name" name="companyName" defaultValue="HirePulse Network" isReadOnly />
            <SelectField label="Job Category" name="category" options={toOptions(categories)} placeholder="Select category" isRequired />

            {/* Job type: 4 radio buttons */}
            <div className="md:col-span-2">
                <p className={`mb-1 ${labelClass}`}>Job Type</p>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                {jobTypes.map((type, index) => (
                    <label key={type} className="cursor-pointer">
                    <input type="radio" name="jobType" value={type} defaultChecked={index === 0} className="peer sr-only" />
                    <span className="block rounded-lg border border-white/10 bg-[#1c1c1e] py-3 text-center text-sm text-gray-400 peer-checked:border-[#5C53FE] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#5C53FE]">
                        {type}
                    </span>
                    </label>
                ))}
                </div>
            </div>
            </Fieldset.Group>
        </Fieldset>

        {/* 2. Location, salary and deadline */}
        <Fieldset className="w-full mt-10">
            <Fieldset.Legend className={legendClass}>2. Location, Compensation & Timeline</Fieldset.Legend>
            <Fieldset.Group className="grid gap-4 md:grid-cols-2">
            {/* Remote toggle */}
            <div className="flex items-center justify-between rounded-lg bg-[#1c1c1e] p-3 md:col-span-2">
                <div className="flex items-center gap-3">
                <FiGlobe className="h-5 w-5 text-[#8F89FF]" />
                <div>
                    <p className="text-sm text-white">Remote Work Allowed</p>
                    <p className="text-xs text-gray-400">Enable worldwide or distributed candidate applications</p>
                </div>
                </div>
                <button
                type="button"
                role="switch"
                aria-checked={isRemote}
                aria-label="Remote work allowed"
                onClick={() => setIsRemote(!isRemote)}
                className={`relative h-6 w-11 rounded-full transition-colors ${isRemote ? "bg-[#5C53FE]" : "bg-gray-600"}`}
                >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${isRemote ? "left-5.5" : "left-0.5"}`} />
                </button>
            </div>

            {/* City and country are disabled when the job is remote */}
            <Field label="City" name="city" placeholder="New York" isRequired={!isRemote} isDisabled={isRemote} />
            <Field label="Country" name="country" placeholder="USA" isRequired={!isRemote} isDisabled={isRemote} />

            <Field label="Min Salary" name="minSalary" type="number" min={0} placeholder="25" isRequired />
            <Field label="Max Salary" name="maxSalary" type="number" min={0} placeholder="40" isRequired />
            <SelectField label="Currency" name="currency" options={toOptions(currencies)} defaultValue="USD" />
            <SelectField label="Frequency" name="salaryFrequency" options={frequencies} defaultValue="year" />

            <div className="md:col-span-2">
                <Field label="Application Deadline" name="deadline" type="date" min={today} isRequired />
            </div>
            </Fieldset.Group>
        </Fieldset>

        {/* 3. Description */}
        <Fieldset className="w-full mt-10">
            <Fieldset.Legend className={legendClass}>3. Responsibilities & Requirements</Fieldset.Legend>
            <Fieldset.Group className="grid gap-4">
            <AreaField label="Key Responsibilities" name="responsibilities" placeholder="What will this person do every day?" isRequired />
            <AreaField label="Qualifications & Requirements" name="requirements" placeholder="Skills, experience and education needed" isRequired />
            <AreaField label="Benefits (optional)" name="benefits" placeholder="Health insurance, remote days, bonus..." rows={3} />
            </Fieldset.Group>
        </Fieldset>
        </Form>
    </div>
  );
};

export default AddNewJobsForm;