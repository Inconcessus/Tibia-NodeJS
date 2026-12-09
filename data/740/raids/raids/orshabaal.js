import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "message": "Orshabaal's minions are working on his return to the World. LEAVE Edron at once, mortals.",
    "spawns": [
      {
        "monster": MONSTER.FIRE_ELEMENTAL,
        "position": { "x": 33118, "y": 31700, "z": 8 },
        "spread": 5,
        "min": 4,
        "max": 10,
        "lifetime": 14400
      }
    ]
  },
  {
    "delay": 200,
    "message": "Orshabaal is about to make his way into the mortal realm. Run for your lives!",
    "spawns": [
      {
        "monster": MONSTER.DEMON,
        "position": { "x": 33118, "y": 31700, "z": 8 },
        "spread": 5,
        "min": 1,
        "max": 2,
        "lifetime": 14400
      },
      {
        "monster": MONSTER.FIRE_ELEMENTAL,
        "position": { "x": 33118, "y": 31700, "z": 8 },
        "spread": 7,
        "min": 4,
        "max": 12,
        "lifetime": 14400
      }
    ]
  },
  {
    "delay": 400,
    "message": "Orshabaal has been summoned from hell to plague the lands of mortals again.",
    "spawns": [
      {
        "monster": MONSTER.ORSHABAAL,
        "position": { "x": 33118, "y": 31700, "z": 8 },
        "spread": 2,
        "min": 1,
        "max": 1,
        "lifetime": 14400
      },
      {
        "monster": MONSTER.DEMON,
        "position": { "x": 33118, "y": 31700, "z": 8 },
        "spread": 5,
        "min": 1,
        "max": 2,
        "lifetime": 14400
      }
    ]
  }
];
