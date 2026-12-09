import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.ORC,
        "position": { "x": 32533, "y": 31797, "z": 8 },
        "spread": 5,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_WARRIOR,
        "position": { "x": 32537, "y": 31820, "z": 9 },
        "spread": 5,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_WARRIOR,
        "position": { "x": 32539, "y": 31797, "z": 9 },
        "spread": 4,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_WARRIOR,
        "position": { "x": 32559, "y": 31771, "z": 9 },
        "spread": 5,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_SHAMAN,
        "position": { "x": 32538, "y": 31782, "z": 9 },
        "spread": 10,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_RIDER,
        "position": { "x": 32521, "y": 31783, "z": 9 },
        "spread": 8,
        "min": 10,
        "max": 15,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_BERSERKER,
        "position": { "x": 32535, "y": 31773, "z": 10 },
        "spread": 10,
        "min": 15,
        "max": 20,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_SHAMAN,
        "position": { "x": 32535, "y": 31772, "z": 10 },
        "spread": 10,
        "min": 15,
        "max": 20,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_LEADER,
        "position": { "x": 32542, "y": 31773, "z": 10 },
        "spread": 10,
        "min": 1,
        "max": 2,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_LEADER,
        "position": { "x": 32535, "y": 31773, "z": 11 },
        "spread": 2,
        "min": 2,
        "max": 4,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_LEADER,
        "position": { "x": 32535, "y": 31773, "z": 12 },
        "spread": 2,
        "min": 2,
        "max": 4,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_LEADER,
        "position": { "x": 32535, "y": 31773, "z": 13 },
        "spread": 2,
        "min": 2,
        "max": 4,
        "lifetime": 18000
      },
      {
        "monster": MONSTER.ORC_WARLORD,
        "position": { "x": 32535, "y": 31773, "z": 13 },
        "spread": 2,
        "min": 4,
        "max": 4,
        "lifetime": 18000,
        "loot": [
          { "id": 2499, "percentage": 0.8 },
          { "id": 2500, "percentage": 0.6 },
          { "id": 2537, "percentage": 0.4 }
        ]
      }
    ]
  }
];
