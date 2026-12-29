"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, Chip, Table } from "@heroui/react";
import { FiBriefcase, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const PER_PAGE = 5;

// Label and Chip color for each status
const statuses = {
  applied: { label: "Applied", color: "default" },
  under_review: { label: "Review", color: "warning" },
  shortlisted: { label: "Shortlisted", color: "accent" },
  rejected: { label: "Rejected", color: "danger" },
  offered: { label: "Offered", color: "success" },
};

// applications: array from the API. Each one also has appliedText ("2 hours ago"), made on the server
const ApplicationTable = ({ applications }) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(applications.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const pageItems = applications.slice(start, start + PER_PAGE);

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#111111] text-white">
      <Table className="bg-transparent">
        <Table.ScrollContainer>
          <Table.Content aria-label="My applications" className="min-w-[700px]">
            <Table.Header>
              <Table.Column isRowHeader>Job Title</Table.Column>
              <Table.Column>Company</Table.Column>
              <Table.Column>Applied</Table.Column>
              <Table.Column>Status</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {pageItems.map((application) => {
                const status = statuses[application.status] || statuses.applied;
                // "Full-time • Remote"
                const subtitle = [application.jobType, application.isRemote ? "Remote" : null]
                  .filter(Boolean)
                  .join(" • ");

                return (
                  <Table.Row key={application._id}>
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-gray-300">
                          <FiBriefcase className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{application.jobTitle}</p>
                          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>{application.companyName || "-"}</Table.Cell>
                    <Table.Cell className="text-gray-400">{application.appliedText}</Table.Cell>
                    <Table.Cell>
                      <Chip color={status.color} variant="soft" size="sm">
                        {status.label}
                      </Chip>
                    </Table.Cell>
                    <Table.Cell>
                      <Link href={`/jobs/${application.jobId}`} className="text-sm hover:text-[#8F89FF]">
                        Details
                      </Link>
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>

      {/* Footer: count and pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
        <p className="text-sm text-gray-400">
          Showing {start + 1}-{Math.min(start + PER_PAGE, applications.length)} of {applications.length} applications
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" aria-label="Previous page" isDisabled={page === 1} onPress={() => setPage(page - 1)}>
              <FiChevronLeft />
            </Button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <Button
                key={number}
                size="sm"
                variant={number === page ? "primary" : "outline"}
                onPress={() => setPage(number)}
              >
                {number}
              </Button>
            ))}

            <Button size="sm" variant="outline" aria-label="Next page" isDisabled={page === totalPages} onPress={() => setPage(page + 1)}>
              <FiChevronRight />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationTable;