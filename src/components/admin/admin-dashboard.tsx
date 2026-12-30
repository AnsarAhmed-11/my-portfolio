"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderKanban,
  Inbox,
  LogOut,
  Mail,
  MailCheck,
  MailWarning,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Send,
  Settings,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import type {
  EnquiryPagination,
  EnquiryStats,
  SerializedEnquiry,
} from "@/lib/admin-enquiries";
import { Button } from "@/components/ui/button";
import { AdminProjectsManager } from "@/components/admin/admin-projects-manager";
import { AdminSettingsManager } from "@/components/admin/admin-settings-manager";

type AdminTab = "enquiries" | "projects" | "settings";

type EnquiryStatus = SerializedEnquiry["status"];

const STATUS_OPTIONS: {
  value: EnquiryStatus;
  label: string;
  badgeClass: string;
}[] = [
  {
    value: "new",
    label: "New",
    badgeClass: "border-gold/40 bg-gold-soft text-gold-light",
  },
  {
    value: "contacted",
    label: "Contacted",
    badgeClass: "border-sky-500/35 bg-sky-500/10 text-sky-300",
  },
  {
    value: "quoted",
    label: "Quoted",
    badgeClass: "border-purple-500/35 bg-purple-500/10 text-purple-300",
  },
  {
    value: "closed",
    label: "Closed",
    badgeClass: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
  },
  {
    value: "archived",
    label: "Archived",
    badgeClass: "border-line-strong bg-elevated text-ink-muted",
  },
];

