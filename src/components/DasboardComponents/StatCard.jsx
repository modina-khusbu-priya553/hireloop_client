import { Card } from "@heroui/react";

// One stat card. Feed it data with props:
// title: text under the number, value: the number, Icon: a react-icons component
export default function StatCard({ title, value, Icon }) {
  return (
    <Card className="border border-white/10 bg-[#111111] text-white shadow-none">
      {/* Icon */}
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#5C53FE]/20 text-[#8F89FF]">
        {Icon && <Icon className="h-5 w-5" />}
      </div>

      <p className="mt-4 text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-sm text-gray-400">{title}</p>
    </Card>
  );
}