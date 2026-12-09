import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.ELF,
        "position": { "x": 32991, "y": 32212, "z": 8 },
        "spread": 10,
        "min": 10,
        "max": 20
      },
      {
        "monster": MONSTER.ELF_SCOUT,
        "position": { "x": 32991, "y": 32212, "z": 8 },
        "spread": 10,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.ELF_ARCANIST,
        "position": { "x": 32991, "y": 32212, "z": 8 },
        "spread": 10,
        "min": 1,
        "max": 5
      }
    ]
  }
];
