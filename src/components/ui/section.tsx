import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  bordered = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-20 py-20 sm:py-28 lg:py-32",
        bordered && "border-t border-line",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionLabel({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase",
        className
      )}
    >
      <span className="text-gold">{index}</span>
      <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
      <span className="text-ink-muted">{label}</span>
    </div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
  align = "split",
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "split" | "left" | "center";
}) {
  if (align === "center") {
    return (
      <div className={cn("mx-auto mb-14 max-w-2xl text-center sm:mb-20", className)}>
        <SectionLabel index={index} label={label} className="mb-5 justify-center" />
        <h2 className="text-3xl leading-[1.06] font-semibold tracking-[-0.04em] text-ink sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  if (align === "left") {
    return (
      <div className={cn("mb-12 max-w-2xl sm:mb-16", className)}>
        <SectionLabel index={index} label={label} className="mb-5" />
        <h2 className="text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        <SectionLabel index={index} label={label} className="mb-5" />
        <h2 className="text-3xl leading-[1.05] font-semibold tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.2rem]">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-sm text-sm leading-relaxed text-ink-muted md:text-right">
          {description}
        </p>
      ) : null}
    </div>
  );
}
