import { expect, test } from "vitest";
import { exampleCode } from "./example-code";

const source = `import { Button } from "astraui";

const answers = ["Yes", "No"];

export function Demo() {
  const label = "Save";

  return <Button>{label}</Button>;
}

export default function Page() {
  return (
    <main>
      <Example page="button" title="Plain">
        <Button aria-label="All answers">Save</Button>
      </Example>

      <Example page="button" title="Helpers">
        <Demo />
        {answers.map((answer) => (
          <Button key={answer}>{answer}</Button>
        ))}
      </Example>
    </main>
  );
}
`;

test("shows only the example, without its indentation", () => {
  expect(exampleCode(source, "Plain")).toBe(`<Button aria-label="All answers">Save</Button>`);
});

test("adds the helpers an example uses", () => {
  expect(exampleCode(source, "Helpers")).toBe(`const answers = ["Yes", "No"];

export function Demo() {
  const label = "Save";

  return <Button>{label}</Button>;
}

<Demo />
{answers.map((answer) => (
  <Button key={answer}>{answer}</Button>
))}`);
});

test("fails for an example it cannot find", () => {
  expect(() => exampleCode(source, "Missing")).toThrow("Missing");
});
