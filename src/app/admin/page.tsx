import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import {
  isAdminAuthenticated,
  isAdminConfigured,
  isSessionSecretConfigured,
} from "@/lib/admin-auth";
import {
  EMPTY_ENQUIRY_STATS,
  listAdminEnquiries,
} from "@/lib/admin-enquiries";
import { getNotificationRecipient, isEmailConfigured } from "@/lib/email";
import { isDatabaseConfigured } from "@/lib/mongodb";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const runtime = "nodejs";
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

  let data = {
    enquiries: [] as Awaited<ReturnType<typeof listAdminEnquiries>>["enquiries"],
    stats: { ...EMPTY_ENQUIRY_STATS },
    pagination: { page: 1, pageSize: 20, totalItems: 0, totalPages: 1 },
    databaseConfigured: isDatabaseConfigured(),
  };
  let databaseError: string | null = null;

  try {
    data = await listAdminEnquiries();
  } catch (error) {
    console.error("[AdminPage] Failed to load admin enquiries:", error);
    databaseError =
      error instanceof Error && error.message
        ? error.message
        : "Unable to connect to MongoDB.";
  }

  return (
    <AdminDashboard
      initialEnquiries={data.enquiries}
      initialStats={data.stats}
      initialPagination={data.pagination}
      databaseConfigured={data.databaseConfigured}
      databaseError={databaseError}
      sessionSecretConfigured={isSessionSecretConfigured()}
      emailConfig={{
        configured: isEmailConfigured(),
        recipient: getNotificationRecipient(),
      }}
    />
  );
}
