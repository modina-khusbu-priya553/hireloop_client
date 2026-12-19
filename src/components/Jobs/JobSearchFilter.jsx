"use client";

import { useState } from "react";
import { InputGroup, Label, ListBox, Select, TextField } from "@heroui/react";
import { FiSearch } from "react-icons/fi";

export const initialFilters = {
  keyword: "",
  category: "all",
  jobType: "all",
  workMode: "all",
};

const categories = [
  "IT & Software", "Finance", "Marketing", "Design & Creative", "Data Science", "AI & Machine Learning",
  "Engineering", "Human Resources", "Business Development", "Customer Support", "Cybersecurity",
  "Media & Entertainment",
];
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Temporary"];

const labelClass = "text-sm font-medium text-white";
const selectClass = "border border-white/10 bg-[#1c1c1e] text-white shadow-none";
const popoverClass = "border border-white/10 bg-[#1c1c1e] text-white";

// Search and filter. Every change calls onFilterChange with the new filters.
const JobSearchFilter = ({ onFilterChange }) => {
  const [filters, setFilters] = useState(initialFilters);

  const update = (name, value) => {
    const next = { ...filters, [name]: value };
    setFilters(next);
    onFilterChange(next);
  };

  return (
    <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#111111] p-5 sm:grid-cols-2 lg:grid-cols-4">
    
      {/* Search */}
      <TextField value={filters.keyword} onChange={(value) => update("keyword", value)} fullWidth>
        <Label className={labelClass}>Search job</Label>
        <InputGroup className="border border-white/10 bg-[#1c1c1e] text-white shadow-none">
          <InputGroup.Prefix>
            <FiSearch className="text-gray-400" />
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="Job title or company" className="bg-transparent text-white placeholder:text-gray-500" />
        </InputGroup>
      </TextField>

      {/* Category */}
      <Select defaultValue="all" onChange={(key) => update("category", String(key))} fullWidth>
        <Label className={labelClass}>Category</Label>
        <Select.Trigger className={selectClass}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover className={popoverClass}>
          <ListBox>
            <ListBox.Item id="all" textValue="All categories">
              All categories
              <ListBox.ItemIndicator />
            </ListBox.Item>
            {categories.map((category) => (
              <ListBox.Item key={category} id={category} textValue={category}>
                {category}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>

      {/* Job type */}
      <Select defaultValue="all" onChange={(key) => update("jobType", String(key))} fullWidth>
        <Label className={labelClass}>Job Type</Label>
        <Select.Trigger className={selectClass}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover className={popoverClass}>
          <ListBox>
            <ListBox.Item id="all" textValue="All job types">
              All job types
              <ListBox.ItemIndicator />
            </ListBox.Item>
            {jobTypes.map((type) => (
              <ListBox.Item key={type} id={type} textValue={type}>
                {type}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>

      {/* Remote or not */}
      <Select defaultValue="all" onChange={(key) => update("workMode", String(key))} fullWidth>
        <Label className={labelClass}>Work Mode</Label>
        <Select.Trigger className={selectClass}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover className={popoverClass}>
          <ListBox>
            <ListBox.Item id="all" textValue="All work modes">
              All work modes
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="remote" textValue="Remote">
              Remote
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="onsite" textValue="On-site">
              On-site
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
        </Select.Popover>
      </Select>
    </div>
  );
};

export default JobSearchFilter;