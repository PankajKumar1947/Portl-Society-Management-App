import { installStepsContent } from "@/content/download";

export function InstallSteps() {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 lg:p-12">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-3xl">
            {installStepsContent.title}
          </h2>
          <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base">
            {installStepsContent.description}
          </p>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {installStepsContent.steps.map((item) => (
            <li
              key={item.step}
              className="flex flex-col gap-3 rounded-2xl border border-border bg-background/60 p-5"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {item.step}
              </span>
              <h3 className="font-heading text-lg font-semibold text-ink">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
