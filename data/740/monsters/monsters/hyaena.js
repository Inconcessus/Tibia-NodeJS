import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Hyaena",
  "article": "a",
  "attack": 11,
  "fistFighting": 18,
  "defense": 5,
  "armor": 1,
  "health": 60,
  "healthMax": 60,
  "speed": 196,
  "outfit": {
    "id": 94
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 20,
  "corpse": 3019,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 30,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Grrrrrr",
        "Hou hou hou!"
      ]
    }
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
