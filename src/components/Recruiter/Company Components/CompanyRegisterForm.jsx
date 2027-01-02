"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, FieldError, Form, Input, Label, ListBox, Select, TextArea, TextField } from "@heroui/react";
import { FiGlobe, FiUpload } from "react-icons/fi";
import { toast } from "react-toastify";
import { createCompany } from "@/lib/actions/companies";

const inputClass = "border border-white/10 bg-white/5 text-white shadow-none placeholder:text-gray-500";
const labelClass = "text-sm font-medium text-white";

const industries = ["Technology", "Finance", "Healthcare", "Education", "Marketing", "Manufacturing", "Retail", "Other"];
const employeeRanges = ["1-10", "11-50", "51-200", "201-500", "500+"];

const CompanyRegisterForm = ({ recruiter, company}) => {

  const router = useRouter();
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const data = Object.fromEntries(new FormData(formEl));

    const logoFile = data.logo; // the selected image file
    delete data.logo;

    setLoading(true);

    try {
      // Upload the logo to imgbb (logo is optional)
      let logoUrl = "";
      if (logoFile && logoFile.size > 0) {
        const imageData = new FormData();
        imageData.append("image", logoFile);

        const IMAGE_API_KEY = process.env.NEXT_PUBLIC_UPLOAD_IMAGE_API;

        const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMAGE_API_KEY}`, {
          method: "POST",
          body: imageData,
        });
        const result = await res.json();
        if (!result.success) throw new Error("Logo upload failed");
        logoUrl = result.data.url;
      }

      const payload = {
        ...data,
        // the form shows "https://" before the website, so add it back here
        website: data.website ? "https://" + data.website.replace(/^https?:\/\//, "") : "",
        logo: logoUrl,
        status: company && company.status ? company.status: "pending", 
        //Retains status if updating profile details
        recruiterId: recruiter.id
      };

      // Save the company
      const res = await createCompany(payload);

      if (res.insertedId) {
        toast.success("Company registration successful");
        formEl.reset();
        setFileName("");
        router.push("/dashboard/recruiter/company");
      } else {
        toast.error("Could not register. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="grid w-full gap-5 md:grid-cols-2">
      {/* Row 1: company name, industry */}
      <TextField isRequired name="name" fullWidth>
        <Label className={labelClass}>Company Name</Label>
        <Input placeholder="e.g. Acme Corp" className={inputClass} />
        <FieldError />
      </TextField>

      <Select isRequired name="industry" placeholder="Select an item" fullWidth>
        <Label className={labelClass}>Industry / Category</Label>
        <Select.Trigger className={inputClass}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <FieldError />
        <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
          <ListBox>
            {industries.map((item) => (
              <ListBox.Item key={item} id={item} textValue={item}>
                {item}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>

      {/* Row 2: website with "https://" in front, location with globe icon */}
      <TextField name="website" fullWidth>
        <Label className={labelClass}>Website URL</Label>
        <div className="flex items-center rounded-lg border border-white/10 bg-white/5">
          <span className="border-r border-white/10 px-3 text-sm text-gray-300">https://</span>
          <Input placeholder="www.company.com" className="flex-1 border-0 bg-transparent text-white shadow-none placeholder:text-gray-500" />
        </div>
        <FieldError />
      </TextField>

      <TextField isRequired name="location" fullWidth>
        <Label className={labelClass}>Location</Label>
        <div className="relative">
          <FiGlobe className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input placeholder="City, Country" className={`${inputClass} pl-10`} />
        </div>
        <FieldError />
      </TextField>

      {/* Row 3: employee count, logo upload */}
      <Select isRequired name="employeeCount" placeholder="Select an item" fullWidth>
        <Label className={labelClass}>Employee Count Range</Label>
        <Select.Trigger className={inputClass}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <FieldError />
        <Select.Popover className="border border-white/10 bg-[#1c1c1e] text-white">
          <ListBox>
            {employeeRanges.map((item) => (
              <ListBox.Item key={item} id={item} textValue={item}>
                {item}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>

      <div>
        <p className={labelClass}>Company Logo</p>
        <label className="mt-2 flex cursor-pointer items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/30 text-gray-300 hover:border-[#5C53FE]">
            <FiUpload className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">{fileName || "Upload image"}</p>
            <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
          </div>
          <input
            type="file"
            name="logo"
            accept="image/png,image/jpeg"
            onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
            className="sr-only"
          />
        </label>
      </div>

      {/* Row 4: description */}
      <div className="md:col-span-2">
        <TextField isRequired name="description" fullWidth>
          <Label className={labelClass}>Brief Description</Label>
          <TextArea
            rows={5}
            placeholder="Tell us about your company's mission and culture..."
            className={`${inputClass} w-full`}
          />
          <FieldError />
        </TextField>
      </div>

      <div className="flex justify-end md:col-span-2">
        <Button type="submit" isDisabled={loading} className="bg-[#5C53FE] hover:bg-[#4A41E0]">
          {loading ? "Registering..." : "Register Company"}
        </Button>
      </div>
    </Form>
  );
};

export default CompanyRegisterForm;