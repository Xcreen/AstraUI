import { Avatar, Badge, ToggleButton } from "astraui";
import { Icon } from "../demo-icon";
import { customers, initials, type Order } from "./data";

export function Customers({ orders }: { orders: Order[] }) {
  return (
    <ul className="divide-y divide-content-border">
      {customers.map((customer, index) => {
        const count = orders.filter((order) => order.customer === customer).length;
        return (
          <li key={customer} className="flex items-center gap-4 py-3">
            <Badge severity={index % 2 ? "secondary" : "success"} size="small" aria-label={index % 2 ? "Offline" : "Online"}>
              <Avatar rounded alt="">
                {initials(customer)}
              </Avatar>
            </Badge>
            <span className="min-w-0 flex-1">{customer}</span>
            <Badge value={count} severity="secondary" aria-label={`Orders: ${count}`} />
            <ToggleButton iconOnly rounded variant="text" defaultPressed={index === 0} aria-label={`Favorite: ${customer}`}>
              <Icon name="heart" />
            </ToggleButton>
          </li>
        );
      })}
    </ul>
  );
}
