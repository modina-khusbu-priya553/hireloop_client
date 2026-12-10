import React from 'react';

const RootDashboardLayout = ({children}) => {
    return (
        <div>
            <main>
                {children}
            </main>
        </div>
    );
};

export default RootDashboardLayout;