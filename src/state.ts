import { Cache } from "./pokecache.js";
import { createInterface, type Interface } from "readline";
import { stdin as input, stdout as output } from "process";
import { getCommands } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
pokedex: Record<string, Pokemon>;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
};

export function initState(): State {
  const rl = createInterface({
    input,
    output,
    prompt: "Pokedex > ",
  });
const cache = new Cache(1000 * 60 * 5);
  return {
    rl,
    commands: getCommands(),
    pokeAPI: new PokeAPI(cache),
  pokedex: {},
    nextLocationsURL: null,
    prevLocationsURL: null,
  };
}
