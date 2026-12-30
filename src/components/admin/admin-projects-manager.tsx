"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  FolderKanban,
  Github,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { AdminProject } from "@/lib/admin-projects";
import { Button } from "@/components/ui/button";

interface ProjectFormState {
  title: string;
  slug: string;
  category: string;
  description: string;
  technologiesText: string;
  thumbnail: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  tone: "plum" | "amber" | "blue";
  monogram: string;
}

const EMPTY_FORM: ProjectFormState = {
  title: "",
  slug: "",
  category: "",
  description: "",
  technologiesText: "",
  thumbnail: "",
  liveUrl: "",
  githubUrl: "",
  featured: true,
  published: true,
  order: 0,
  tone: "amber",
  monogram: "",
};

function toFormState(project: AdminProject): ProjectFormState {
  return {
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    technologiesText: project.technologies.join(", "),
    thumbnail: project.thumbnail ?? "",
    liveUrl: project.liveUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    featured: project.featured,
    published: project.published,
    order: project.order,
    tone: project.tone,
    monogram: project.monogram,
  };
}

export function AdminProjectsManager({
  databaseConfigured,
}: {
  databaseConfigured: boolean;
}) {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/projects", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as {
        projects?: AdminProject[];
        error?: string;
      } | null;

      if (!res.ok) {
        setError(data?.error ?? "Unable to load projects.");
        return;
      }

      setProjects(data?.projects ?? []);
    } catch {
      setError("Network error while loading projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (databaseConfigured) {
      void loadProjects();
    } else {
      setLoading(false);
    }
  }, [databaseConfigured, loadProjects]);

  function openCreateForm() {
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      order: projects.length,
    });
    setIsFormOpen(true);
  }

  function openEditForm(project: AdminProject) {
    setEditingId(project.id);
    setForm(toFormState(project));
    setIsFormOpen(true);
  }

  async function handleThumbnailUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body,
      });
      const data = (await res.json().catch(() => null)) as {
        url?: string;
        error?: string;
      } | null;

      if (!res.ok || !data?.url) {
        toast.error(data?.error ?? "Upload failed. Paste an image URL instead.");
        return;
      }

      setForm((prev) => ({ ...prev, thumbnail: data.url! }));
      toast.success("Thumbnail uploaded.");
    } catch {
      toast.error("Network error during upload.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const technologies = form.technologiesText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title,
      slug: form.slug,
      category: form.category,
      description: form.description,
      technologies,
      thumbnail: form.thumbnail.trim() || null,
      liveUrl: form.liveUrl.trim() || null,
      githubUrl: form.githubUrl.trim() || null,
      featured: form.featured,
      published: form.published,
      order: Number(form.order) || 0,
      tone: form.tone,
      monogram: form.monogram.trim(),
    };

    try {
      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as {
        project?: AdminProject;
        error?: string;
      } | null;

      if (!res.ok || !data?.project) {
        toast.error(data?.error ?? "Unable to save project.");
        return;
      }

      toast.success(editingId ? "Project updated." : "Project created.");
      setIsFormOpen(false);
      setEditingId(null);
      await loadProjects();
    } catch {
      toast.error("Network error while saving project.");
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleFlag(
    project: AdminProject,
    field: "published" | "featured"
  ) {
    setTogglingId(`${project.id}:${field}`);
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: !project[field] }),
      });
      const data = (await res.json().catch(() => null)) as {
        project?: AdminProject;
        error?: string;
      } | null;

      if (!res.ok || !data?.project) {
        toast.error(data?.error ?? "Failed to update project.");
        return;
      }

      setProjects((prev) =>
        prev.map((item) => (item.id === project.id ? data.project! : item))
      );
      toast.success(
        field === "published"
          ? data.project.published
            ? "Project published to live site."
            : "Project unpublished."
          : data.project.featured
            ? "Project marked as featured."
            : "Removed from featured."
      );
    } catch {
      toast.error("Network error while updating project.");
    } finally {
      setTogglingId(null);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        toast.error(data?.error ?? "Unable to delete project.");
        return;
      }

      toast.success("Project deleted.");
      setConfirmDeleteId(null);
      setProjects((prev) => prev.filter((item) => item.id !== id));
    } catch {
      toast.error("Network error while deleting project.");
    } finally {
      setDeletingId(null);
    }
  }

  if (!databaseConfigured) {
    return (
      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-6 text-sm text-amber-200">
        Configure <code className="font-mono">MONGODB_URI</code> to create and
        manage portfolio projects from the admin dashboard.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4">
        <div>
          <h2 className="text-base font-semibold text-ink">
            Portfolio Projects ({projects.length})
          </h2>
          <p className="text-xs text-ink-muted">
            Published &amp; featured projects appear automatically on the home
            page.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void loadProjects()}
            disabled={loading}
          >
            <RefreshCw className={`size-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
          <Button variant="gold" size="sm" onClick={openCreateForm}>
            <Plus className="size-4" />
            New Project
          </Button>
        </div>
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-gold/40 bg-surface p-6"
        >
          <div className="flex items-center justify-between border-b border-line pb-4">
            <h3 className="text-base font-semibold text-ink">
              {editingId ? "Edit Project" : "Add New Project"}
            </h3>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="rounded-md p-1 text-ink-muted hover:bg-elevated hover:text-ink"
              aria-label="Close form"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="e.g. Velvet Roasters Store"
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Slug (optional)
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }
                placeholder="auto-generated-from-title"
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 font-mono text-xs text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Category *
              </label>
              <input
                type="text"
                required
                value={form.category}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value }))
                }
                placeholder="e.g. E-Commerce · Next.js"
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                value={form.technologiesText}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    technologiesText: e.target.value,
                  }))
                }
                placeholder="Next.js, TypeScript, MongoDB, Tailwind CSS"
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Concise summary of the project, architecture, and business outcome..."
                className="w-full rounded-md border border-line-strong bg-elevated p-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Thumbnail Image URL (or Upload via ImageKit)
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  value={form.thumbnail}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, thumbnail: e.target.value }))
                  }
                  placeholder="https://ik.imagekit.io/..."
                  className="h-10 flex-1 rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
                <label className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-line-strong bg-elevated px-4 text-xs font-medium text-ink hover:border-gold/50 hover:text-gold-light">
                  {uploading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <ImagePlus className="size-4" />
                  )}
                  {uploading ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleThumbnailUpload}
                    disabled={uploading}
                    className="sr-only"
                  />
                </label>
              </div>
              {form.thumbnail && (
                <div className="mt-2 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.thumbnail}
                    alt="Thumbnail preview"
                    className="h-14 w-24 rounded border border-line object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, thumbnail: "" }))
                    }
                    className="text-xs text-ink-muted hover:text-red-300"
                  >
                    Remove thumbnail
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                Live URL
              </label>
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, liveUrl: e.target.value }))
                }
                placeholder="https://example.com"
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, githubUrl: e.target.value }))
                }
                placeholder="https://github.com/..."
                className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 sm:col-span-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                  Order
                </label>
                <input
                  type="number"
                  min={0}
                  max={9999}
                  value={form.order}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      order: Number(e.target.value) || 0,
                    }))
                  }
                  className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                  Card Tone
                </label>
                <select
                  value={form.tone}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      tone: e.target.value as ProjectFormState["tone"],
                    }))
                  }
                  className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink focus:border-gold focus:outline-none"
                >
                  <option value="amber">Amber</option>
                  <option value="plum">Plum</option>
                  <option value="blue">Blue</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-secondary uppercase">
                  Monogram
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={form.monogram}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, monogram: e.target.value }))
                  }
                  placeholder="VR"
                  className="h-10 w-full rounded-md border border-line-strong bg-elevated px-3 text-sm text-ink uppercase focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      published: e.target.checked,
                    }))
                  }
                  className="size-4 accent-[#d4af6a]"
                />
                Published (visible via API &amp; site)
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      featured: e.target.checked,
                    }))
                  }
                  className="size-4 accent-[#d4af6a]"
                />
                Featured on Home Page
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsFormOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="gold" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Create Project"}
            </Button>
          </div>
        </form>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-44 animate-pulse rounded-xl border border-line bg-surface p-5"
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface/60 px-6 py-16 text-center">
          <FolderKanban className="mb-3 size-10 text-ink-muted" />
          <h3 className="text-base font-semibold text-ink">
            No custom projects in database yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-ink-muted">
            The public site currently falls back to static portfolio items until
            you publish projects here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-ink-muted">
                        #{project.order}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-gold uppercase">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate text-lg font-semibold text-ink">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      disabled={togglingId === `${project.id}:published`}
                      onClick={() => void handleToggleFlag(project, "published")}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                        project.published
                          ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                          : "border-line-strong bg-elevated text-ink-muted"
                      }`}
                    >
                      {project.published ? "Published" : "Draft"}
                    </button>
                    <button
                      type="button"
                      disabled={togglingId === `${project.id}:featured`}
                      onClick={() => void handleToggleFlag(project, "featured")}
                      title="Toggle featured"
                      className={`rounded-full border p-1 transition-colors ${
                        project.featured
                          ? "border-gold/40 bg-gold-soft text-gold-light"
                          : "border-line-strong bg-elevated text-ink-muted"
                      }`}
                    >
                      <Star className="size-3.5" />
                    </button>
                  </div>
                </div>

                <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
                  {project.description}
                </p>

                {project.technologies.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <div className="flex items-center gap-3 text-xs text-ink-muted">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-gold-light"
                    >
                      <ExternalLink className="size-3.5" />
                      Live
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-gold-light"
                    >
                      <Github className="size-3.5" />
                      Code
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditForm(project)}
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>

                  {confirmDeleteId === project.id ? (
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="destructive"
                        size="sm"
                        disabled={deletingId === project.id}
                        onClick={() => void handleDelete(project.id)}
                      >
                        {deletingId === project.id ? "Deleting..." : "Confirm"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setConfirmDeleteId(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setConfirmDeleteId(project.id)}
                      className="text-red-300 hover:border-destructive/50 hover:bg-destructive/10"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
