"use client";

import { Button, Card, Checkbox, Divider, InputGroup, Label, ProgressBar, Spinner } from "astraui";
import { useState } from "react";

export function TasksCard() {
  const [tasks, setTasks] = useState(["Answer reviews", "Order packaging", "Plan the sale"]);
  const [done, setDone] = useState(["Answer reviews"]);

  return (
    <Card title="Tasks" headingLevel={3}>
      <div className="flex flex-col items-start gap-3">
        {tasks.map((task) => (
          <Checkbox
            key={task}
            checked={done.includes(task)}
            onCheckedChange={(checked) => setDone(checked ? [...done, task] : done.filter((other) => other !== task))}
          >
            {task}
          </Checkbox>
        ))}
        <form
          className="w-full"
          onSubmit={(event) => {
            event.preventDefault();
            const task = String(new FormData(event.currentTarget).get("task")).trim();
            if (task && !tasks.includes(task)) setTasks([...tasks, task]);
            event.currentTarget.reset();
          }}
        >
          <InputGroup
            fluid
            name="task"
            aria-label="New task"
            placeholder="New task"
            autoComplete="off"
            after={<Button type="submit">Add</Button>}
          />
        </form>
        <p role="status" className="text-body-sm text-content-muted">
          {done.length} of {tasks.length} done
        </p>
      </div>
    </Card>
  );
}

export function SystemCard() {
  return (
    <Card title="System" headingLevel={3}>
      <div className="flex flex-col gap-2">
        <Label htmlFor="storage">Storage, 72% used</Label>
        <ProgressBar id="storage" value={72} severity="warn" />
        <Label htmlFor="backup" className="mt-2">
          Backup is running
        </Label>
        <ProgressBar id="backup" size="small" />
        <Divider className="my-2">Import</Divider>
        <p className="flex items-center gap-2 text-body-sm">
          <Spinner size="small" aria-hidden /> Loading products from the warehouse
        </p>
      </div>
    </Card>
  );
}
