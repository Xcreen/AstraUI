"use client";

import {
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  ComboBox,
  Field,
  InputGroup,
  Radio,
  RadioGroup,
  Select,
  Switch,
  TextArea,
  toast,
  Toaster,
} from "astraui";

const countries = ["Austria", "Germany", "Greece", "Switzerland"].map((label) => ({ value: label.toLowerCase(), label }));
const cities = ["Athens", "Berlin", "Bern", "Vienna"].map((label) => ({ value: label.toLowerCase(), label }));

export function FormDemo() {
  return (
    <>
      <Card
        title="New event"
        className="w-full max-w-lg"
        actions={
          <>
            <Button type="submit" form="event">
              Create
            </Button>
            <Button type="reset" form="event" variant="text" severity="secondary">
              Reset
            </Button>
          </>
        }
      >
        <form
          id="event"
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            toast({ title: "Event created", description: [...data.values()].filter(Boolean).join(", "), severity: "success" });
          }}
        >
          <Field fluid required name="name" label="Name" />
          <Field fluid required as={Select} name="country" label="Country" options={countries} placeholder="Choose a country" />
          <Field fluid required as={ComboBox} name="city" label="City" options={cities} description="Type to search." />
          <Field fluid as={InputGroup} name="price" label="Price in euros" type="number" min={0} after="€" />
          <Field fluid as={TextArea} name="details" label="Details" rows={3} />
          <RadioGroup required name="access" legend="Access">
            <Radio value="public">Public</Radio>
            <Radio value="invited">Only with an invitation</Radio>
          </RadioGroup>
          <CheckboxGroup required name="topics" legend="Topics">
            <Checkbox value="music">Music</Checkbox>
            <Checkbox value="sports">Sports</Checkbox>
          </CheckboxGroup>
          <Switch name="reminder" value="reminder" defaultChecked>
            Send a reminder
          </Switch>
        </form>
      </Card>
      <Toaster />
    </>
  );
}
