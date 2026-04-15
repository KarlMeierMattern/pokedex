import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name");
    return;
  }

  const pokemonName = args[0];
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  const catchThreshold = 50;
  const chance = Math.random() * (pokemon.base_experience + catchThreshold);

  if (chance > catchThreshold) {
    console.log(`${pokemonName} escaped!`);
    return;
  }

  console.log(`${pokemonName} was caught!`);
  state.pokedex[pokemonName] = pokemon;
}
