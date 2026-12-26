import { getJobDetails } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { buttonVariants } from '@heroui/styles';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import React from 'react';
import { FiLock } from 'react-icons/fi';
import JobApplyForm from './JobApplyForm';
import { getJobApplicationDataByApplicant } from '@/lib/api/application';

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

    // TODO: create subscription based plan for job seeker for

    const plan = {
        name: 'Free',
        maxApplicationPerMonth: 3
    }
    console.log(application)


    // get job details
    const job = await getJobDetails(id);

    return (
        <div className='max-w-7xl mx-auto py-10'>
            <h2>u have applied : {application.length} out of {plan.maxApplicationPerMonth}</h2>

            {/* TODO purches plan */}
            <p>Purchase plan to apply for more positions. <Link href="/">plan</Link></p>

            {/* show conditional job application form subscription based */}

            {application.length < plan.maxApplicationPerMonth && (
                <JobApplyForm applicant={user} job={job}></JobApplyForm>
            )}
        </div>
    );
};

export default ApplyPage;