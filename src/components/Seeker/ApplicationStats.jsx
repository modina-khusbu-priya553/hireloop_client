import { Card } from "@heroui/react";

// stats: [{ label: "Total Applied", value: 24, color: "text-white" }, ...]
const ApplicationStats = ({ stats }) => {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border border-white/10 bg-[#111111] p-5 text-white shadow-none">
          <p className="text-sm text-gray-400">{stat.label}</p>
          <p className={`mt-2 text-3xl font-semibold ${stat.color}`}>{stat.value}</p>
        </Card>
      ))}
    </div>
  );
};

export default ApplicationStats;