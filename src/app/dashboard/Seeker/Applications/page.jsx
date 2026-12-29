import { getJobApplicationDataByApplicant } from '@/lib/api/application';
import { getUserSession } from '@/lib/core/session';
import React from 'react';

const SeekerApplication = async() => {

    // user data for user id
    const user = await getUserSession();
    const applicantId = user?.id;

    // call the application and pass the id
    const jobApplications = await getJobApplicationDataByApplicant(applicantId );
    console.log(user);

    return (
        <div>
            applications: {jobApplications.length}
        </div>
    );
};

export default SeekerApplication;