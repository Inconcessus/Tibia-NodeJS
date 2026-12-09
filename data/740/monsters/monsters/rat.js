import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Rat",
  "article": "a",
  "attack": 7,
  "fistFighting": 15,
  "defense": 3,
  "armor": 1,
  "health": 20,
  "healthMax": 20,
  "speed": 134,
  "outfit": {
    "id": 21
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 5,
  "corpse": 2813,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 5,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.25,
      "interval": 40,
      "texts": [
        "Meep!"
      ]
    }
  },
  "loot": [
    {
      "id": 2696,
      "percentage": 40
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 4
    }
  ]
}
;
