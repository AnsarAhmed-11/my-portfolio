"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Save } from "lucide-react";
import { toast } from "sonner";
import type { PublicSiteSettings } from "@/lib/site-config";
import { Button } from "@/components/ui/button";

function toDateInputValue(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

export function AdminSettingsManager({
  databaseConfigured,
}: {
  databaseConfigured: boolean;
}) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<PublicSiteSettings | null>(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as {
        settings?: PublicSiteSettings;
        error?: string;
      } | null;

      if (!res.ok || !data?.settings) {
        setError(data?.error ?? "Unable to load website settings.");
        return;
      }

      setForm(data.settings);
    } catch {
      setError("Network error while loading website settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => null)) as {
        settings?: PublicSiteSettings;
        error?: string;
      } | null;

      if (!res.ok || !data?.settings) {
        toast.error(data?.error ?? "Unable to save settings.");
        return;
      }

      setForm(data.settings);
      toast.success("Website settings saved and published.");
    } catch {
      toast.error("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-36 animate-pulse rounded-xl border border-line bg-surface p-6"
          />
        ))}
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-6 text-sm text-red-200">
        <p>{error ?? "Unable to load website settings."}</p>
        <Button
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={() => void loadSettings()}
        >
          <RefreshCw className="size-3.5" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {!databaseConfigured && (
        <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-200">
          MongoDB is not configured. Showing defaults from environment
          variables; configure <code className="font-mono">MONGODB_URI</code> to
          save changes.
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Brand & Contact */}
        <section className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <h2 className="text-base font-semibold text-ink">
            Brand &amp; Contact
          </h2>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
              Brand / Studio Name
            </label>
            <input
              type="text"
              required
              value={form.brandName}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, brandName: e.target.value } : prev
                )
              }
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
              Contact Email Address
            </label>
            <input
              type="email"
              required
              value={form.contactEmail}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, contactEmail: e.target.value } : prev
                )
              }
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
              WhatsApp Number (with country code)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, whatsappNumber: e.target.value } : prev
                )
              }
              placeholder="e.g. +919876543210"
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </section>

        {/* Availability Status */}
        <section className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <h2 className="text-base font-semibold text-ink">
            Business Availability
          </h2>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
              Availability Status
            </label>
            <select
              value={form.availabilityStatus}
              onChange={(e) =>
                setForm((prev) =>
                  prev
                    ? {
                        ...prev,
                        availabilityStatus: e.target
                          .value as PublicSiteSettings["availabilityStatus"],
                      }
                    : prev
                )
              }
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            >
              <option value="available">Available (Green / Gold)</option>
              <option value="limited">Limited Slots (Amber)</option>
              <option value="booked">Booked Out (Red)</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
              Hero Availability Badge Text
            </label>
            <input
              type="text"
              required
              value={form.availabilityText}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, availabilityText: e.target.value } : prev
                )
              }
              placeholder="Available for new projects"
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </section>

        {/* Social Media Links */}
        <section className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <h2 className="text-base font-semibold text-ink">
            Social Media Links
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                GitHub URL
              </label>
              <input
                type="url"
                value={form.socialLinks.github}
                onChange={(e) =>
                  setForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          socialLinks: {
                            ...prev.socialLinks,
                            github: e.target.value,
                          },
                        }
                      : prev
                  )
                }
                placeholder="https://github.com/..."
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={form.socialLinks.linkedin}
                onChange={(e) =>
                  setForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          socialLinks: {
                            ...prev.socialLinks,
                            linkedin: e.target.value,
                          },
                        }
                      : prev
                  )
                }
                placeholder="https://linkedin.com/in/..."
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Instagram URL
              </label>
              <input
                type="url"
                value={form.socialLinks.instagram ?? ""}
                onChange={(e) =>
                  setForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          socialLinks: {
                            ...prev.socialLinks,
                            instagram: e.target.value,
                          },
                        }
                      : prev
                  )
                }
                placeholder="https://instagram.com/..."
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                X (Twitter) URL
              </label>
              <input
                type="url"
                value={form.socialLinks.x ?? ""}
                onChange={(e) =>
                  setForm((prev) =>
                    prev
                      ? {
                          ...prev,
                          socialLinks: {
                            ...prev.socialLinks,
                            x: e.target.value,
                          },
                        }
                      : prev
                  )
                }
                placeholder="https://x.com/..."
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Promotional Offer */}
        <section className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-ink">
              Promotional Offer
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-ink">
              <input
                type="checkbox"
                checked={form.offerEnabled}
                onChange={(e) =>
                  setForm((prev) =>
                    prev ? { ...prev, offerEnabled: e.target.checked } : prev
                  )
                }
                className="size-4 accent-[#d4af6a]"
              />
              Offer Active
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Offer Label
              </label>
              <input
                type="text"
                required
                value={form.offerLabel}
                onChange={(e) =>
                  setForm((prev) =>
                    prev ? { ...prev, offerLabel: e.target.value } : prev
                  )
                }
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Offer Price (INR)
              </label>
              <input
                type="number"
                min={0}
                required
                value={form.offerPrice}
                onChange={(e) =>
                  setForm((prev) =>
                    prev
                      ? { ...prev, offerPrice: Number(e.target.value) || 0 }
                      : prev
                  )
                }
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Start Date
              </label>
              <input
                type="date"
                required
                value={toDateInputValue(form.offerStartDate)}
                onChange={(e) =>
                  setForm((prev) =>
                    prev && e.target.value
                      ? {
                          ...prev,
                          offerStartDate: new Date(
                            `${e.target.value}T00:00:00+05:30`
                          ).toISOString(),
                        }
                      : prev
                  )
                }
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                End Date
              </label>
              <input
                type="date"
                required
                value={toDateInputValue(form.offerEndDate)}
                onChange={(e) =>
                  setForm((prev) =>
                    prev && e.target.value
                      ? {
                          ...prev,
                          offerEndDate: new Date(
                            `${e.target.value}T23:59:59+05:30`
                          ).toISOString(),
                        }
                      : prev
                  )
                }
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* SEO Metadata */}
        <section className="space-y-4 rounded-xl border border-line bg-surface p-6 lg:col-span-2">
          <h2 className="text-base font-semibold text-ink">
            Homepage SEO Metadata
          </h2>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-ink-secondary uppercase">
                SEO Title
              </label>
              <span className="font-mono text-[10px] text-ink-muted">
                {form.seoTitle.length}/120
              </span>
            </div>
            <input
              type="text"
              required
              maxLength={120}
              value={form.seoTitle}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, seoTitle: e.target.value } : prev
                )
              }
              className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-ink-secondary uppercase">
                SEO Description
              </label>
              <span className="font-mono text-[10px] text-ink-muted">
                {form.seoDescription.length}/320
              </span>
            </div>
            <textarea
              required
              rows={3}
              maxLength={320}
              value={form.seoDescription}
              onChange={(e) =>
                setForm((prev) =>
                  prev ? { ...prev, seoDescription: e.target.value } : prev
                )
              }
              className="w-full rounded-md border border-line-strong bg-elevated p-3 text-sm text-ink focus:border-gold focus:outline-none"
            />
          </div>
        </section>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={saving || !databaseConfigured}
        >
          <Save className="size-4" />
          {saving ? "Saving Settings..." : "Save Website Settings"}
        </Button>
      </div>
    </form>
  );
}
