import type { Severity } from "../types/index.ts";

const circle = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z";
const info = `${circle}M12 11v5M12 8h.01`;

const icons = {
  primary: info,
  secondary: info,
  success: `${circle}m-4 9 3 3 5-6`,
  info,
  warn: "M12 4 2.5 20h19zM12 10v4M12 17h.01",
  danger: `${circle}M12 8v5M12 16h.01`,
  contrast: info,
};

/** Icon of a message, so that its meaning does not depend on the color alone. */
export function SeverityIcon({ severity }: { severity?: Severity }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d={icons[severity ?? "primary"]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
