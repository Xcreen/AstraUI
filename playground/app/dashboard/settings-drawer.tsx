import { Button, Drawer, ListBox, Radio, RadioGroup, Switch } from "astraui";
import type { OrderColumn } from "./data";

export type Settings = { size: "small" | "normal" | "large"; columns: OrderColumn[]; hints: boolean };

type SettingsDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
};

const columns = [
  { value: "customer", label: "Customer" },
  { value: "status", label: "Status" },
  { value: "total", label: "Total" },
];

export function SettingsDrawer({ open, onOpenChange, settings, onSettingsChange }: SettingsDrawerProps) {
  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      position="right"
      title="Settings"
      actions={<Button onClick={() => onOpenChange(false)}>Done</Button>}
    >
      <div className="flex flex-col gap-6">
        <RadioGroup
          legend="Row height"
          value={settings.size}
          onValueChange={(size) => onSettingsChange({ ...settings, size: size as Settings["size"] })}
        >
          <Radio value="small">Small</Radio>
          <Radio value="normal">Normal</Radio>
          <Radio value="large">Large</Radio>
        </RadioGroup>
        <div className="flex flex-col gap-2">
          <p id="columns" className="text-control font-control">
            Columns of the orders
          </p>
          <ListBox
            multiple
            aria-labelledby="columns"
            options={columns}
            value={settings.columns}
            onValueChange={(value) => onSettingsChange({ ...settings, columns: value as OrderColumn[] })}
          />
        </div>
        <Switch checked={settings.hints} onCheckedChange={(hints) => onSettingsChange({ ...settings, hints })}>
          Show hints
        </Switch>
      </div>
    </Drawer>
  );
}
