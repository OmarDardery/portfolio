import type { EducationEntry, ExperienceEntry } from "../../data/resume";

interface ExperienceEducationProps {
  education: EducationEntry[];
  experiences: ExperienceEntry[];
  className?: string;
}

export function ExperienceEducation({
  education,
  experiences,
  className,
}: ExperienceEducationProps) {
  return (
    <div className={`space-y-10 ${className ?? ""}`}>
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-line pb-4">
          <h3 className="text-2xl md:text-3xl font-display font-medium tracking-tight text-ink">
            Experience
          </h3>
          <span className="text-[10px] font-medium font-mono text-muted uppercase tracking-[0.06em]">
            [{experiences.length}]
          </span>
        </div>
        <div className="space-y-5">
          {experiences.map((experience, index) => (
            <article
              key={`${experience.company}-${index}`}
              className="rounded-3xl border border-line bg-surface p-5 md:p-6"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h4 className="text-xl md:text-2xl font-display font-medium tracking-tight text-ink">
                    {experience.role}
                  </h4>
                  <p className="text-sm md:text-base font-semibold text-muted">
                    {experience.company}
                  </p>
                </div>
                <div className="text-xs md:text-sm font-medium uppercase tracking-[0.06em] font-mono text-muted">
                  {experience.dates}
                </div>
              </div>

              <p className="mt-2 text-xs md:text-sm font-medium uppercase tracking-[0.06em] font-mono text-muted">
                {experience.location}
              </p>

              <ul className="mt-4 space-y-2 text-sm md:text-base text-muted font-medium">
                {experience.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between border-b border-line pb-4">
          <h3 className="text-2xl md:text-3xl font-display font-medium tracking-tight text-ink">
            Education
          </h3>
          <span className="text-[10px] font-medium font-mono text-muted uppercase tracking-[0.06em]">
            [{education.length}]
          </span>
        </div>
        <div className="space-y-5">
          {education.map((entry, index) => (
            <article
              key={`${entry.institution}-${index}`}
              className="rounded-3xl border border-line bg-surface p-5 md:p-6"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h4 className="text-xl md:text-2xl font-display font-medium tracking-tight text-ink">
                    {entry.institution}
                  </h4>
                  <p className="text-sm md:text-base font-semibold text-muted">
                    {entry.program}
                  </p>
                </div>
                <div className="text-xs md:text-sm font-medium uppercase tracking-[0.06em] font-mono text-muted">
                  {entry.dates}
                </div>
              </div>

              <p className="mt-2 text-xs md:text-sm font-medium uppercase tracking-[0.06em] font-mono text-muted">
                {entry.location}
              </p>

              {entry.highlights && entry.highlights.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.highlights.map((highlight, highlightIndex) => (
                    <span
                      key={highlightIndex}
                      className="px-3 py-1 rounded-full bg-beige border border-line font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
