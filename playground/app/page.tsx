import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function Ramp({ name, steps }: { name: string; steps: number[] }) {
  return (
    <section>
      <h2 className="mb-3 text-heading-5">{name}</h2>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
        {steps.map((step) => (
          <li key={step} className="text-xs text-content-muted">
            <div
              className="mb-1 h-12 rounded-content border border-content-border"
              style={{ background: `var(--astra-${name}-${step})` }}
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
          <h1 className="text-heading-1">AstraUI playground</h1>
          <p className="mt-2 text-body text-content-muted">Theme preview and one page per component.</p>
        </div>
        <ThemeToggle />
      </header>

      <nav aria-label="Components">
        <h2 className="mb-3 text-heading-5">components</h2>
        <ul className="flex flex-wrap gap-4">
          <li>
            <Link href="/button" className="text-primary-text hover:underline">
              Button
            </Link>
          </li>
          <li>
            <Link href="/button-group" className="text-primary-text hover:underline">
              ButtonGroup
            </Link>
          </li>
          <li>
            <Link href="/toggle-button" className="text-primary-text hover:underline">
              ToggleButton
            </Link>
          </li>
          <li>
            <Link href="/toggle-button-group" className="text-primary-text hover:underline">
              ToggleButtonGroup
            </Link>
          </li>
          <li>
            <Link href="/checkbox" className="text-primary-text hover:underline">
              Checkbox
            </Link>
          </li>
          <li>
            <Link href="/input" className="text-primary-text hover:underline">
              Input
            </Link>
          </li>
          <li>
            <Link href="/label" className="text-primary-text hover:underline">
              Label
            </Link>
          </li>
          <li>
            <Link href="/spinner" className="text-primary-text hover:underline">
              Spinner
            </Link>
          </li>
          <li>
            <Link href="/alert" className="text-primary-text hover:underline">
              Alert
            </Link>
          </li>
          <li>
            <Link href="/divider" className="text-primary-text hover:underline">
              Divider
            </Link>
          </li>
          <li>
            <Link href="/card" className="text-primary-text hover:underline">
              Card
            </Link>
          </li>
          <li>
            <Link href="/popover" className="text-primary-text hover:underline">
              Popover
            </Link>
          </li>
          <li>
            <Link href="/list-box" className="text-primary-text hover:underline">
              ListBox
            </Link>
          </li>
          <li>
            <Link href="/select" className="text-primary-text hover:underline">
              Select
            </Link>
          </li>
          <li>
            <Link href="/combo-box" className="text-primary-text hover:underline">
              ComboBox
            </Link>
          </li>
          <li>
            <Link href="/menu" className="text-primary-text hover:underline">
              Menu
            </Link>
          </li>
          <li>
            <Link href="/tooltip" className="text-primary-text hover:underline">
              Tooltip
            </Link>
          </li>
          <li>
            <Link href="/disclosure" className="text-primary-text hover:underline">
              Disclosure
            </Link>
          </li>
          <li>
            <Link href="/accordion" className="text-primary-text hover:underline">
              Accordion
            </Link>
          </li>
          <li>
            <Link href="/tabs" className="text-primary-text hover:underline">
              Tabs
            </Link>
          </li>
          <li>
            <Link href="/toolbar" className="text-primary-text hover:underline">
              Toolbar
            </Link>
          </li>
          <li>
            <Link href="/breadcrumb" className="text-primary-text hover:underline">
              Breadcrumb
            </Link>
          </li>
          <li>
            <Link href="/pagination" className="text-primary-text hover:underline">
              Pagination
            </Link>
          </li>
          <li>
            <Link href="/table" className="text-primary-text hover:underline">
              Table
            </Link>
          </li>
          <li>
            <Link href="/avatar" className="text-primary-text hover:underline">
              Avatar
            </Link>
          </li>
          <li>
            <Link href="/badge" className="text-primary-text hover:underline">
              Badge
            </Link>
          </li>
          <li>
            <Link href="/chip" className="text-primary-text hover:underline">
              Chip
            </Link>
          </li>
          <li>
            <Link href="/skeleton" className="text-primary-text hover:underline">
              Skeleton
            </Link>
          </li>
          <li>
            <Link href="/progress-bar" className="text-primary-text hover:underline">
              ProgressBar
            </Link>
          </li>
          <li>
            <Link href="/dialog" className="text-primary-text hover:underline">
              Dialog
            </Link>
          </li>
          <li>
            <Link href="/drawer" className="text-primary-text hover:underline">
              Drawer
            </Link>
          </li>
          <li>
            <Link href="/toast" className="text-primary-text hover:underline">
              Toast
            </Link>
          </li>
          <li>
            <Link href="/description" className="text-primary-text hover:underline">
              Description
            </Link>
          </li>
          <li>
            <Link href="/field-error" className="text-primary-text hover:underline">
              FieldError
            </Link>
          </li>
          <li>
            <Link href="/field" className="text-primary-text hover:underline">
              Field
            </Link>
          </li>
          <li>
            <Link href="/text-area" className="text-primary-text hover:underline">
              TextArea
            </Link>
          </li>
          <li>
            <Link href="/input-group" className="text-primary-text hover:underline">
              InputGroup
            </Link>
          </li>
          <li>
            <Link href="/fieldset" className="text-primary-text hover:underline">
              Fieldset
            </Link>
          </li>
          <li>
            <Link href="/checkbox-group" className="text-primary-text hover:underline">
              CheckboxGroup
            </Link>
          </li>
          <li>
            <Link href="/radio-group" className="text-primary-text hover:underline">
              RadioGroup
            </Link>
          </li>
          <li>
            <Link href="/switch" className="text-primary-text hover:underline">
              Switch
            </Link>
          </li>
          <li>
            <Link href="/form" className="text-primary-text hover:underline">
              A whole form
            </Link>
          </li>
          <li>
            <Link href="/dashboard" className="text-primary-text hover:underline">
              A whole dashboard
            </Link>
          </li>
        </ul>
      </nav>

      <section className="flex flex-col gap-3">
        <h2 className="text-heading-5">typography</h2>
        <p className="text-heading-1">heading-1: Build faster</p>
        <p className="text-heading-2">heading-2: Build faster</p>
        <p className="text-heading-3">heading-3: Build faster</p>
        <p className="text-heading-4">heading-4: Build faster</p>
        <p className="text-heading-5">heading-5: Build faster</p>
        <p className="text-heading-6">heading-6: Build faster</p>
        <p className="mt-2 max-w-prose text-body-lg">
          body-lg: Larger text for introductions. It gives a page or a section a calm start before the details follow.
        </p>
        <p className="max-w-prose text-body">
          body: The default for running text. The line height leaves enough room to read longer paragraphs comfortably.
        </p>
        <p className="max-w-prose text-body-sm text-content-muted">
          body-sm: Smaller text for hints, descriptions and secondary information next to the main content.
        </p>
      </section>

      <Ramp name="primary" steps={shades} />
      <Ramp name="accent" steps={shades} />
      <Ramp name="success" steps={shades} />
      <Ramp name="warning" steps={shades} />
      <Ramp name="danger" steps={shades} />
      <Ramp name="surface" steps={[0, ...shades]} />

      <section>
        <h2 className="mb-3 text-heading-5">colors</h2>
        <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-content bg-primary p-4 text-primary-contrast">primary</div>
          <div className="rounded-content bg-accent p-4 text-accent-contrast">accent</div>
          <div className="rounded-content bg-success p-4 text-success-contrast">success</div>
          <div className="rounded-content bg-warning p-4 text-warning-contrast">warning</div>
          <div className="rounded-content bg-danger p-4 text-danger-contrast">danger</div>
          <div className="rounded-content bg-highlight p-4 text-highlight-contrast">highlight</div>
          <div className="rounded-content bg-content-hover p-4">content-hover</div>
          <div className="rounded-content border border-content-border p-4">
            content-text <span className="text-content-muted">content-muted</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-heading-5">control sizes</h2>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-control bg-primary px-control-x-sm py-control-y-sm text-control-sm text-primary-contrast">
            small
          </span>
          <span className="rounded-control bg-primary px-control-x py-control-y text-control text-primary-contrast">
            normal
          </span>
          <span className="rounded-control bg-primary px-control-x-lg py-control-y-lg text-control-lg text-primary-contrast">
            large
          </span>
        </div>
      </section>
    </main>
  );
}
