import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Badger",
  "article": "a",
  "attack": 10,
  "fistFighting": 17,
  "defense": 3,
  "armor": 1,
  "health": 23,
  "healthMax": 23,
  "speed": 140,
  "outfit": {
    "id": 105
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 5,
  "corpse": 3043,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 10,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2666,
      "percentage": 40
    }
  ]
}
;
