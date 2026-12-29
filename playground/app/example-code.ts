/** Cuts the example with this title out of the page source, together with the helpers it names. */
export function exampleCode(source: string, title: string) {
  const example = source.split(`title="${title}">\n`)[1]?.split(/\n *<\/Example>/)[0];
  if (!example) throw new Error(`No code found for the example "${title}"`);

  // A label such as "Mixed severities" does not use the helper `severities`.
  const withoutStrings = example.replaceAll(/"[^"]*"/g, "");
  const helpers = source.split(/\n{2,}(?=\S)/).filter((block) => {
    const name = block.match(/^(?:export )?(?:const|function) (\w+)/)?.[1];
    return name && new RegExp(`\\b${name}\\b`).test(withoutStrings);
  });

  const indent = example.match(/^ */)![0];
  const code = example.replaceAll(new RegExp(`^${indent}`, "gm"), "");
  return [...helpers.map((helper) => helper.trim()), code].join("\n\n");
}
