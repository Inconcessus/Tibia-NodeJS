import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Deer",
  "article": "a",
  "attack": 2,
  "fistFighting": 10,
  "defense": 2,
  "armor": 2,
  "health": 25,
  "healthMax": 25,
  "speed": 196,
  "outfit": {
    "id": 31
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 0,
  "corpse": 2835,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 25,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.FLEE
  },
  "loot": [
    {
      "id": 2671,
      "percentage": 45
    },
    {
      "id": 2666,
      "percentage": 80,
      "min": 1,
      "max": 3
    }
  ]
}
;
