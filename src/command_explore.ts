import type { State } from "./state.js";

export async function commandExplore(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area.");
    return;
  }

  console.log(`Exploring ${args[0]}...`);

  const location = await state.pokeAPI.fetchLocation(args[0]);

  console.log("Found Pokemon:");

  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
