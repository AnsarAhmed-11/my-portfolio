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

export const EMPTY_ENQUIRY_STATS: EnquiryStats = {
  total: 0,
  new: 0,
  contacted: 0,
  quoted: 0,
  closed: 0,
  archived: 0,
};

function toIsoString(value: unknown): string {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? new Date(0).toISOString() : value.toISOString();
  }
  if (typeof value === "string" || typeof value === "number") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? new Date(0).toISOString() : parsed.toISOString();
  }
  return new Date(0).toISOString();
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
  createdAt?: Date | string;
  updatedAt?: Date | string;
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
    createdAt: toIsoString(doc.createdAt),
    updatedAt: toIsoString(doc.updatedAt),
  };
}

function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface EnquiryPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export async function listAdminEnquiries(options?: {
  status?: string;
  search?: string;
  page?: number;
  pageSize?: number;
  limit?: number;
}): Promise<{
  enquiries: SerializedEnquiry[];
  stats: EnquiryStats;
  pagination: EnquiryPagination;
  databaseConfigured: boolean;
}> {
  const pageSize = Math.min(
    Math.max(Math.trunc(options?.pageSize ?? options?.limit ?? 20), 1),
    100
  );
  const requestedPage = Math.max(Math.trunc(options?.page ?? 1), 1);

  if (!isDatabaseConfigured()) {
    return {
      enquiries: [],
      stats: { ...EMPTY_ENQUIRY_STATS },
      pagination: { page: 1, pageSize, totalItems: 0, totalPages: 1 },
      databaseConfigured: false,
    };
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

  const [totalItems, grouped] = await Promise.all([
    Enquiry.countDocuments(filter),
    Enquiry.aggregate<{ _id: EnquiryStatus; count: number }>([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const page = Math.min(requestedPage, totalPages);
  const skip = (page - 1) * pageSize;

  const docs = await Enquiry.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageSize)
    .lean();

  const stats: EnquiryStats = { ...EMPTY_ENQUIRY_STATS };
  for (const row of grouped) {
    if (row._id in stats) {
      stats[row._id] = row.count;
      stats.total += row.count;
    }
  }

  return {
    enquiries: docs.map(serializeEnquiry),
    stats,
    pagination: { page, pageSize, totalItems, totalPages },
    databaseConfigured: true,
  };
}
