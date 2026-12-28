import { ThemeToggle } from "./theme-toggle";

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function Ramp({ name, steps }: { name: string; steps: number[] }) {
  return (
    <section>
      <h2 className="mb-3 font-medium">{name}</h2>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {steps.map((step) => (
          <li key={step} className="text-xs text-muted-color">
            <div
              className="mb-1 h-12 rounded-border border border-surface"
              style={{ background: `var(--p-${name}-${step})` }}
            />
            {step}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">AstraUI</h1>
          <p className="mt-2 text-muted-color">Theme preview. Components will follow.</p>
        </div>
        <ThemeToggle />
      </header>

      <Ramp name="primary" steps={shades} />
      <Ramp name="surface" steps={[0, ...shades]} />

      <section>
        <h2 className="mb-3 font-medium">semantic</h2>
        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-border bg-primary p-4 text-primary-contrast">bg-primary</div>
          <div className="rounded-border bg-highlight p-4">bg-highlight</div>
          <div className="rounded-border bg-emphasis p-4">bg-emphasis</div>
          <div className="rounded-border border border-surface p-4">
            text-color <span className="text-muted-color">text-muted-color</span>
          </div>
        </div>
      </section>
    </main>
  );
}
