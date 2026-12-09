import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 4,
    "spawns": [
      {
        "monster": MONSTER.YETI,
        "position": { "x": 32006, "y": 31596, "z": 8 },
        "spread": 10,
        "min": 1,
        "max": 3,
        "lifetime": 3600
      }
    ]
  }
];
