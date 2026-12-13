// Company status is set by the admin: pending, approved or rejected
const statusStyle = {
  pending: "bg-yellow-500/15 text-yellow-400",
  approved: "bg-green-500/15 text-green-400",
  rejected: "bg-red-500/15 text-red-400",
};

const CompanyStatusBadge = ({ status = "pending" }) => {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyle[status] || statusStyle.pending}`}>
      {status}
    </span>
  );
};

export default CompanyStatusBadge;