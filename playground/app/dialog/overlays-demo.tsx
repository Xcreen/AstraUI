"use client";

import { Button, ComboBox, Dialog, Menu, MenuItem, Popover, Select, Tooltip } from "astraui";
import { useState } from "react";

const people = [
  { value: "ada", label: "Ada" },
  { value: "grace", label: "Grace" },
];

export function OverlaysDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button severity="secondary" popoverTarget="task-actions" aria-haspopup="menu">
        Task
      </Button>
      <Menu id="task-actions" aria-label="Task">
        <MenuItem onClick={() => setOpen(true)}>Edit…</MenuItem>
      </Menu>
      <Dialog open={open} onOpenChange={setOpen} title="Edit task">
        <div className="flex flex-wrap gap-3">
          <Select aria-label="Owner" options={people} defaultValue="ada" />
          <ComboBox aria-label="Reviewer" options={people} />
          <Button popoverTarget="task-details">Details</Button>
          <Popover id="task-details" aria-label="Details">
            Created yesterday
          </Popover>
          <Button popoverTarget="task-more" aria-haspopup="menu" aria-describedby="task-tip">
            More
          </Button>
          <Menu id="task-more" aria-label="More">
            <MenuItem>Duplicate</MenuItem>
          </Menu>
          <Tooltip id="task-tip">More actions</Tooltip>
        </div>
      </Dialog>
    </>
  );
}
