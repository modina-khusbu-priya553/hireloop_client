import { getJobDetails } from '@/lib/api/jobs';
import React from 'react';

const JobDetailsPage = async({params}) => {
    const {id} = await params;
    const job = await getJobDetails(id);
    console.log(job);
    
    return (
        <div>
            hi
        </div>
    );
};

export default JobDetailsPage;