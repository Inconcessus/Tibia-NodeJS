import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Winter Wolf",
  "article": "a",
  "attack": 13,
  "fistFighting": 21,
  "defense": 6,
  "armor": 2,
  "health": 30,
  "healthMax": 30,
  "speed": 170,
  "outfit": {
    "id": 52
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 20,
  "corpse": 2924,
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
      "id": 2666,
      "percentage": 30,
      "min": 1,
      "max": 2
    }
  ]
}
;
