import { commandCatch } from "./command-catch.js";
import { commandExit } from "./command-exit.js";
import { commandExplore } from "./command-explore.js";
import { commandMapForward, commandMapBack } from "./command-map.js";
import { commandHelp } from "./command-help.js";
import { commandInspect } from "./command-inspect.js";
import { commandPokedex } from "./command-pokedex.js";
import type { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: () => commandExit(),
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: (state) => commandHelp(state),
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 location areas in the Pokemon world",
      callback: (state) => commandMapForward(state),
    },
    mapb: {
      name: "mapb",
      description:
        "Displays the previous 20 location areas in the Pokemon world",
      callback: (state) => commandMapBack(state),
    },
    explore: {
      name: "explore",
      description: "Explore a location area",
      callback: (state, ...args) => commandExplore(state, ...args),
    },
    catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: (state, ...args) => commandCatch(state, ...args),
    },
    inspect: {
      name: "inspect",
      description: "Inspect a Pokemon",
      callback: (state, ...args) => commandInspect(state, ...args),
    },
    pokedex: {
      name: "pokedex",
      description: "Display your Pokedex",
      callback: (state) => commandPokedex(state),
    },
  };
}
