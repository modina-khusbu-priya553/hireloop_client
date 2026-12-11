import React from 'react';
import StatCard from './StatCard';

const DashboardStats = ({ stats, className = "grid-cols-2 lg:grid-cols-4" }) => {
      return (
    <div className={`grid gap-4 ${className}`}>
      {/* Make one StatCard for each item in the stats array */}
      {stats.map((stat) => (
        <StatCard 
            key={stat.title} 
            title={stat.title} 
            value={stat.value} 
            Icon={stat.Icon} 
        />
      ))}
    </div>
  );
};

export default DashboardStats;