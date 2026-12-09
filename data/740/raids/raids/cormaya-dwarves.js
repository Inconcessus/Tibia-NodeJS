import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 0,
    "spawns": [
      {
        "monster": MONSTER.DWARF_SOLDIER,
        "position": { "x": 33315, "y": 32007, "z": 8 },
        "spread": 44,
        "min": 20,
        "max": 40
      },
      {
        "monster": MONSTER.DWARF_SOLDIER,
        "position": { "x": 33317, "y": 31954, "z": 8 },
        "spread": 16,
        "min": 7,
        "max": 14
      }
    ]
  }
];
