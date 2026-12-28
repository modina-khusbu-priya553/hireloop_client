import { getJobDetails } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { buttonVariants } from '@heroui/styles';
import { Chip } from '@heroui/react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';
import { FiLock } from 'react-icons/fi';
import JobApplyForm from './JobApplyForm';
import { getJobApplicationDataByApplicant } from '@/lib/api/application';
import { getPlanById } from '@/lib/api/plans';

const ApplyPage = async({params}) => {

    const {id} = await params


    // get user data
    const user = await getUserSession();

    // if no user, then it will redirect to signin page with job id/ url 
    if(!user) {
        redirect(`/signin?redirect=/jobs/${id}/apply`);
    }


    // check userRole for applying job
    if (user.userRole !== "seeker") {
        return (
            <div className="max-w-7xl mx-auto p-10 flex items-center justify-center md:p-30">
                <div className="flex max-w-md flex-col items-center rounded-2xl border border-white/10 bg-[#111111] p-8 text-center text-white">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5C53FE]/20 text-[#8F89FF]">
                    <FiLock className="h-6 w-6" />
                </div>

                <h2 className="mt-4 text-xl font-semibold">Only job seekers can apply</h2>
                <p className="mt-2 text-sm text-gray-400">
                    You are logged in as <span className="capitalize text-white">{user.userRole}</span>. Please use a job seeker
                    account to apply for jobs.
                </p>

                <div className="mt-6 flex gap-3">
                    <Link href="/jobs" className={buttonVariants({ variant: "outline", className: "border-white/20 text-white" })}>
                    Back to Jobs
                    </Link>
                    <Link href="/dashboard" className={buttonVariants({ variant: "primary", className: "bg-[#5C53FE] hover:bg-[#4A41E0]" })}>
                    Go to Dashboard
                    </Link>
                </div>
                </div>
            </div>
        );
    }

    // handle application by applicantId/user id and check how may jobs are applied

    const application = await getJobApplicationDataByApplicant(user.id);

    const plan = await getPlanById(user?.plan || 'seeker_free');

    // get job details
    const job = await getJobDetails(id);

    // how many applications are used, and is the limit reached
    const applied = Array.isArray(application) ? application.length : 0;
    const limit = plan.maxApplications;
    const isLimitReached = applied >= limit;
    const percent = Math.min((applied / limit) * 100, 100);

    return (
        <>
            {/* Plan and application usage */}
            <div className="mx-auto max-w-7xl px-4 pt-10 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#111111] p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="font-semibold">Your applications this month</h2>
                        <Chip color="accent" variant="soft" size="sm">{plan.name} plan</Chip>
                    </div>

                    {/* Progress bar */}
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                            className={`h-full rounded-full ${isLimitReached ? "bg-red-400" : "bg-[#5C53FE]"}`}
                            style={{ width: `${percent}%` }}
                        />
                    </div>
                    <p className="mt-2 text-sm text-gray-400">
                        You have applied to {applied} out of {limit} jobs.
                    </p>

                    {/* Always show the plans link, so users can see the plans before they reach the limit */}
                    {!isLimitReached && (
                        <p className="mt-3 text-sm text-gray-400">
                            Need more applications? Upgrade your account to unlock more.{" "}
                            <Link href="/plans" className="text-[#8F89FF] hover:underline">
                                View plans
                            </Link>
                        </p>
                    )}

                    {/* Upgrade message when the limit is reached */}
                    {isLimitReached && (
                        <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4">
                            <p className="text-sm text-red-300">
                                You reached your monthly limit. Upgrade your plan to apply for more jobs.
                            </p>

                            <Link
                                href="/plans"
                                className={buttonVariants({ variant: "primary", className: "mt-3 bg-[#5C53FE] hover:bg-[#4A41E0]" })}
                            >
                                View Plans
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Show the form only if the limit is not reached */}
            {!isLimitReached && <JobApplyForm applicant={user} job={job} />}
        </>
    );
};

export default ApplyPage;