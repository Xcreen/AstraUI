import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { expectOwnClasses } from "../../utils/own-classes.test.helper.ts";
import { Table, type TableColumn } from "./index.ts";

type Person = { id: number; name: string; role?: string; joined: Date };

const people: Person[] = [
  { id: 1, name: "Ada", role: "Admin", joined: new Date(Date.UTC(2024, 0, 1)) },
  { id: 2, name: "Grace", joined: new Date(Date.UTC(2025, 0, 1)) },
];

const columns: TableColumn<Person>[] = [
  { header: "Name", cell: "name", rowHeader: true },
  { header: "Role", cell: "role" },
  { header: "Joined", cell: (person) => person.joined.getUTCFullYear(), className: "text-end" },
];

const id = (person: Person) => person.id;

test("is named by its caption and has headers for columns and rows", () => {
  render(<Table caption="Team" columns={columns} rows={people} rowKey={id} />);

  const table = screen.getByRole("table", { name: "Team" });
  expect(within(table).getAllByRole("columnheader").map((header) => header.textContent)).toEqual(["Name", "Role", "Joined"]);
  expect(within(table).getAllByRole("rowheader").map((header) => header.textContent)).toEqual(["Ada", "Grace"]);
  expect(within(table).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["Admin", "2024", "", "2025"]);
});

test("says that there are no rows, over the full width", () => {
  const { rerender } = render(<Table caption="Team" columns={columns} rows={[]} rowKey={id} />);
  expect(screen.getByRole<HTMLTableCellElement>("cell", { name: "No entries" }).colSpan).toBe(3);
  expect(screen.getAllByRole("columnheader")).toHaveLength(3);

  rerender(<Table caption="Team" columns={columns} rows={[]} rowKey={id} emptyMessage="Nobody yet" />);
  expect(screen.getByRole("cell").textContent).toBe("Nobody yet");

  rerender(<Table caption="Team" columns={columns} rows={people} rowKey={id} emptyMessage="Nobody yet" />);
  expect(screen.queryByText("Nobody yet")).toBeNull();
});

test("can be focused to scroll it with the keyboard", () => {
  render(<Table caption="Team" columns={columns} rows={people} rowKey={id} />);
  const region = screen.getByRole("region", { name: "Team" });
  region.focus();
  expect(document.activeElement).toBe(region);
});

test("only takes fields that can be shown", () => {
  // @ts-expect-error a date needs a function that formats it
  void (<Table caption="Team" columns={[{ header: "Joined", cell: "joined" }]} rows={people} rowKey={id} />);
});

test("passes native props and the ref to the table", () => {
  const ref = { current: null as HTMLTableElement | null };
  render(<Table ref={ref} id="team" caption="Team" columns={columns} rows={people} rowKey={id} />);
  expect(ref.current).toBe(screen.getByRole("table"));
  expect(ref.current!.id).toBe("team");
});

test("adds className to its own classes, which are all in the layer that className wins against", async () => {
  const { container, rerender } = render(
    <Table className="bg-amber-200" caption="Team" columns={columns} rows={people} rowKey={id} />,
  );
  const { classList } = container.firstElementChild!;
  expect(classList.contains("bg-amber-200")).toBe(true);
  expect(classList.contains("astra:bg-content")).toBe(true);
  for (const cell of [screen.getByRole("columnheader", { name: "Joined" }), screen.getByRole("cell", { name: "2024" })])
    expect([...cell.classList]).toEqual(expect.arrayContaining(["text-end", "astra:px-control-x"]));

  const plain: TableColumn<Person>[] = [
    { header: "Name", cell: "name", rowHeader: true },
    { header: "Role", cell: "role" },
  ];
  rerender(
    <>
      <Table caption="Team" columns={plain} rows={people} rowKey={id} />
      <Table size="small" caption="Team" columns={plain} rows={[]} rowKey={id} />
      <Table size="large" caption="Team" columns={plain} rows={people} rowKey={id} />
    </>,
  );
  await expectOwnClasses([...container.querySelectorAll("*")]);
});
