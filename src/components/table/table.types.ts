import type { ComponentProps, Key, ReactNode } from "react";
import type { Size } from "../../types/index.ts";

/** Fields of a row that React can show as they are, so not dates or objects. */
type ShownField<Row> = { [Field in keyof Row]-?: Row[Field] extends ReactNode ? Field : never }[keyof Row];

export type TableColumn<Row> = {
  /** Column header. */
  header: ReactNode;
  /** Name of the field to show, or a function that returns the content of the cell. */
  cell: ShownField<Row> | ((row: Row) => ReactNode);
  /** The cells of this column name their row, for example the name of a person. Screen readers announce them with every cell. */
  rowHeader?: boolean;
  /** For the header and all cells of the column, for example `"text-end"` for numbers. */
  className?: string;
};

/** `className` and `style` go to the outer element, all other native props and the `ref` to the `<table>`. */
export type TableProps<Row> = Omit<ComponentProps<"table">, "children"> & {
  /** Title above the table. It is also the name that screen readers announce. */
  caption: ReactNode;
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  /** Returns what identifies a row, for example its id. */
  rowKey: (row: Row) => Key;
  /** Shown instead of the rows when there are none. Defaults to `"No entries"`. */
  emptyMessage?: ReactNode;
  /** Text size and padding of the cells. */
  size?: Size;
};
