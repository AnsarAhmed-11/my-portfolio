import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { isAdminAuthenticated, isAdminConfigured } from "@/lib/admin-auth";
import { listAdminEnquiries } from "@/lib/admin-enquiries";
import { getNotificationRecipient, isEmailConfigured } from "@/lib/email";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Dashboard | Ahmed Developers",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0b0c] px-4 text-ink">
        <div className="w-full max-w-lg rounded-xl border border-line bg-surface p-8">
          <div className="mb-4 flex items-center gap-3 text-amber-300">
            <ShieldAlert className="size-6" />
            <h1 className="text-lg font-semibold text-ink">
              Admin Password Not Configured
            </h1>
          </div>
          <p className="text-sm leading-relaxed text-ink-secondary">
            To enable the Admin Dashboard, add{" "}
            <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-gold-light">
              ADMIN_PASSWORD
            </code>{" "}
            to your <code className="font-mono text-xs">.env</code> file (and
            your hosting environment variables) and restart the server.
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="text-xs font-medium text-gold hover:text-gold-light hover:underline"
            >
              Return to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLoginForm />;
  }

  const data = await listAdminEnquiries();

  return (
    <AdminDashboard
      initialEnquiries={data.enquiries}
      initialStats={data.stats}
      databaseConfigured={data.databaseConfigured}
      emailConfig={{
        configured: isEmailConfigured(),
        recipient: getNotificationRecipient(),
      }}
    />
  );
}
