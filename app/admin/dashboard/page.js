
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import AdminPanel from "./admin-panel";

export const metadata = {
  title: "Admin Dashboard | Divine Pharma",
  description: "Divine Pharma Admin Dashboard",
};

// Protected dashboard content
async function AdminDashboardContent() {
  // Wait for an incoming request before accessing request-time data
  await connection();

  const supabase = await createClient();

  // Get authenticated user claims
  const { data, error } = await supabase.auth.getClaims();

  const claims = data?.claims;

  // Authorized admin email
  const adminEmail = process.env.ADMIN_EMAIL
    ?.trim()
    .toLowerCase();

  const loggedInEmail = claims?.email
    ?.trim()
    .toLowerCase();

  // Verify authentication and admin access
  if (
    error ||
    !claims ||
    !loggedInEmail ||
    !adminEmail ||
    loggedInEmail !== adminEmail
  ) {
    redirect("/admin/login");
  }

  return <AdminPanel adminEmail={claims.email} />;
}

// Dashboard page
export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#f5f8f7",
            color: "#176c66",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          Loading Divine Pharma Admin Dashboard...
        </main>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
