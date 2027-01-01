import type { ComponentProps, ReactNode } from "react";

type TabsState =
  | {
      /** `value` of the selected tab, if you keep the state yourself. Needs `onValueChange`. */
      value: string;
      defaultValue?: undefined;
    }
  | {
      value?: undefined;
      /** `value` of the tab selected at the start, if the component keeps the state itself. */
      defaultValue: string;
    };

export type TabsProps = Omit<ComponentProps<"div">, "defaultValue"> &
  TabsState & {
    /** Look of the tabs. Without a variant, a line marks the selected tab. */
    variant?: "filled";
    /** Called with the `value` of the newly selected tab. */
    onValueChange?: (value: string) => void;
    /** A `TabList` and one `TabPanel` per tab. */
    children?: ReactNode;
    /** Added to the component's own classes. Wins if both set the same property. */
    className?: string;
  };

/** Give it an `aria-label`, so that screen readers can name the tabs. */
export type TabListProps = ComponentProps<"div"> & {
  /** One `Tab` per panel. */
  children?: ReactNode;
  /** Added to the list's own classes. Wins if both set the same property. */
  className?: string;
};

/** The `id` connects tab and panel, so it is not available. */
export type TabProps = Omit<ComponentProps<"button">, "id" | "value"> & {
  /** Connects the tab with the `TabPanel` of the same `value`. */
  value: string;
  children?: ReactNode;
  /** Added to the tab's own classes. Wins if both set the same property. */
  className?: string;
};

/** The `id` connects tab and panel, so it is not available. */
export type TabPanelProps = Omit<ComponentProps<"div">, "id" | "hidden"> & {
  /** Connects the panel with the `Tab` of the same `value`. */
  value: string;
  children?: ReactNode;
  /** Added to the panel's own classes. Wins if both set the same property. */
  className?: string;
};
