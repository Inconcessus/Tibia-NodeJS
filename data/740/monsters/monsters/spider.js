import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Spider",
  "article": "a",
  "attack": 7,
  "fistFighting": 19,
  "defense": 2,
  "armor": 2,
  "health": 20,
  "healthMax": 20,
  "speed": 152,
  "outfit": {
    "id": 30
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 12,
  "corpse": 2807,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 6,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 5
    }
  ]
};
