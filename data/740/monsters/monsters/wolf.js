import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Wolf",
  "article": "a",
  "attack": 12,
  "fistFighting": 19,
  "defense": 4,
  "armor": 1,
  "health": 25,
  "healthMax": 25,
  "speed": 164,
  "outfit": {
    "id": 27
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 18,
  "corpse": 2826,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 8,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE
  },
  "loot": [
    {
      "id": 2666,
      "percentage": 50,
      "min": 1,
      "max": 2
    }
  ]
}
;