function getStatusMeta(status: EnquiryStatus) {
  return (
    STATUS_OPTIONS.find((opt) => opt.value === status) ?? STATUS_OPTIONS[0]
  );
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function AdminDashboard({
  initialEnquiries,
  initialStats,
  initialPagination = { page: 1, pageSize: 20, totalItems: 0, totalPages: 1 },
  databaseConfigured,
  databaseError = null,
  sessionSecretConfigured = true,
  emailConfig,
}: {
  initialEnquiries: SerializedEnquiry[];
  initialStats: EnquiryStats;
  initialPagination?: EnquiryPagination;
  databaseConfigured: boolean;
  databaseError?: string | null;
  sessionSecretConfigured?: boolean;
  emailConfig: {
    configured: boolean;
    recipient: string;
  };
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("enquiries");
  const [enquiries, setEnquiries] =
    useState<SerializedEnquiry[]>(initialEnquiries);
  const [stats, setStats] = useState<EnquiryStats>(initialStats);
  const [pagination, setPagination] =
    useState<EnquiryPagination>(initialPagination);
  const [page, setPage] = useState<number>(initialPagination.page);
  const [dbError, setDbError] = useState<string | null>(databaseError);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(
    initialEnquiries[0]?.id ?? null
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingList, setIsLoadingList] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [notifyingId, setNotifyingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchEnquiries = useCallback(
    async (opts?: { silent?: boolean; targetPage?: number }) => {
      if (!opts?.silent) setIsRefreshing(true);
      setIsLoadingList(true);
      try {
        const params = new URLSearchParams();
        if (statusFilter !== "all") params.set("status", statusFilter);
        if (searchQuery.trim()) params.set("search", searchQuery.trim());
        params.set("page", String(opts?.targetPage ?? page));
        params.set("pageSize", String(pagination.pageSize));

        const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
          cache: "no-store",
        });

        if (res.status === 401) {
          router.refresh();
          return;
        }

        const data = (await res.json()) as {
          enquiries?: SerializedEnquiry[];
          stats?: EnquiryStats;
          pagination?: EnquiryPagination;
          error?: string;
        };

        if (!res.ok) {
          setDbError(data.error ?? "Failed to refresh applications.");
          toast.error(data.error ?? "Failed to refresh applications.");
          return;
        }

        setDbError(null);
        const nextList = data.enquiries ?? [];
        setEnquiries(nextList);
        if (data.stats) setStats(data.stats);
        if (data.pagination) setPagination(data.pagination);
        setSelectedId((prev) =>
          prev && nextList.some((item) => item.id === prev)
            ? prev
            : (nextList[0]?.id ?? null)
        );
      } catch {
        toast.error("Unable to reach server.");
      } finally {
        setIsRefreshing(false);
        setIsLoadingList(false);
      }
    },
    [page, pagination.pageSize, router, searchQuery, statusFilter]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      void fetchEnquiries({ silent: true });
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchEnquiries]);

  const selected = useMemo(
    () => enquiries.find((item) => item.id === selectedId) ?? null,
    [enquiries, selectedId]
  );

  async function handleStatusChange(id: string, nextStatus: EnquiryStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = (await res.json().catch(() => null)) as {
        enquiry?: SerializedEnquiry;
        error?: string;
      } | null;

      if (!res.ok || !data?.enquiry) {
        toast.error(data?.error ?? "Failed to update status.");
        return;
      }

      toast.success(`Status updated to "${nextStatus}".`);
      await fetchEnquiries({ silent: true });
    } catch {
      toast.error("Network error while updating status.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleResendEmail(id: string) {
    setNotifyingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}/notify`, {
        method: "POST",
      });
      const data = (await res.json().catch(() => null)) as {
        enquiry?: SerializedEnquiry;
        error?: string;
      } | null;

      if (!res.ok || !data?.enquiry) {
        toast.error(data?.error ?? "Could not send email notification.");
        return;
      }

      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? data.enquiry! : item))
      );
      toast.success(`Email notification sent to ${emailConfig.recipient}`);
    } catch {
      toast.error("Network error while sending email.");
    } finally {
      setNotifyingId(null);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        toast.error(data?.error ?? "Failed to delete application.");
        return;
      }

      toast.success("Application deleted.");
      setConfirmDeleteId(null);
      await fetchEnquiries({ silent: true });
    } catch {
      toast.error("Network error while deleting application.");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.refresh();
  }

  const statCards = [
    { label: "Total Applications", value: stats.total, key: "all" },
    { label: "New", value: stats.new, key: "new" },
    { label: "Contacted", value: stats.contacted, key: "contacted" },
    { label: "Quoted", value: stats.quoted, key: "quoted" },
    { label: "Closed", value: stats.closed, key: "closed" },
    { label: "Archived", value: stats.archived, key: "archived" },
  ];

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-ink">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-line bg-[#0b0b0c]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md border border-gold/40 bg-gold-soft font-serif text-base font-bold text-gold">
              A
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
                Ahmed Developers
              </p>
              <h1 className="text-base font-semibold text-ink sm:text-lg">
                Client Applications Dashboard
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                emailConfig.configured
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-300"
              }`}
              title={
                emailConfig.configured
                  ? `Email alerts active for ${emailConfig.recipient}`
                  : "RESEND_API_KEY is not configured"
              }
            >
              {emailConfig.configured ? (
                <MailCheck className="size-3.5" />
              ) : (
                <MailWarning className="size-3.5" />
              )}
              <span className="hidden sm:inline">
                {emailConfig.configured
                  ? `Alerts -> ${emailConfig.recipient}`
                  : "Email alerts not configured"}
              </span>
              <span className="sm:hidden">
                {emailConfig.configured ? "Email Active" : "Email Off"}
              </span>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => void fetchEnquiries()}
              disabled={isRefreshing}
            >
              <RefreshCw
                className={`size-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            <Link
              href="/"
              className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-line-strong px-3 text-xs font-medium text-ink transition-colors hover:border-gold/50 hover:bg-surface hover:text-gold-light"
            >
              <ExternalLink className="size-3.5" />
              View Site
            </Link>

            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="size-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Section Tabs */}
      <div className="border-b border-line bg-surface/60">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6">
          {[
            {
              id: "enquiries" as const,
              label: `Applications (${stats.total})`,
              icon: Inbox,
            },
            {
              id: "projects" as const,
              label: "Projects",
              icon: FolderKanban,
            },
            {
              id: "settings" as const,
              label: "Site Settings",
              icon: Settings,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-gold text-gold-light"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {!sessionSecretConfigured && (
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200">
            <strong>Security notice:</strong> Set a dedicated{" "}
            <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono">
              ADMIN_SESSION_SECRET
            </code>{" "}
            in your environment variables for production session signing.
          </div>
        )}

        {activeTab === "projects" ? (
          <AdminProjectsManager databaseConfigured={databaseConfigured} />
        ) : activeTab === "settings" ? (
          <AdminSettingsManager databaseConfigured={databaseConfigured} />
        ) : (
          <>
        {!databaseConfigured && (
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-200">
            <strong>MongoDB is not configured.</strong> Set{" "}
            <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-xs">
              MONGODB_URI
            </code>{" "}
            in your environment variables to store and view client applications.
          </div>
        )}

        {databaseConfigured && dbError && (
          <div
            role="alert"
            className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-red-200"
          >
            <p className="font-semibold text-red-100">
              Database connection error
            </p>
            <p className="mt-1 text-xs text-red-200/90">{dbError}</p>
            <p className="mt-2 text-xs text-red-200/80">
              Verify <code className="font-mono">MONGODB_URI</code> in Vercel
              Environment Variables and ensure MongoDB Atlas Network Access
              allows Vercel (<code className="font-mono">0.0.0.0/0</code>).
            </p>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {statCards.map((card) => {
            const active = statusFilter === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => {
                  setStatusFilter(card.key);
                  setPage(1);
                }}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? "border-gold/60 bg-gold-soft/40"
                    : "border-line bg-surface hover:border-line-strong hover:bg-surface-hover"
                }`}
              >
                <p className="text-xs text-ink-muted">{card.label}</p>
                <p className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                  {card.value}
                </p>
              </button>
            );
          })}
        </section>

        {/* Filters & Search */}
        <section className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setStatusFilter("all");
                setPage(1);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === "all"
                  ? "bg-gold text-[#0f0e0b]"
                  : "bg-elevated text-ink-secondary hover:text-ink"
              }`}
            >
              All ({stats.total})
            </button>
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setStatusFilter(opt.value);
                  setPage(1);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  statusFilter === opt.value
                    ? "bg-gold text-[#0f0e0b]"
                    : "bg-elevated text-ink-secondary hover:text-ink"
                }`}
              >
                {opt.label} ({stats[opt.value]})
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name, email, service..."
              className="h-9 w-full rounded-md border border-line-strong bg-elevated pr-3 pl-9 text-sm text-ink placeholder:text-ink-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            />
          </div>
        </section>

        {/* Applications List + Detail View */}
        {isLoadingList && enquiries.length === 0 ? (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-24 animate-pulse rounded-xl border border-line bg-surface"
                />
              ))}
            </div>
            <div className="h-80 animate-pulse rounded-xl border border-line bg-surface lg:col-span-7" />
          </div>
        ) : enquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface/60 px-6 py-16 text-center">
            <Inbox className="mb-3 size-10 text-ink-muted" />
            <h2 className="text-base font-semibold text-ink">
              No client applications found
            </h2>
            <p className="mt-1 max-w-md text-sm text-ink-muted">
              {searchQuery || statusFilter !== "all"
                ? "Try clearing your search query or switching the status filter."
                : "When clients submit the contact or New Year offer form, their applications will appear here and notify your email."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* List */}
            <div className="space-y-2.5 lg:col-span-5">
              {enquiries.map((item) => {
                const statusMeta = getStatusMeta(item.status);
                const isSelected = item.id === selected?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(item.id);
                      setConfirmDeleteId(null);
                    }}
                    className={`w-full rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-gold/60 bg-surface-hover shadow-[0_0_0_1px_rgba(212,175,106,0.2)]"
                        : "border-line bg-surface hover:border-line-strong hover:bg-surface-hover"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-ink">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-ink-muted">
                          {item.businessName
                            ? `${item.businessName} · ${item.email}`
                            : item.email}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded bg-elevated px-2 py-0.5 text-gold-light">
                        {item.service}
                      </span>
                      <div className="flex items-center gap-2 text-ink-muted">
                        {item.emailNotificationSent ? (
                          <span
                            title="Email notification sent"
                            className="inline-flex items-center gap-1 text-emerald-400"
                          >
                            <MailCheck className="size-3.5" />
                          </span>
                        ) : (
                          <span
                            title="Email notification not sent"
                            className="inline-flex items-center gap-1 text-amber-400"
                          >
                            <MailWarning className="size-3.5" />
                          </span>
                        )}
                        <span>{formatShortDate(item.createdAt)}</span>
                      </div>
                    </div>
                  </button>
                );
              })}

              {pagination.totalPages > 1 && (
                <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-xs text-ink-muted">
                  <span>
                    Page {pagination.page} of {pagination.totalPages} (
                    {pagination.totalItems} total)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="xs"
                      disabled={pagination.page <= 1 || isLoadingList}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      <ChevronLeft className="size-3.5" />
                      Prev
                    </Button>
                    <Button
                      variant="outline"
                      size="xs"
                      disabled={
                        pagination.page >= pagination.totalPages || isLoadingList
                      }
                      onClick={() =>
                        setPage((p) => Math.min(pagination.totalPages, p + 1))
                      }
                    >
                      Next
                      <ChevronRight className="size-3.5" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-7">
              {selected && (
                <div className="sticky top-24 rounded-xl border border-line bg-surface p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-xl font-semibold text-ink">
                          {selected.name}
                        </h2>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            getStatusMeta(selected.status).badgeClass
                          }`}
                        >
                          {getStatusMeta(selected.status).label}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                        <Clock className="size-3.5" />
                        Applied on {formatDateTime(selected.createdAt)} · Source:{" "}
                        <span className="font-mono text-ink-secondary">
                          {selected.source}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {confirmDeleteId === selected.id ? (
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="destructive"
                            size="xs"
                            disabled={deletingId === selected.id}
                            onClick={() => void handleDelete(selected.id)}
                          >
                            {deletingId === selected.id
                              ? "Deleting..."
                              : "Confirm Delete"}
                          </Button>
                          <Button
                            variant="ghost"
                            size="xs"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => setConfirmDeleteId(selected.id)}
                          className="text-ink-muted hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                          Delete
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Contact & Project Metadata */}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-line bg-elevated p-3.5">
                      <p className="text-[11px] tracking-wider text-ink-muted uppercase">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${selected.email}`}
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-gold-light hover:underline"
                      >
                        <Mail className="size-3.5" />
                        {selected.email}
                      </a>
                    </div>

                    <div className="rounded-lg border border-line bg-elevated p-3.5">
                      <p className="text-[11px] tracking-wider text-ink-muted uppercase">
                        Phone / WhatsApp
                      </p>
                      {selected.phone ? (
                        <div className="mt-1 flex flex-wrap items-center gap-3">
                          <a
                            href={`tel:${selected.phone}`}
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-gold-light"
                          >
                            <Phone className="size-3.5" />
                            {selected.phone}
                          </a>
                          <a
                            href={`https://wa.me/${selected.phone.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline"
                          >
                            <MessageCircle className="size-3.5" />
                            WhatsApp
                          </a>
                        </div>
                      ) : (
                        <p className="mt-1 text-sm text-ink-muted">
                          Not provided
                        </p>
                      )}
                    </div>

                    <div className="rounded-lg border border-line bg-elevated p-3.5">
                      <p className="text-[11px] tracking-wider text-ink-muted uppercase">
                        Service Requested
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink">
                        <Briefcase className="size-3.5 text-gold" />
                        {selected.service}
                      </p>
                    </div>

                    <div className="rounded-lg border border-line bg-elevated p-3.5">
                      <p className="text-[11px] tracking-wider text-ink-muted uppercase">
                        Budget & Business
                      </p>
                      <p className="mt-1 text-sm text-ink">
                        {selected.budget || "Not specified"}
                        {selected.businessName
                          ? ` · ${selected.businessName}`
                          : ""}
                      </p>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mt-5">
                    <p className="mb-2 text-[11px] tracking-wider text-ink-muted uppercase">
                      Project Requirements
                    </p>
                    <div className="rounded-lg border border-line bg-elevated p-4 text-sm leading-relaxed whitespace-pre-wrap text-ink-secondary">
                      {selected.message}
                    </div>
                  </div>

                  {/* Status Controls */}
                  <div className="mt-5 border-t border-line pt-5">
                    <p className="mb-2.5 text-[11px] tracking-wider text-ink-muted uppercase">
                      Update Application Status
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {STATUS_OPTIONS.map((opt) => {
                        const isCurrent = selected.status === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={isCurrent || updatingId === selected.id}
                            onClick={() =>
                              void handleStatusChange(selected.id, opt.value)
                            }
                            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-all ${
                              isCurrent
                                ? `${opt.badgeClass} cursor-default`
                                : "border-line-strong bg-elevated text-ink-secondary hover:border-gold/40 hover:text-ink disabled:opacity-50"
                            }`}
                          >
                            {isCurrent && (
                              <CheckCircle2 className="size-3.5" />
                            )}
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Email Notification Action */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-elevated px-4 py-3">
                    <div className="flex items-center gap-2.5 text-xs">
                      {selected.emailNotificationSent ? (
                        <MailCheck className="size-4 text-emerald-400" />
                      ) : (
                        <MailWarning className="size-4 text-amber-400" />
                      )}
                      <div>
                        <p className="font-medium text-ink">
                          {selected.emailNotificationSent
                            ? "Email notification sent"
                            : "Email notification not sent yet"}
                        </p>
                        <p className="text-ink-muted">
                          Recipient: {emailConfig.recipient}
                        </p>
                      </div>
                    </div>

                    <Button
                      variant="goldOutline"
                      size="sm"
                      disabled={
                        !emailConfig.configured || notifyingId === selected.id
                      }
                      onClick={() => void handleResendEmail(selected.id)}
                    >
                      <Send className="size-3.5" />
                      {notifyingId === selected.id
                        ? "Sending..."
                        : selected.emailNotificationSent
                          ? "Resend Email"
                          : "Send Email Now"}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
          </>
        )}
      </main>
    </div>
  );
}
