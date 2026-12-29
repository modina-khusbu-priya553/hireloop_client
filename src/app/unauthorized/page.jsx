import Link from "next/link";
import { Card, Chip, buttonVariants } from "@heroui/react";
import { FiLock } from "react-icons/fi";

const UnauthorizedPage = () => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <Card className="max-w-md items-center bg-[#111111] p-8 text-center text-white">
        <Chip color="danger" variant="soft">
          403
        </Chip>

        <FiLock className="mt-4 h-10 w-10 text-gray-300" />

        <h1 className="mt-4 text-2xl font-bold">Access denied</h1>
        <p className="mt-2 text-sm text-gray-400">
          You do not have permission to open this page. Please go back to your own dashboard.
        </p>

        <div className="mt-6 flex gap-3">
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Home
          </Link>
          <Link href="/dashboard" className={buttonVariants({ variant: "primary", className: "bg-[#5C53FE]" })}>
            My Dashboard
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default UnauthorizedPage;