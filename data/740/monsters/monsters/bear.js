import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Bear",
  "article": "a",
  "attack": 17,
  "fistFighting": 15,
  "defense": 6,
  "armor": 6,
  "health": 80,
  "healthMax": 80,
  "speed": 156,
  "outfit": {
    "id": 16
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 23,
  "corpse": 2849,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 15,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Grrrr",
        "Groar"
      ]
    }
  },
  "loot": [
    {
      "id": 2671,
      "percentage": 40,
      "min": 1,
      "max": 2
    },
    {
      "id": 2666,
      "percentage": 70,
      "min": 1,
      "max": 4
    }
  ]
}
;
