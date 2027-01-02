'use client';

import React from "react";
import Image from "next/image";
import { Button, Chip, Table } from "@heroui/react";
import { UpdatedCompanyStatus } from "@/lib/actions/companies";
import { toast } from "react-toastify";

// Chip color for each company status
const statusColor = {
  pending: "warning",
  approved: "success",
  rejected: "danger",
};

// "pending" -> "Pending"
const capitalize = (text = "") => text.charAt(0).toUpperCase() + text.slice(1);

// "2026-12-15T03:18:40.524Z" -> "Dec 15, 2026"
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// companies: array from the API. Each one also has recruiterEmail
const CompanyTable = ({ companies }) => {

    // Handle Company Approve and Reject actions (to be implemented)
    const handleApprove = async (companyId) => {
        console.log(`Approve company with ID: ${companyId}`);
        // Fetch Updated Company Status from the API to update the status of the company by Admin
        const updatedCompanies = await UpdatedCompanyStatus(companyId, { status: "approved" });

        if (updatedCompanies?.modifiedCount > 0) {
            toast.success(`company has been approved successfully.`);
        // router.refresh(); 
        } else {
            toast.error("Could not update the company. Please try again.");
        }
        
    };

    const handleReject = async (companyId) => {
        console.log(`Reject company with ID: ${companyId}`);
        // Add API action call here to reject the company, then refresh the table or update the state
        const updatedCompanies = await UpdatedCompanyStatus(companyId, { status: "rejected" });
        if (updatedCompanies?.modifiedCount > 0) {
            toast.success(`company has been rejected successfully.`);
        // router.refresh(); 
        } else {
            toast.error("Could not update the company. Please try again.");
        }
    };

    return (
        <Table className="mt-6 border border-white/10 bg-[#111111] text-white">
        <Table.ScrollContainer>
            <Table.Content aria-label="Company registrations" className="min-w-[900px]">
            <Table.Header>
                <Table.Column isRowHeader>Company Name</Table.Column>
                <Table.Column>Recruiter Email</Table.Column>
                <Table.Column>Industry</Table.Column>
                <Table.Column>Status</Table.Column>
                <Table.Column>Date Submitted</Table.Column>
                <Table.Column>Actions</Table.Column>
            </Table.Header>
            <Table.Body>
                {companies.map((company) => (
                <Table.Row key={company._id}>
                    {/* Logo and name */}
                    <Table.Cell>
                    <div className="flex items-center gap-3">
                        {company.logo ? (
                        <Image
                            src={company.logo}
                            alt={`${company.name} logo`}
                            width={36}
                            height={36}
                            className="h-9 w-9 rounded-lg object-cover"
                        />
                        ) : (
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 font-semibold text-gray-300">
                            {company.name?.charAt(0)}
                        </div>
                        )}
                        <span className="font-medium">{company.name}</span>
                    </div>
                    </Table.Cell>

                    <Table.Cell className="text-gray-400">{company.recruiterEmail}</Table.Cell>
                    <Table.Cell>{company.industry}</Table.Cell>

                    <Table.Cell>
                    <Chip color={statusColor[company.status] || "warning"} variant="soft" size="sm">
                        {capitalize(company.status)}
                    </Chip>
                    </Table.Cell>

                    <Table.Cell className="text-gray-400">
                    {company.createdAt ? formatDate(company.createdAt) : "-"}
                    </Table.Cell>

                    {/* Approve: if pending or rejected. Reject: if pending or approved. Functions will be added later. */}
                    <Table.Cell>
                    <div className="flex items-center gap-2">
                        {company.status?.toLowerCase() !== "approved" && (
                        <Button onClick={() => handleApprove(company._id)} size="sm" variant="secondary">
                            Approve
                        </Button>
                        )}
                        {company.status?.toLowerCase() !== "rejected" && (
                        <Button onClick={() => handleReject(company._id)} size="sm" variant="danger-soft">
                            Reject
                        </Button>
                        )}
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

export default CompanyTable;