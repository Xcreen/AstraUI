import { Tab, TabList, TabPanel, Tabs } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";
import { ControlledDemo } from "./controlled-demo";

export const metadata: Metadata = { title: "Tabs · AstraUI playground" };

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October"];

export default function TabsPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-3 wrap-anywhere sm:text-heading-1">Tabs</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="tabs" title="Basic">
        <Tabs defaultValue="profile" className="w-full">
          <TabList aria-label="Settings">
            <Tab value="profile">Profile</Tab>
            <Tab value="billing">Billing</Tab>
            <Tab value="devices">Devices</Tab>
          </TabList>
          <TabPanel value="profile">Name, picture and language.</TabPanel>
          <TabPanel value="billing">Invoices and payment method.</TabPanel>
          <TabPanel value="devices">Phones and computers with access.</TabPanel>
        </Tabs>
      </Example>

      <Example page="tabs" title="Filled">
        <Tabs variant="filled" defaultValue="day" className="w-full">
          <TabList aria-label="Period">
            <Tab value="day">Day</Tab>
            <Tab value="week">Week</Tab>
            <Tab value="quarter">Quarter</Tab>
            <Tab value="year" disabled>
              Year
            </Tab>
          </TabList>
          <TabPanel value="day">12 orders today.</TabPanel>
          <TabPanel value="week">80 orders this week.</TabPanel>
          <TabPanel value="quarter">950 orders this quarter.</TabPanel>
          <TabPanel value="year">No orders yet.</TabPanel>
        </Tabs>
      </Example>

      <Example page="tabs" title="Disabled tab">
        <Tabs defaultValue="overview" className="w-full">
          <TabList aria-label="Project">
            <Tab value="overview">Overview</Tab>
            <Tab value="reports" disabled>
              Reports
            </Tab>
            <Tab value="members">Members</Tab>
          </TabList>
          <TabPanel value="overview">Status and next steps.</TabPanel>
          <TabPanel value="reports">No reports yet.</TabPanel>
          <TabPanel value="members">Five people.</TabPanel>
        </Tabs>
      </Example>

      <Example page="tabs" title="Many tabs">
        <Tabs defaultValue="January" className="w-full">
          <TabList aria-label="Month">
            {months.map((month) => (
              <Tab key={month} value={month}>
                {month}
              </Tab>
            ))}
          </TabList>
          {months.map((month) => (
            <TabPanel key={month} value={month}>
              Sales in {month}
            </TabPanel>
          ))}
        </Tabs>
      </Example>

      <Example page="tabs" title="Controlled">
        <ControlledDemo />
      </Example>
    </main>
  );
}
