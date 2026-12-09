import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Black Sheep",
  "article": "a",
  "attack": 0,
  "fistFighting": 0,
  "defense": 2,
  "armor": 1,
  "health": 20,
  "healthMax": 20,
  "speed": 116,
  "outfit": {
    "id": 13
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 0,
  "corpse": 2914,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 20,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.FLEE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Maeh"
      ]
    }
  },
  "loot": [
    {
      "id": 2666,
      "percentage": 70,
      "min": 1,
      "max": 4
    }
  ]
}
;
