import { cleanInput } from "./repl.js";
import { commandExit } from "./command-exit.js";
import { getCommands } from "./commands.js";
import { describe, expect, test, vi } from "vitest";
import { commandHelp } from "./command-help.js";
import type { State } from "./state.js";
import { Cache } from "./pokecache.js";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "howdy  sir",
    expected: ["howdy", "sir"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual).toEqual(expected);
    }
  });
});

describe("commandExit", () => {
  test("should exit the program", () => {
    const originalExit = process.exit;
    process.exit = vi.fn() as unknown as typeof process.exit;
    commandExit();
    expect(process.exit).toHaveBeenCalledWith(0);
    process.exit = originalExit;
  });
});

describe("commandHelp", () => {
  test("should display the help message", () => {
    const originalLog = console.log;
    console.log = vi.fn();
    const state = {
      readline: {} as State["readline"],
      commands: getCommands(),
      pokeAPI: {} as State["pokeAPI"],
      nextLocationsURL: "",
      prevLocationsURL: "",
      pokedex: {},
    };
    commandHelp(state);
    expect(console.log).toHaveBeenCalledWith("Welcome to the Pokedex!");
    expect(console.log).toHaveBeenCalledWith("Usage:");
    expect(console.log).toHaveBeenCalledWith("exit: Exit the Pokedex");
    expect(console.log).toHaveBeenCalledWith("help: Displays a help message");
    console.log = originalLog;
  });
});

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  const cached = cache.get(key);
  expect(cached).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, interval * 2));
  const reaped = cache.get(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});
