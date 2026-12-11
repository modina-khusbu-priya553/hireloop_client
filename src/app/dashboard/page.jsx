import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// /dashboard has no content of its own.
// It sends the user to their own dashboard: /dashboard/seeker, /dashboard/recruiter or /dashboard/admin
export default async function DashboardPage() {
  // Get the logged in user on the server
  const session = await auth.api.getSession({ headers: await headers() });

  // Not logged in -> sign in page
  if (!session) redirect("/signin");

  const role = session.user.userRole || "seeker";
  redirect(`/dashboard/${role}`);
}