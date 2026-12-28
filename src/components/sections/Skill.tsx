import Section from "@/components/layout/Section";
import { skills } from "@/content/site";

export default function Skill() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y border-y text-[0.9375rem]">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="font-medium">{s.group}</dt>
            <dd className="text-muted-foreground">{s.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
