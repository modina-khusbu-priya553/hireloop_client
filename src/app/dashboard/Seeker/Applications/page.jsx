import { getJobApplicationDataByApplicant } from '@/lib/api/application';
import { getUserSession } from '@/lib/core/session';

import ApplicationStats from '@/components/Seeker/ApplicationStats';
import ApplicationTable from '@/components/Seeker/ApplicationTable';
import EmptyApplications from '@/components/Seeker/EmptyApplications';
import { Button } from '@heroui/react';
import { FiDownload } from 'react-icons/fi';
import React from 'react';
import { timeAgo } from '@/components/Seeker/timeAgo';

const SeekerApplication = async() => {

    // user data for user id
    const user = await getUserSession();
    const applicantId = user?.id;

    // call the application and pass the id
    const data = await getJobApplicationDataByApplicant(applicantId);

    // newest application first, and the "2 hours ago" text (made here on the server)
    const jobApplications = Array.isArray(data)
        ? [...data]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((application) => ({ ...application, appliedText: timeAgo(application.createdAt) }))
        : [];

    // numbers for the 4 cards
    const total = jobApplications.length;
    const count = (status) => jobApplications.filter((application) => application.status === status).length;
    const successRate = total ? Math.round((count("offered") / total) * 100) : 0;

    const stats = [
        { label: "Total Applied", value: total, color: "text-white" },
        { label: "Shortlisted", value: count("shortlisted"), color: "text-white" },
        { label: "Under Review", value: count("under_review"), color: "text-orange-400" },
        { label: "Success Rate", value: `${successRate}%`, color: "text-green-400" },
    ];

    return (
        <div className="text-white">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Applications</h1>
                    <p className="mt-1 text-sm text-gray-400">
                        Track your job applications and interview progress in real-time.
                    </p>
                </div>

                {/* TODO: Active / Archived and Export PDF are only the design for now */}
                <div className="flex items-center gap-3">
                    <div className="flex rounded-lg border border-white/10 bg-[#111111] p-1">
                        <Button size="sm" variant="secondary">Active</Button>
                        <Button size="sm" variant="ghost">Archived</Button>
                    </div>
                    <Button className="bg-white text-black">
                        <FiDownload /> Export PDF
                    </Button>
                </div>
            </div>

            <ApplicationStats stats={stats} />

            {/* Table, or the empty message if there are no applications */}
            {total === 0 ? <EmptyApplications /> : <ApplicationTable applications={jobApplications} />}
        </div>
    );
};

export default SeekerApplication;