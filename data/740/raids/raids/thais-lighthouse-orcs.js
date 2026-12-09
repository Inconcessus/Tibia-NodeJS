import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.ORC,
        "position": { "x": 32228, "y": 32281, "z": 8 },
        "spread": 10,
        "min": 10,
        "max": 20,
        "lifetime": 7200
      }
    ]
  },
  {
    "delay": 3,
    "spawns": [
      {
        "monster": MONSTER.ORC_WARRIOR,
        "position": { "x": 32225, "y": 32276, "z": 9 },
        "spread": 2,
        "min": 1,
        "max": 2,
        "lifetime": 7200
      },
      {
        "monster": MONSTER.ORC_SHAMAN,
        "position": { "x": 32225, "y": 32276, "z": 10 },
        "spread": 2,
        "min": 1,
        "max": 2,
        "lifetime": 7200
      },
      {
        "monster": MONSTER.ORC_BERSERKER,
        "position": { "x": 32225, "y": 32276, "z": 11 },
        "spread": 2,
        "min": 1,
        "max": 2,
        "lifetime": 7200
      },
      {
        "monster": MONSTER.ORC_LEADER,
        "position": { "x": 32225, "y": 32276, "z": 12 },
        "spread": 2,
        "min": 1,
        "max": 2,
        "lifetime": 7200
      },
      {
        "monster": MONSTER.ORC_WARLORD,
        "position": { "x": 32225, "y": 32276, "z": 13 },
        "spread": 2,
        "min": 1,
        "max": 2,
        "lifetime": 7200
      }
    ]
  }
];
