// Import all script modules directly
import fish from "./scripts/fish.js";
import blueberry from "./scripts/blueberry.js";
import food from "./scripts/food.js";
import lever from "./scripts/lever.js";
import ladder from "./scripts/ladder.js";
import rope from "./scripts/rope.js";
import pick from "./scripts/pick.js";
import shovel from "./scripts/shovel.js";
import machete from "./scripts/machete.js";
import sewer from "./scripts/sewer.js";
import wheat from "./scripts/wheat.js";
import dough from "./scripts/dough.js";
import flour from "./scripts/flour.js";
import scythe from "./scripts/scythe.js";
import toggle from "./scripts/toggle.js";
import music from "./scripts/music.js";
import spellbook from "./scripts/spellbook.js";
import pitfall from "./scripts/pitfall.js";
import enterTiles from "./scripts/enter-tiles.js";
import exitTiles from "./scripts/exit-tiles.js";
import lamp from "./scripts/lamp.js";
import waterPipe from "./scripts/water-pipe.js";
import present from "./scripts/present.js";
import watch from "./scripts/watch.js";
import move from "./scripts/move.js";
import helmetOfTheAncients from "./scripts/helmet-of-the-ancients.js";
import knife from "./scripts/knife.js";
import pumpkinhead from "./scripts/pumpkinhead.js";
import snowHeap from "./scripts/snow-heap.js";
import piano from "./scripts/piano.js";
import birdCage from "./scripts/bird-cage.js";

// Original JSON data
export default new Array(

  {"id": 2580, "on": "useWith", "callback": fish},
  {"id": 2785, "on": "use", "callback": blueberry},

  {"id": 2362, "on": "use", "callback": food},
  {"from": 2666, "to": 2691, "on": "use", "callback": food},
  {"from": 2695, "to": 2696, "on": "use", "callback": food},
  {"from": 2787, "to": 2796, "on": "use", "callback": food},

  {"from": 1945, "to": 1946, "on": "use", "callback": lever},
  {"id": 1386, "on": "use", "callback": ladder},
  {"id": 2120, "on": "useWith", "callback": rope},
  {"id": 2553, "on": "useWith", "callback": pick},
  {"id": 2554, "on": "useWith", "callback": shovel},
  {"ids": [2420, 2442], "on": "useWith", "callback": machete},
  {"id": 430, "on": "use", "callback": sewer},

  {"id": 2694, "on": "useWith", "callback": wheat},
  {"id": 2693, "on": "useWith", "callback": dough},
  {"id": 2692, "on": "useWith", "callback": flour},
  {"id": 2550, "on": "useWith", "callback": scythe},

  {"id": 2342, "on": "useWith", "callback": helmetOfTheAncients},

  {"id": 2566, "on": "useWith", "callback": knife},
  {"id": 2096, "on": "useWith", "callback": pumpkinhead},

  {"id": 486, "on": "use", "callback": snowHeap},

  {"from": 1479, "to": 1480, "on": "use", "callback": toggle},
  {"from": 2058, "to": 2061, "on": "use", "callback": toggle},
  {"from": 2066, "to": 2069, "on": "use", "callback": toggle},
  {"from": 2037, "to": 2057, "on": "use", "callback": toggle},
  {"from": 1786, "to": 1793, "on": "use", "callback": toggle},
  {"from": 2162, "to": 2163, "on": "use", "callback": toggle},

  {"from": 2070, "to": 2079, "on": "use", "callback": music},
  {"ids": [2084, 2085, 2332], "on": "use", "callback": music},
  {"from": 2080, "to": 2083, "on": "use", "callback": piano},
  {"id": 2095, "on": "use", "callback": birdCage},

  {"id": 2175, "on": "use", "callback": spellbook},

  {"ids": [293, 461], "on": "enter", "callback": pitfall},
  {"ids": [416, 426, 446, 464, 466], "on": "enter", "callback": enterTiles},
  {"ids": [417, 425, 447, 465, 467], "on": "exit", "callback": exitTiles},
  {"id": 2046, "on": "useWith", "callback": lamp},
  {"ids": [2093, 2099], "on": "use", "callback": waterPipe},

  {"id": 2331, "on": "use", "callback": present},

  {"id": 2036, "on": "use", "callback": watch},

  {"id": 2057, "on": "move", "callback": move}

);
