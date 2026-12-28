import Section from "@/components/layout/Section";
import { now } from "@/content/site";

export default function Now() {
  return (
    <Section id="now" title="Now">
      <p className="text-lg">{now.intro}</p>
      <dl className="mt-8 grid gap-6 sm:grid-cols-3">
        {now.items.map((item) => (
          <div key={item.title} className="border-t-2 border-primary pt-3">
            <dt className="font-semibold">{item.title}</dt>
            <dd className="mt-1.5 text-[0.9375rem] text-muted-foreground">{item.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
