import { type ReactNode, useId } from "react";
import type { TableColumn, TableProps } from "./table.types.ts";

// Positioned, so that visually hidden text in a cell scrolls along instead of making the page wider.
const base =
  "astra:relative astra:overflow-x-auto astra:rounded-content astra:border astra:border-content-border astra:bg-content astra:leading-control astra:text-content-text " +
  "astra:focus-visible:outline-(length:--astra-focus-ring-width) astra:focus-visible:outline-offset-(--astra-focus-ring-offset) astra:focus-visible:outline-focus-ring";

const sizes = {
  small: "astra:text-control-sm",
  normal: "astra:text-control",
  large: "astra:text-control-lg",
};

const paddings = {
  small: "astra:px-control-x-sm astra:py-control-y-sm",
  normal: "astra:px-control-x astra:py-control-y",
  large: "astra:px-control-x-lg astra:py-control-y-lg",
};

const line = "astra:border-b astra:border-content-border";

function cellContent<Row>(row: Row, cell: TableColumn<Row>["cell"]) {
  return typeof cell === "function" ? cell(row) : (row[cell] as ReactNode);
}

export function Table<Row>({
  caption,
  columns,
  rows,
  rowKey,
  emptyMessage = "No entries",
  size,
  className,
  style,
  ...props
}: TableProps<Row>) {
  const captionId = useId();
  const padding = paddings[size ?? "normal"];

  function cellClasses(own: string, column: TableColumn<Row>) {
    return [padding, own, column.className].filter(Boolean).join(" ");
  }

  return (
    // Can be focused, so that a table wider than the screen can be scrolled with the arrow keys.
    <div
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
      className={[base, sizes[size ?? "normal"], className].filter(Boolean).join(" ")}
      style={style}
    >
      <table {...props} className="astra:w-full">
        <caption id={captionId} className={`${padding} ${line} astra:text-start astra:font-control`}>
          {caption}
        </caption>
        <thead>
          <tr className={line}>
            {columns.map((column, index) => (
              <th
                key={index}
                scope="col"
                className={cellClasses("astra:text-start astra:font-control astra:text-content-muted", column)}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="astra:border-content-border astra:not-last:border-b">
              {columns.map((column, index) =>
                column.rowHeader ? (
                  <th key={index} scope="row" className={cellClasses("astra:text-start astra:font-control", column)}>
                    {cellContent(row, column.cell)}
                  </th>
                ) : (
                  <td key={index} className={cellClasses("", column)}>
                    {cellContent(row, column.cell)}
                  </td>
                ),
              )}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className={`${padding} astra:text-center astra:text-content-muted`}>
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
