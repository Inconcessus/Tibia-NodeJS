import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Troll",
  "article": "a",
  "attack": 10,
  "fistFighting": 15,
  "defense": 8,
  "armor": 6,
  "health": 50,
  "healthMax": 50,
  "speed": 126,
  "outfit": {
    "id": 15
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 20,
  "corpse": 2806,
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
        "Groar",
        "Gruntz!",
        "Hmmm, bugs.",
        "Hmmm, dogs."
      ]
    }
  },
  "loot": [
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 10
    },
    {
      "id": 2380,
      "percentage": 18
    },
    {
      "id": 2643,
      "percentage": 10
    },
    {
      "id": 2461,
      "percentage": 10
    },
    {
      "id": 2666,
      "percentage": 15
    },
    {
      "id": 2120,
      "percentage": 8
    },
    {
      "id": 2170,
      "percentage": 0.1
    },
    {
      "id": 2389,
      "percentage": 20
    },
    {
      "id": 2448,
      "percentage": 5
    },
    {
      "id": 2512,
      "percentage": 15
    }
  ]
}
;
