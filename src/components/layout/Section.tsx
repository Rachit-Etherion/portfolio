import type { ReactNode } from "react";

/** Heading in a narrow left column on wide screens, content on the right. Stacks on mobile. */
export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t py-16 sm:py-20">
      <div className="container-page reveal grid gap-8 md:grid-cols-[11rem_1fr] md:gap-12">
        <h2 id={`${id}-title`} className="text-base font-semibold md:pt-0.5">
          {title}
        </h2>
        <div className="min-w-0 max-w-[42rem]">{children}</div>
      </div>
    </section>
  );
}
