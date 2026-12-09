import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.HUNTER,
        "position": { "x": 32618, "y": 31825, "z": 8 },
        "spread": 6,
        "min": 0,
        "max": 1
      },
      {
        "monster": MONSTER.WILD_WARRIOR,
        "position": { "x": 32619, "y": 31826, "z": 8 },
        "spread": 6,
        "min": 4,
        "max": 8
      }
    ]
  }
];
