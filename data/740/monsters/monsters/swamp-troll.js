import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Swamp Troll",
  "article": "a",
  "attack": 12,
  "fistFighting": 20,
  "defense": 10,
  "armor": 6,
  "meleePoison": 10,
  "health": 55,
  "healthMax": 55,
  "speed": 128,
  "outfit": {
    "id": 76
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 25,
  "corpse": 2995,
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
        "Groar!",
        "Me strong! Me ate spinach!"
      ]
    }
  },
  "loot": [
    {
      "id": 2379,
      "percentage": 30
    },
    {
      "id": 2667,
      "percentage": 60
    },
    {
      "id": 2580,
      "percentage": 0.1
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 5
    },
    {
      "id": 2643,
      "percentage": 10
    },
    {
      "id": 2050,
      "percentage": 15
    }
  ]
}
;
