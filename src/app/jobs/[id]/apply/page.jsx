import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';

const ApplyPage = async({params}) => {

    const {id} = await params


    // get user data
    const user = await getUserSession();

    // if no user, then it will redirect to signin page with job id/ url 
    if(!user) {
        redirect(`/signin?redirect=/jobs/${id}/apply`);
    }

    console.log(user);
    return (
        <div>
            apply 
        </div>
    );
};

export default ApplyPage;