import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Pig",
  "article": "a",
  "attack": 0,
  "fistFighting": 10,
  "defense": 2,
  "armor": 2,
  "health": 25,
  "healthMax": 25,
  "speed": 114,
  "outfit": {
    "id": 60
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 0,
  "corpse": 2935,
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
      "id": 2666,
      "percentage": 65,
      "min": 1,
      "max": 4
    }
  ]
}
;
