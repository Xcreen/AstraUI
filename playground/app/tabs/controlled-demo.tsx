"use client";

import { Tab, TabList, TabPanel, Tabs } from "astraui";
import { useState } from "react";

export function ControlledDemo() {
  const [plan, setPlan] = useState("monthly");

  return (
    <Tabs value={plan} onValueChange={setPlan} className="w-full">
      <TabList aria-label="Plan">
        <Tab value="monthly">Monthly</Tab>
        <Tab value="yearly">Yearly</Tab>
      </TabList>
      <TabPanel value="monthly">10 € per month</TabPanel>
      <TabPanel value="yearly">100 € per year</TabPanel>
      <span>Selected: {plan}</span>
    </Tabs>
  );
}
