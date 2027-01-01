"use client";

import {
  Avatar,
  Button,
  ButtonGroup,
  Checkbox,
  Chip,
  InputGroup,
  Menu,
  MenuItem,
  Pagination,
  Select,
  Table,
  type TableColumn,
  toast,
} from "astraui";
import { type Dispatch, type SetStateAction, useRef, useState } from "react";
import { Icon } from "../demo-icon";
import { euro, initials, type Order, type OrderColumn, statuses } from "./data";

type OrdersProps = {
  orders: Order[];
  onOrdersChange: Dispatch<SetStateAction<Order[]>>;
  size: "small" | "normal" | "large";
  columns: OrderColumn[];
};

const pageSize = 5;
const statusOptions = Object.keys(statuses).map((status) => ({ value: status, label: status }));

export function Orders({ orders, onOrdersChange, size, columns }: OrdersProps) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const status = useRef<HTMLParagraphElement>(null);

  const found = orders.filter(
    (order) =>
      `${order.id} ${order.customer}`.toLowerCase().includes(search.trim().toLowerCase()) &&
      (filter.length === 0 || filter.includes(order.status)),
  );
  const pageCount = Math.max(1, Math.ceil(found.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  // Only what the filter shows, so that no hidden order is changed.
  const chosen = found.filter((order) => selected.includes(order.id)).map((order) => order.id);

  function ship(ids: number[]) {
    onOrdersChange((all) => all.map((order) => (ids.includes(order.id) ? { ...order, status: "Shipped" } : order)));
    setSelected([]);
    toast({ title: "Marked as shipped", description: `Orders: ${ids.join(", ")}`, severity: "success" });
  }

  function remove(ids: number[]) {
    const removed = orders.filter((order) => ids.includes(order.id));
    onOrdersChange((all) => all.filter((order) => !ids.includes(order.id)));
    setSelected([]);
    // The focused button is about to disappear.
    status.current?.focus();
    const close = toast({
      title: "Deleted",
      duration: Infinity,
      description: (
        <>
          <p>Orders: {ids.join(", ")}</p>
          <Button
            size="small"
            variant="outlined"
            className="mt-2"
            onClick={() => {
              onOrdersChange((all) => [...all, ...removed].sort((a, b) => b.id - a.id));
              close();
            }}
          >
            Undo
          </Button>
        </>
      ),
    });
  }

  const optionalColumns: Record<OrderColumn, TableColumn<Order>> = {
    customer: {
      header: "Customer",
      cell: (order) => (
        <span className="flex items-center gap-2 whitespace-nowrap">
          <Avatar rounded size="small" alt="">
            {initials(order.customer)}
          </Avatar>
          {order.customer}
        </span>
      ),
    },
    status: {
      header: "Status",
      cell: (order) => (
        <Chip size="small" severity={statuses[order.status]}>
          {order.status}
        </Chip>
      ),
    },
    total: { header: "Total", cell: (order) => euro.format(order.total), className: "text-end tabular-nums" },
  };

  const tableColumns: TableColumn<Order>[] = [
    {
      header: (
        <Checkbox
          className="align-middle"
          aria-label="Select all orders"
          checked={found.length > 0 && chosen.length === found.length}
          indeterminate={chosen.length > 0 && chosen.length < found.length}
          onCheckedChange={(checked) => setSelected(checked ? found.map((order) => order.id) : [])}
        />
      ),
      cell: (order) => (
        <Checkbox
          className="align-middle"
          aria-label={`Select order ${order.id}`}
          checked={selected.includes(order.id)}
          onCheckedChange={(checked) =>
            setSelected(checked ? [...selected, order.id] : selected.filter((id) => id !== order.id))
          }
        />
      ),
      className: "w-0",
    },
    { header: "Order", cell: "id", rowHeader: true },
    ...(["customer", "status", "total"] as const).filter((name) => columns.includes(name)).map((name) => optionalColumns[name]),
    {
      header: <span className="sr-only">Actions</span>,
      cell: (order) => (
        <>
          <Button
            iconOnly
            size="small"
            variant="text"
            severity="secondary"
            popoverTarget={`order-${order.id}`}
            aria-haspopup="menu"
            aria-label={`Actions for order ${order.id}`}
          >
            <Icon name="more" />
          </Button>
          <Menu id={`order-${order.id}`} aria-label={`Actions for order ${order.id}`} className="text-start">
            <MenuItem disabled={order.status === "Shipped"} onClick={() => ship([order.id])}>
              <Icon name="check" />
              Mark as shipped
            </MenuItem>
            <hr />
            <MenuItem severity="danger" onClick={() => remove([order.id])}>
              <Icon name="close" />
              Delete
            </MenuItem>
          </Menu>
        </>
      ),
      className: "w-0 text-end",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <InputGroup
          type="search"
          before={<Icon name="search" />}
          aria-label="Search orders"
          placeholder="Number or customer"
          value={search}
          onChange={(event) => {
            setSearch(event.currentTarget.value);
            setPage(1);
          }}
        />
        <Select
          multiple
          aria-label="Status"
          placeholder="All statuses"
          options={statusOptions}
          value={filter}
          onValueChange={(names) => {
            setFilter(names);
            setPage(1);
          }}
        />
        {filter.map((name) => (
          <Chip
            key={name}
            rounded
            severity="secondary"
            onRemove={() => {
              setFilter(filter.filter((other) => other !== name));
              // The focused button is about to disappear.
              status.current?.focus();
            }}
          >
            {name}
          </Chip>
        ))}
      </div>

      <Table
        caption="Orders"
        size={size === "normal" ? undefined : size}
        columns={tableColumns}
        rows={found.slice((currentPage - 1) * pageSize, currentPage * pageSize)}
        rowKey={(order) => order.id}
        emptyMessage="No order fits."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p ref={status} tabIndex={-1} role="status" className="text-body-sm text-content-muted">
          {chosen.length ? `${chosen.length} of ${found.length} orders selected` : `${found.length} orders`}
        </p>
        {chosen.length > 0 && (
          <ButtonGroup size="small" severity="secondary" aria-label="Selected orders">
            <Button
              onClick={() => {
                ship(chosen);
                // The focused button is about to disappear.
                status.current?.focus();
              }}
            >
              Mark as shipped
            </Button>
            <Button severity="danger" onClick={() => remove(chosen)}>
              Delete
            </Button>
          </ButtonGroup>
        )}
        <Pagination page={currentPage} pageCount={pageCount} onPageChange={setPage} size="small" aria-label="Pages of the orders" />
      </div>
    </div>
  );
}
