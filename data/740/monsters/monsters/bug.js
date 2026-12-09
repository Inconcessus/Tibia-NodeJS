import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Bug",
  "article": "a",
  "attack": 9,
  "fistFighting": 23,
  "defense": 3,
  "armor": 2,
  "health": 29,
  "healthMax": 29,
  "speed": 160,
  "outfit": {
    "id": 45
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 18,
  "corpse": 2902,
  "canSeeInvisibility": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2679,
      "percentage": 3,
      "min": 1,
      "max": 3
    },
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 6
    }
  ]
}
;
