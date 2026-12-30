import { Avatar } from "astraui";
import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../demo-icon";
import { Example } from "../example";
import { ThemeToggle } from "../theme-toggle";

export const metadata: Metadata = { title: "Avatar · AstraUI playground" };

const picture = "/avatar.svg";

export default function AvatarPage() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <Link href="/" className="text-body-sm text-content-muted hover:underline">
            AstraUI playground
          </Link>
          <h1 className="text-heading-1">Avatar</h1>
        </div>
        <ThemeToggle />
      </header>

      <Example page="avatar" title="Picture">
        <Avatar src={picture} alt="Ada Lovelace" />
        <Avatar rounded src={picture} alt="Ada Lovelace, round" />
      </Example>

      <Example page="avatar" title="Initials or icon">
        <Avatar alt="Grace Hopper">GH</Avatar>
        <Avatar alt="Favorites">
          <Icon name="heart" />
        </Avatar>
        <Avatar alt="Unknown person" />
      </Example>

      <Example page="avatar" title="Picture that fails to load">
        <Avatar src="/missing.jpg" alt="Alan Turing">
          AT
        </Avatar>
      </Example>

      <Example page="avatar" title="Sizes">
        <Avatar rounded size="small" alt="Small">
          S
        </Avatar>
        <Avatar rounded alt="Normal">
          N
        </Avatar>
        <Avatar rounded size="large" alt="Large">
          L
        </Avatar>
      </Example>

      <Example page="avatar" title="Name next to it">
        <Avatar rounded src={picture} alt="" />
        <span>Ada Lovelace</span>
      </Example>

      <Example page="avatar" title="Your own classes">
        <Avatar className="bg-amber-200 text-amber-950" alt="Amber">
          AM
        </Avatar>
        <Avatar className="size-20 text-2xl" alt="Bigger">
          BI
        </Avatar>
      </Example>
    </main>
  );
}
