import { commandExplore } from "./command_explore.js";
import type { CLICommand } from "./state.js";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
export function getCommands(): Record<string, CLICommand> {  
return {
pokedex: {
  name: "pokedex",
  description: "List all caught Pokemon",
  callback: commandPokedex,
},
   help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
inspect: {
  name: "inspect",
  description: "Inspect a caught Pokemon",
  callback: commandInspect,
},

  map: {
  name: "map",
  description: "Display the next 20 location areas",
  callback: commandMap,

},
 explore: {
      name: "explore",
      description: "Explore a location area",
      callback: commandExplore,
    },
catch: {
  name: "catch",
  description: "Catch a Pokemon",
  callback: commandCatch,
},
  };

}
