import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Rabbit",
  "article": "a",
  "attack": 0,
  "fistFighting": 0,
  "defense": 2,
  "armor": 1,
  "health": 15,
  "healthMax": 15,
  "speed": 180,
  "outfit": {
    "id": 74
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 0,
  "corpse": 2992,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 15,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.FLEE
  },
  "loot": [
    {
      "id": 2684,
      "percentage": 10
    },
    {
      "id": 2666,
      "percentage": 85,
      "min": 1,
      "max": 2
    }
  ]
}
;
