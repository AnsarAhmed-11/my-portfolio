"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import type { z } from "zod";
import { contactBudgetOptions, contactServiceOptions } from "@/data/portfolio";
import {
  buildWhatsAppUrl,
  type PublicSiteSettings,
  SITE_CONFIG,
} from "@/lib/site-config";
import { enquirySchema } from "@/lib/validation";
import { Section, SectionLabel } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

type EnquiryFormInput = z.input<typeof enquirySchema>;

export function EnquiryForm({
  source = "homepage_contact",
  defaultService = "Portfolio Website",
  defaultBudget = "",
  compact = false,
}: {
  source?: string;
  defaultService?: string;
  defaultBudget?: string;
  compact?: boolean;
}) {
  const [feedback, setFeedback] = useState<{
    type: "success" | "warning" | "error";
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      businessName: "",
      service: defaultService,
      budget: defaultBudget,
      message: "",
      source,
      website: "",
    },
  });

  async function onSubmit(values: EnquiryFormInput) {
    setFeedback(null);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        emailSent?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (!response.ok) {
        if (data?.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            const first = messages?.[0];
            if (
              first &&
              [
                "name",
                "email",
                "phone",
                "businessName",
                "service",
                "budget",
                "message",
              ].includes(field)
            ) {
              setError(field as keyof EnquiryFormInput, {
                type: "server",
                message: first,
              });
            }
          }
        }
        const msg =
          data?.error ||
          "Could not submit your enquiry right now. Please try again or email us directly.";
        setFeedback({ type: "error", text: msg });
        toast.error(msg);
        return;
      }

      const emailConfirmed = Boolean(data?.emailSent);
      const msg =
        data?.message ||
        (emailConfirmed
          ? "Thank you! Your enquiry has been saved and our team has been notified by email."
          : "Your enquiry has been saved successfully. Email notification could not be confirmed.");

      setFeedback({
        type: emailConfirmed ? "success" : "warning",
        text: msg,
      });
      toast.success(
        emailConfirmed
          ? "Enquiry submitted and email notification sent."
          : "Enquiry saved successfully.",
      );
      reset({
        name: "",
        email: "",
        phone: "",
        businessName: "",
        service: defaultService,
        budget: defaultBudget,
        message: "",
        source,
        website: "",
      });
    } catch {
      const msg = "Network error while sending enquiry. Please try again.";
      setFeedback({ type: "error", text: msg });
      toast.error(msg);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-md border border-input bg-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-[#6e685f] transition-colors focus:border-gold focus:outline-none aria-[invalid=true]:border-destructive";

  const errorTextClass = "mt-1.5 text-xs text-red-300";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl border border-line bg-surface p-6 sm:p-8"
      noValidate
    >
      {/* Hidden source & honeypot anti-spam field */}
      <input type="hidden" {...register("source")} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${source}-website`}>Leave this empty</label>
        <input
          id={`${source}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${source}-name`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Name <span className="text-gold">*</span>
          </label>
          <input
            id={`${source}-name`}
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
            {...register("name")}
          />
          {errors.name ? (
            <p className={errorTextClass}>{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${source}-email`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Email <span className="text-gold">*</span>
          </label>
          <input
            id={`${source}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
            {...register("email")}
          />
          {errors.email ? (
            <p className={errorTextClass}>{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${source}-phone`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Phone / WhatsApp
          </label>
          <input
            id={`${source}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
            {...register("phone")}
          />
          {errors.phone ? (
            <p className={errorTextClass}>{errors.phone.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${source}-businessName`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Business / Brand Name
          </label>
          <input
            id={`${source}-businessName`}
            type="text"
            placeholder="Optional"
            aria-invalid={Boolean(errors.businessName)}
            className={inputClass}
            {...register("businessName")}
          />
          {errors.businessName ? (
            <p className={errorTextClass}>{errors.businessName.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${source}-service`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Website Type <span className="text-gold">*</span>
          </label>
          <select
            id={`${source}-service`}
            aria-invalid={Boolean(errors.service)}
            className={inputClass}
            {...register("service")}
          >
            {contactServiceOptions.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-elevated text-ink"
              >
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p className={errorTextClass}>{errors.service.message}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${source}-budget`}
            className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
          >
            Budget Range
          </label>
          <select
            id={`${source}-budget`}
            aria-invalid={Boolean(errors.budget)}
            className={inputClass}
            {...register("budget")}
          >
            <option value="" className="bg-elevated text-ink-muted">
              Select an estimate
            </option>
            {contactBudgetOptions.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-elevated text-ink"
              >
                {option}
              </option>
            ))}
          </select>
          {errors.budget ? (
            <p className={errorTextClass}>{errors.budget.message}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${source}-message`}
          className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase"
        >
          Project Requirements <span className="text-gold">*</span>
        </label>
        <textarea
          id={`${source}-message`}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your website goals, preferred pages, timeline, or any reference links..."
          aria-invalid={Boolean(errors.message)}
          className={`${inputClass} resize-y min-h-25 max-h-80`}
          {...register("message")}
        />
        {errors.message ? (
          <p className={errorTextClass}>{errors.message.message}</p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Sending enquiry..." : "Send Project Enquiry"}
          <Send className="size-4" />
        </Button>

        <span className="font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
          No obligation · Clear quote
        </span>
      </div>

      {feedback ? (
        <div
          role={feedback.type === "error" ? "alert" : "status"}
          className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
            feedback.type === "success"
              ? "border-gold/40 bg-gold-soft text-gold-light"
              : feedback.type === "warning"
                ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                : "border-destructive/40 bg-destructive/10 text-red-200"
          }`}
        >
          {feedback.type !== "error" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" />
          ) : null}
          <span>{feedback.text}</span>
        </div>
      ) : null}
    </form>
  );
}

export function Contact({ settings }: { settings?: PublicSiteSettings }) {
  const email = settings?.contactEmail || SITE_CONFIG.email;
  const socialLinks = settings?.socialLinks ?? SITE_CONFIG.socialLinks;
  const whatsappUrl = buildWhatsAppUrl("general", settings?.whatsappNumber);

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <Reveal>
          <SectionLabel index="08" label="Contact" />
          <h2 className="mt-6 text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.3rem]">
            Let&apos;s build{" "}
            <em className="font-serif font-medium italic text-gold-light">
              something lasting.
            </em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-[1.85] text-ink-muted sm:text-[15px]">
            Share your project details, timeline, and goals. We&apos;ll review
            your requirements and respond with practical next steps and a clear
            scope.
          </p>

          <div className="mt-10 space-y-4 border-t border-line pt-7 text-sm">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
            >
              <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-gold">
                <Mail className="size-4" />
              </span>
              <span className="break-all">{email}</span>
            </a>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
              >
                <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-gold">
                  <MessageCircle className="size-4" />
                </span>
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="size-3.5 text-ink-muted" />
              </a>
            ) : null}

            {socialLinks.github ? (
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
              >
                <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-gold">
                  <Github className="size-4" />
                </span>
                <span>GitHub</span>
                <ArrowUpRight className="size-3.5 text-ink-muted" />
              </a>
            ) : null}

            {socialLinks.linkedin ? (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-ink-secondary transition-colors hover:text-gold-light"
              >
                <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-gold">
                  <Linkedin className="size-4" />
                </span>
                <span>LinkedIn</span>
                <ArrowUpRight className="size-3.5 text-ink-muted" />
              </a>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <EnquiryForm source="homepage_contact" />
        </Reveal>
      </div>
    </Section>
  );
}
