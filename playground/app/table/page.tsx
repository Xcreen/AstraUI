import { Table, type TableColumn } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Table · AstraUI playground" };

type Order = { id: number; customer: string; status: string; total: number };

const orders: Order[] = [
  { id: 1001, customer: "Ada Lovelace", status: "Paid", total: 120 },
  { id: 1002, customer: "Grace Hopper", status: "Open", total: 89.5 },
  { id: 1003, customer: "Alan Turing", status: "Shipped", total: 1240 },
];

const euro = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

const columns: TableColumn<Order>[] = [
  { header: "Order", cell: "id", rowHeader: true },
  { header: "Customer", cell: "customer" },
  { header: "Status", cell: "status" },
  { header: "Total", cell: (order) => euro.format(order.total), className: "text-end tabular-nums" },
];

export default function TablePage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Table</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="table" title="Basic">
        <Table className="w-full" caption="Orders" columns={columns} rows={orders} rowKey={(order) => order.id} />
      </Example>

      <Example page="table" title="Columns">
        <Table
          className="w-full"
          caption="Orders with links"
          columns={[
            { header: "Customer", cell: "customer", rowHeader: true },
            {
              header: "Details",
              cell: (order) => (
                <Link href={`?order=${order.id}`} className="text-primary-text hover:underline">
                  Order {order.id}
                </Link>
              ),
              className: "text-end",
            },
          ]}
          rows={orders}
          rowKey={(order) => order.id}
        />
      </Example>

      <Example page="table" title="No rows">
        <Table
          className="w-full"
          caption="Returns"
          columns={columns}
          rows={[]}
          rowKey={(order) => order.id}
          emptyMessage="Nobody has returned anything."
        />
      </Example>

      <Example page="table" title="Sizes">
        <Table size="small" caption="Small" columns={columns} rows={orders} rowKey={(order) => order.id} />
        <Table size="large" caption="Large" columns={columns} rows={orders} rowKey={(order) => order.id} />
      </Example>

      <Example page="table" title="Wider than its container">
        <Table className="max-w-64" caption="Scrolls sideways" columns={columns} rows={orders} rowKey={(order) => order.id} />
      </Example>

      <Example page="table" title="Your own classes">
        <Table
          className="border-amber-300 [&_caption]:sr-only [&_thead]:bg-amber-200 [&_thead_th]:text-amber-950"
          caption="Amber, with a hidden caption"
          columns={columns}
          rows={orders}
          rowKey={(order) => order.id}
        />
      </Example>
    </main>
  );
}
