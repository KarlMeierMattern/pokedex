import type { State } from "./state.js";

export const cleanInput = (input: string): string[] => {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
};

export async function startREPL(state: State): Promise<void> {
  try {
    state.readline.prompt();

    state.readline.on("line", async (input) => {
      const words = cleanInput(input);
      if (words.length === 0) {
        state.readline.prompt();
        return;
      }

      const commandName = words[0];
      const command = state.commands[commandName];
      if (!command) {
        console.log(`Unknown command: ${commandName}`);
        state.readline.prompt();
        return;
      }
      await command.callback(state, ...words.slice(1));
      state.readline.prompt();
      return;
    });
  } catch (error) {
    console.error(error);
    state.readline.prompt();
    return;
  }
}
