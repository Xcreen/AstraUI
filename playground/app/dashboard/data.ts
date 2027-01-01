export type Order = { id: number; customer: string; status: "Open" | "Paid" | "Shipped" | "Returned"; total: number };

export type OrderColumn = "customer" | "status" | "total";

export const customers = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Katherine Johnson", "Linus Torvalds"];

export const statuses = { Open: "warn", Paid: "info", Shipped: "success", Returned: "danger" } as const;

export const firstOrders: Order[] = [
  { id: 1012, customer: "Ada Lovelace", status: "Open", total: 120 },
  { id: 1011, customer: "Alan Turing", status: "Paid", total: 1240 },
  { id: 1010, customer: "Grace Hopper", status: "Open", total: 89.5 },
  { id: 1009, customer: "Linus Torvalds", status: "Shipped", total: 42 },
  { id: 1008, customer: "Katherine Johnson", status: "Shipped", total: 310 },
  { id: 1007, customer: "Ada Lovelace", status: "Returned", total: 64.9 },
  { id: 1006, customer: "Grace Hopper", status: "Paid", total: 515 },
  { id: 1005, customer: "Alan Turing", status: "Open", total: 23.8 },
  { id: 1004, customer: "Linus Torvalds", status: "Shipped", total: 199 },
  { id: 1003, customer: "Katherine Johnson", status: "Paid", total: 78 },
  { id: 1002, customer: "Ada Lovelace", status: "Shipped", total: 450 },
  { id: 1001, customer: "Grace Hopper", status: "Shipped", total: 12.5 },
];

export const figures = {
  week: { revenue: 4280, revenueChange: 6, visitors: 1930, visitorsChange: -3, goal: 24 },
  month: { revenue: 18640, revenueChange: 12, visitors: 8410, visitorsChange: 5, goal: 78 },
  year: { revenue: 201300, revenueChange: 21, visitors: 96200, visitorsChange: 17, goal: 92 },
};

export const euro = new Intl.NumberFormat("en", { style: "currency", currency: "EUR" });

export function initials(name: string) {
  return name.replaceAll(/(\w)\w* ?/g, "$1");
}
