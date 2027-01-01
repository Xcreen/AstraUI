"use client";

import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Disclosure,
  Divider,
  Menu,
  MenuItem,
  Popover,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  toast,
  Toaster,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Tooltip,
} from "astraui";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "../demo-icon";
import { Customers } from "./customers";
import { figures, firstOrders } from "./data";
import { Figures } from "./figures";
import { OrderDialog } from "./order-dialog";
import { Orders } from "./orders";
import { type Settings, SettingsDrawer } from "./settings-drawer";
import { SystemCard, TasksCard } from "./side-cards";

export function Dashboard() {
  const [orders, setOrders] = useState(firstOrders);
  const [period, setPeriod] = useState<keyof typeof figures>("month");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(2);
  const [isOrdering, setIsOrdering] = useState(false);
  const [isSettingUp, setIsSettingUp] = useState(false);
  const [settings, setSettings] = useState<Settings>({
    size: "normal",
    columns: ["customer", "status", "total"],
    hints: true,
  });
  const open = orders.filter((order) => order.status === "Open").length;

  function refresh() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Everything is up to date", severity: "success" });
    }, 1500);
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbItem as={Link} href="/">
          Home
        </BreadcrumbItem>
        <BreadcrumbItem>Dashboard</BreadcrumbItem>
      </Breadcrumb>

      <Toolbar aria-label="Dashboard">
        <ToggleButtonGroup
          value={period}
          onValueChange={(value) => setPeriod(value as keyof typeof figures)}
          allowEmpty={false}
          aria-label="Period"
        >
          <ToggleButton value="week">Week</ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
          <ToggleButton value="year">Year</ToggleButton>
        </ToggleButtonGroup>
        <Button onClick={() => setIsOrdering(true)}>
          <Icon name="plus" />
          New order
        </Button>
        <Button variant="outlined" loading={loading} onClick={refresh}>
          <Icon name="refresh" />
          Refresh
        </Button>

        <div className="ms-auto flex items-center gap-3">
          <Button
            iconOnly
            variant="text"
            severity="secondary"
            aria-label="Settings"
            aria-describedby="settings-tip"
            onClick={() => setIsSettingUp(true)}
          >
            <Icon name="settings" />
          </Button>
          <Tooltip id="settings-tip">Columns, row height and hints</Tooltip>

          <Badge value={unread} severity="danger" size="small" aria-hidden hidden={!unread}>
            <Button
              iconOnly
              variant="text"
              severity="secondary"
              popoverTarget="messages"
              aria-label={`Messages, ${unread} unread`}
            >
              <Icon name="bell" />
            </Button>
          </Badge>
          <Popover id="messages" aria-label="Messages" className="w-72 p-4 text-body-sm">
            <p>Order 1007 was returned.</p>
            <Divider className="my-3" />
            <p>Katherine Johnson wrote a review.</p>
            <Button size="small" variant="outlined" className="mt-4" disabled={!unread} onClick={() => setUnread(0)}>
              Mark as read
            </Button>
          </Popover>

          <Button variant="text" severity="secondary" popoverTarget="account" aria-haspopup="menu" className="p-1">
            <Avatar rounded size="small" src="/avatar.svg" alt="Your account" />
          </Button>
          <Menu id="account" aria-label="Your account">
            <MenuItem onClick={() => setIsSettingUp(true)}>
              <Icon name="settings" />
              Settings
            </MenuItem>
            <hr />
            <MenuItem severity="danger" onClick={() => toast({ title: "This is only a demo", severity: "info" })}>
              <Icon name="right" />
              Log out
            </MenuItem>
          </Menu>
        </div>
      </Toolbar>

      {settings.hints && (
        <Alert severity={open ? "warn" : "success"} role="status">
          {open ? `Open orders waiting for payment: ${open}` : "All orders are paid."}
        </Alert>
      )}

      <Figures period={period} loading={loading} open={open} total={orders.length} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tabs defaultValue="orders" className="min-w-0 lg:col-span-2">
          <TabList aria-label="Shop">
            <Tab value="orders">Orders</Tab>
            <Tab value="customers">Customers</Tab>
            <Tab value="help">Help</Tab>
          </TabList>
          <TabPanel value="orders">
            <Orders orders={orders} onOrdersChange={setOrders} size={settings.size} columns={settings.columns} />
          </TabPanel>
          <TabPanel value="customers">
            <Customers orders={orders} />
          </TabPanel>
          <TabPanel value="help">
            <Accordion>
              <Disclosure title="How do I add an order?" defaultOpen>
                Use “New order” above. It then shows up at the top of the table.
              </Disclosure>
              <Disclosure title="Can I undo a deletion?">Yes, with “Undo” in the message that follows.</Disclosure>
              <Disclosure title="Where do the numbers come from?">They are made up. Reload the page to start over.</Disclosure>
            </Accordion>
          </TabPanel>
        </Tabs>

        <div className="flex min-w-0 flex-col gap-6">
          <TasksCard />
          <SystemCard />
        </div>
      </div>

      <OrderDialog
        open={isOrdering}
        onOpenChange={setIsOrdering}
        onCreate={(order) => setOrders([{ ...order, id: Math.max(1000, ...orders.map(({ id }) => id)) + 1 }, ...orders])}
      />
      <SettingsDrawer open={isSettingUp} onOpenChange={setIsSettingUp} settings={settings} onSettingsChange={setSettings} />
      <Toaster />
    </div>
  );
}
