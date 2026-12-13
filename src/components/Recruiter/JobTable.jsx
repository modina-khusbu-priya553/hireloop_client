import Link from "next/link";
import { Table } from "@heroui/react";
import { FiEdit2, FiLock, FiUnlock, FiTrash2, FiMapPin } from "react-icons/fi";

// Badge colors for each status (status is saved in lowercase in the database)
const statusClass = {
  active: "bg-green-500/15 text-green-400",
  closed: "bg-red-500/15 text-red-400",
  draft: "bg-gray-500/20 text-gray-300",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// "active" -> "Active"
const capitalize = (text = "") => text.charAt(0).toUpperCase() + text.slice(1);

// Small icon button for the actions column
const iconButtonClass =
  "inline-flex rounded-md p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white";

// jobs: array of jobs from the API
const JobTable = ({ jobs }) => {
  return (
    <Table className="mt-6 border border-white/10 bg-[#111111] text-white">
      <Table.ScrollContainer>
        <Table.Content aria-label="Jobs posted by you" className="min-w-[900px]">
          <Table.Header>
            <Table.Column isRowHeader>Job Title</Table.Column>
            <Table.Column>Company & Location</Table.Column>
            <Table.Column>Applicants</Table.Column>
            <Table.Column>Deadline</Table.Column>
            <Table.Column>Status</Table.Column>
            <Table.Column>Type</Table.Column>
            <Table.Column>Actions</Table.Column>
          </Table.Header>
          <Table.Body>
            {jobs.map((job) => (
              <Table.Row key={job._id}>
                <Table.Cell className="font-medium">{job.title}</Table.Cell>

                {/* Company logo (first letter for now) + name + location */}
                <Table.Cell>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5C53FE]/20 text-sm font-semibold text-[#8F89FF]">
                      {job.companyName?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm">{job.companyName}</p>
                      <p className="flex items-center gap-1 text-xs text-gray-400">
                        <FiMapPin className="h-3 w-3" />
                        {job.isRemote ? "Remote" : `${job.city}, ${job.country}`}
                      </p>
                    </div>
                  </div>
                </Table.Cell>

                

                {/* TODO: applicants count is not saved on the job yet */}
                <Table.Cell>{job.applicantsCount ?? 0}</Table.Cell>
                <Table.Cell>{job.deadline ? formatDate(job.deadline) : "-"}</Table.Cell>

                {/* Status */}

                <Table.Cell>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClass[job.status] || statusClass.draft}`}>
                    {capitalize(job.status)}
                  </span>
                </Table.Cell>

                

                <Table.Cell>{job.jobType}</Table.Cell>

                {/* Actions: edit (link), close/reopen, delete. Functions will be added later. */}
                <Table.Cell>
                  <div className="flex items-center gap-1">
                    <Link
                      href={`/dashboard/recruiter/manage-jobs/${job._id}/edit`}
                      aria-label="Edit job"
                      title="Edit"
                      className={iconButtonClass}
                    >
                      <FiEdit2 className="h-4 w-4" />
                    </Link>

                    {job.status === "active" ? (
                      <button type="button" aria-label="Close job" title="Close" className={iconButtonClass}>
                        <FiLock className="h-4 w-4" />
                      </button>
                    ) : (
                      <button type="button" aria-label="Reopen job" title="Reopen" className={iconButtonClass}>
                        <FiUnlock className="h-4 w-4" />
                      </button>
                    )}

                    {/* TODO: ask for confirmation before deleting */}
                    <button
                      type="button"
                      aria-label="Delete job"
                      title="Delete"
                      className={`${iconButtonClass} hover:text-red-400`}
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default JobTable;