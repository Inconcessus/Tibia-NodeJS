import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.ORC,
        "position": { "x": 32975, "y": 31743, "z": 8 },
        "spread": 2,
        "min": 1,
        "max": 1,
        "lifetime": 7200
      }
    ]
  }
];
