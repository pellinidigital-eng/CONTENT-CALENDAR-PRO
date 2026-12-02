import assert from "node:assert/strict";
import test from "node:test";
import { emptyMemory, loadMemory, saveMemory } from "../lib/antiRepetition.ts";

test("storage denial does not block opening or generating a plan", () => {
  globalThis.window = { get sessionStorage() { throw new Error("blocked"); } };
  assert.deepEqual(loadMemory(), emptyMemory());
  assert.doesNotThrow(() => saveMemory(emptyMemory()));
});

test("a corrupt snapshot cannot introduce a non-array into the planner", () => {
  globalThis.window = { sessionStorage: { getItem: () => '{"ctas":null}' } };
  assert.deepEqual(loadMemory(), emptyMemory());
});

test("valid partial snapshots are restored and bounded", () => {
  const hooks = Array.from({ length: 100 }, (_, index) => String(index));
  let stored;
  globalThis.window = {
    sessionStorage: {
      getItem: () => JSON.stringify({ hooks }),
      setItem: (_key, value) => { stored = JSON.parse(value); }
    }
  };
  assert.deepEqual(loadMemory().hooks, hooks.slice(-90));
  assert.deepEqual(loadMemory().ctas, []);
  saveMemory({ ...emptyMemory(), hooks });
  assert.deepEqual(stored.hooks, hooks.slice(-90));
});
