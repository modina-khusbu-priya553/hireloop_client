"use client";
import React from 'react';
import DashboardStats from '@/components/DasboardComponents/DashboardStats';
import { authClient } from '@/lib/auth-client';
import { FiBriefcase, FiUsers, FiCheckCircle, FiXCircle } from "react-icons/fi";


// Temporary data. Replace these with real data from your database/API.
const stats = [
  { title: "Total Job Posts", value: 24, Icon: FiBriefcase },
  { title: "Total Applicants", value: 318, Icon: FiUsers },
  { title: "Active Jobs", value: 15, Icon: FiCheckCircle },
  { title: "Jobs Closed", value: 9, Icon: FiXCircle },
];

const RecruiterMainDashboard = () => {

    const { data: session, isPending } = authClient.useSession();

    if(isPending) {
        return <div>Loading...</div>;

    }

    const user = session?.user;
    const name = user?.name || "User";
    return (
        <div className="p-4 space-y-6">
            <h1 className="text-2xl font-bold">Welcome, {name}!</h1>
            <DashboardStats stats={stats} />
        </div>
    );
};

export default RecruiterMainDashboard;