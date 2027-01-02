import CompanyTable from '@/components/AdminComponents/Companies/CompanyTable';
import { getAllCompanies } from '@/lib/api/companies';
import { serverFetch } from '@/lib/core/server';
import React from 'react';

const AdminCompaniesPage = async() => {
    // Fetch all companies for the admin dashboard
    const data = await getAllCompanies();

    // The company has only recruiterId, so get the users to find the recruiter's email
    const users = await serverFetch('/api/users');
    const emailById = {};
    (Array.isArray(users) ? users : []).forEach((user) => {
        emailById[String(user._id)] = user.email;
    });

    // newest first, and add the recruiter email
    const companies = (Array.isArray(data) ? data : [])
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((company) => ({
            ...company,
            recruiterEmail: company.recruiterEmail || emailById[company.recruiterId] || '-',
        }));

    return (
        <div className="text-white">
            <h1 className="text-3xl font-bold">Manage Companies</h1>
            <p className="mt-1 text-sm text-gray-400">
                Review company registrations. Approved companies are shown to everyone.
            </p>

            {/* Table, or a message if there are no companies */}
            {companies.length === 0 ? (
                <p className="mt-6 rounded-xl border border-white/10 bg-[#111111] p-10 text-center text-gray-400">
                    No company has registered yet.
                </p>
            ) : (
                <CompanyTable companies={companies} />
            )}
        </div>
    );
};

export default AdminCompaniesPage;