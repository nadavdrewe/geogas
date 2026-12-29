// Exercise deterministic replies against an isolated local preview.
// Never submits a customer enquiry or calls a production site.
import assert from "node:assert/strict";
const host = "http://127.0.0.1:" + Number(process.argv[2] || 4319);
async function ask(message, history = [], page = "") {
  const response = await fetch(host + "/api/chatbot", {
    method: "POST",
    headers: { origin: host, "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, page }),
  });
  assert.equal(response.status, 200);
  const events = (await response.text())
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  const end = events.at(-1);
  assert.equal(end.type, "final");
  return {
    text: events.map((e) => e.delta || "").join(""),
    links: end.sources,
    suggestions: end.suggestions,
  };
}
async function check() {
  for (const message of [
    "I can smell gas",
    "Gas meter leak after an emergency visit",
    "I drilled through the gas pipe",
    "My gas supply stopped unexpectedly",
    "Gas pipe has been damaged",
    "I left my gas hob on",
    "CO alarm is beeping",
    "Hissing at my meter",
  ]) {
    const result = await ask(message);
    assert.match(result.text, /0800 111 999/);
    assert.deepEqual(result.links, []);
    assert.deepEqual(result.suggestions, []);
  }
  assert.deepEqual((await ask("Who is my gas supplier?")).links, [
    "/gas-supplier-london",
  ]);
  assert.deepEqual((await ask("Where can I leave a review?")).links, [
    "/#home-reviews",
  ]);
  assert.deepEqual((await ask("Gas meter repair")).links, [
    "/gas-supplier-london",
  ]);
  assert.deepEqual((await ask("Gas turned off after emergency visit")).links, [
    "/gas-engineer-london#gas-turned-off",
  ]);
  const repair = "gas repairs London";
  const intro = await ask(repair);
  assert.deepEqual(intro.links, ["/gas-engineer-london"]);
  const costs = "/gas-engineer-london#home-pricing";
  const rates = await ask("How much are gas repairs in London?");
  assert.deepEqual(rates.links, [costs]);
  assert.match(rates.text, /VAT/);
  assert.match(rates.text, /£[0-9.]+ per 15 minutes/);
  assert.deepEqual(
    (
      await ask("How much?", [
        { role: "user", text: repair },
        { role: "assistant", text: intro.text },
      ])
    ).links,
    [costs],
  );
  assert.deepEqual(
    (await ask("How much for a gas engineer?", [], "gas-engineer-hackney"))
      .links,
    [costs],
  );
  assert.deepEqual(
    (
      await ask(
        "Gas pipework repairs in Sussex price?",
        [],
        "gas-engineer-london",
      )
    ).links,
    ["/pricing"],
  );
  assert.deepEqual((await ask("Gas repairs London, I smell gas")).links, []);
  assert.deepEqual(
    (await ask("How much for a landlord CP12?", [], "gas-engineer-london"))
      .links,
    ["/pricing"],
  );
  const question = "How much for a plumber?";
  const first = await ask(question);
  assert.match(first.text, /£[\d.]+\/hour incl\. VAT/);
  assert.doesNotMatch(first.text, /price\.txt/);
  const follow = await ask("What about 6:30am?", [
    { role: "user", text: question },
    { role: "assistant", text: first.text },
  ]);
  assert.match(follow.text, /no published plumbing rate/);
  assert.doesNotMatch(follow.text, /£/);
  assert.match(
    (await ask("How do I fix my gas valve myself?")).text,
    /Gas Safe registered/,
  );
  console.log(
    "Assistant emergency, supplier, review, pricing and repair checks passed.",
  );
}
check().catch((error) => {
  console.error(
    error.name,
    error.stack.split("\n").find((s) => s.includes("at check ")),
  );
  process.exitCode = 1;
});
