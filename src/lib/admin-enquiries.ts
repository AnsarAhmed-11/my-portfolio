import { connectToDatabase, isDatabaseConfigured } from "@/lib/mongodb";
import { Enquiry, ENQUIRY_STATUSES, type EnquiryStatus } from "@/models";

export interface SerializedEnquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  budget: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  emailNotificationSent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryStats {
  total: number;
  new: number;
  contacted: number;
  quoted: number;
  closed: number;
  archived: number;
}

export function serializeEnquiry(doc: {
  _id: unknown;
  name: string;
  email: string;
  phone?: string;
  businessName?: string;
  service: string;
  budget?: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  emailNotificationSent: boolean;
  createdAt: Date;
  updatedAt: Date;
}): SerializedEnquiry {
  return {
    id: String(doc._id),
    name: doc.name,
    email: doc.email,
    phone: doc.phone ?? "",
    businessName: doc.businessName ?? "",
    service: doc.service,
    budget: doc.budget ?? "",
    message: doc.message,
    source: doc.source ?? "homepage_contact",
    status: doc.status,
    emailNotificationSent: Boolean(doc.emailNotificationSent),
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function listAdminEnquiries(options?: {
  status?: string;
  search?: string;
  limit?: number;
}): Promise<{
  enquiries: SerializedEnquiry[];
  stats: EnquiryStats;
  databaseConfigured: boolean;
}> {
  const emptyStats: EnquiryStats = {
    total: 0,
    new: 0,
    contacted: 0,
    quoted: 0,
    closed: 0,
    archived: 0,
  };

  if (!isDatabaseConfigured()) {
    return { enquiries: [], stats: emptyStats, databaseConfigured: false };
  }

  await connectToDatabase();

  const filter: Record<string, unknown> = {};
  const statusParam = options?.status?.trim();
  if (
    statusParam &&
    statusParam !== "all" &&
    (ENQUIRY_STATUSES as readonly string[]).includes(statusParam)
  ) {
    filter.status = statusParam;
  }

  const search = options?.search?.trim();
  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [
      { name: regex },
      { email: regex },
      { phone: regex },
      { businessName: regex },
      { service: regex },
      { message: regex },
    ];
  }

  const limit = Math.min(Math.max(options?.limit ?? 100, 1), 500);

  const [docs, grouped] = await Promise.all([
    Enquiry.find(filter).sort({ createdAt: -1 }).limit(limit).lean(),
    Enquiry.aggregate<{ _id: EnquiryStatus; count: number }>([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const stats: EnquiryStats = { ...emptyStats };
  for (const row of grouped) {
    if (row._id in stats) {
      stats[row._id] = row.count;
      stats.total += row.count;
    }
  }

  return {
    enquiries: docs.map(serializeEnquiry),
    stats,
    databaseConfigured: true,
  };
}
