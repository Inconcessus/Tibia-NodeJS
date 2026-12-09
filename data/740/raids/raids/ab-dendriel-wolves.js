import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "spawns": [
      {
        "monster": MONSTER.WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 9,
        "max": 18
      }
    ]
  },
  {
    "delay": 60,
    "message": "Many agressive beasts are roaming south of Ab'Dendriel! Take care!",
    "spawns": [
      {
        "monster": MONSTER.WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 12,
        "max": 24
      }
    ]
  },
  {
    "delay": 120,
    "spawns": [
      {
        "monster": MONSTER.WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 12,
        "max": 24
      },
      {
        "monster": MONSTER.WAR_WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 3,
        "max": 6
      }
    ]
  },
  {
    "delay": 180,
    "spawns": [
      {
        "monster": MONSTER.WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 9,
        "max": 18
      },
      {
        "monster": MONSTER.WAR_WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 6,
        "max": 12
      }
    ]
  },
  {
    "delay": 240,
    "spawns": [
      {
        "monster": MONSTER.WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.WAR_WOLF,
        "position": { "x": 32635, "y": 31724, "z": 8 },
        "spread": 12,
        "min": 10,
        "max": 20
      }
    ]
  }
];
