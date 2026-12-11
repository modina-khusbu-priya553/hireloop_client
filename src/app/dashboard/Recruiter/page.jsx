"use client";
import { authClient } from '@/lib/auth-client';
import React from 'react';

const RecruiterMainDashboard = () => {

    const { data: session, isPending } = authClient.useSession();

    if(isPending) {
        return <div>Loading...</div>;

    }

    const user = session?.user;
    const name = user?.name || "User";
    return (
        <div>
            Welcome back, {name}
        </div>
    );
};

export default RecruiterMainDashboard;