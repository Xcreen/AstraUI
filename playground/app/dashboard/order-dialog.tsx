"use client";

import {
  Button,
  Checkbox,
  CheckboxGroup,
  ComboBox,
  Dialog,
  Field,
  Fieldset,
  InputGroup,
  Radio,
  RadioGroup,
  Select,
  TextArea,
  toast,
} from "astraui";
import { useState } from "react";
import { customers, type Order } from "./data";

type OrderDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (order: Omit<Order, "id">) => void;
};

const limit = 5000;
const customerOptions = customers.map((name) => ({ value: name, label: name }));
const paymentOptions = [
  { value: "Paid", label: "Already paid" },
  { value: "Open", label: "Invoice" },
];

export function OrderDialog({ open, onOpenChange, onCreate }: OrderDialogProps) {
  const [total, setTotal] = useState("");
  const isTooHigh = Number(total) > limit;

  function close() {
    setTotal("");
    onOpenChange(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={close}
      title="New order"
      actions={
        <>
          <Button severity="secondary" variant="text" onClick={close}>
            Cancel
          </Button>
          <Button type="submit" form="new-order">
            Create
          </Button>
        </>
      }
    >
      <form
        id="new-order"
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (isTooHigh) return;
          const data = new FormData(event.currentTarget);
          const customer = String(data.get("customer"));
          onCreate({ customer, status: data.get("payment") as Order["status"], total: Number(total) });
          toast({ title: "Order created", description: `For ${customer}`, severity: "success" });
          close();
        }}
      >
        <Field
          fluid
          required
          as={ComboBox}
          name="customer"
          label="Customer"
          options={customerOptions}
          description="Type to search."
        />
        <Field
          fluid
          required
          as={InputGroup}
          label="Total in euros"
          type="number"
          min={1}
          step={0.01}
          after="€"
          value={total}
          onChange={(event) => setTotal(event.currentTarget.value)}
          error={isTooHigh && `Orders can have a total of up to €${limit.toLocaleString("en")}.`}
        />
        <Field fluid required as={Select} name="payment" label="Payment" options={paymentOptions} placeholder="Choose" />
        <Fieldset legend="Delivery">
          <Field fluid name="city" label="City" />
          <RadioGroup name="speed" legend="Speed" defaultValue="standard">
            <Radio value="standard">Standard</Radio>
            <Radio value="express">Express</Radio>
          </RadioGroup>
        </Fieldset>
        <CheckboxGroup name="extras" legend="Extras">
          <Checkbox value="gift">Gift wrapping</Checkbox>
          <Checkbox value="insurance">Insurance</Checkbox>
        </CheckboxGroup>
        <Field fluid as={TextArea} name="note" label="Note" rows={2} />
      </form>
    </Dialog>
  );
}
