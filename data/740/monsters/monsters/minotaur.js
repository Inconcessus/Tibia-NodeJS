import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Minotaur",
  "article": "a",
  "attack": 15,
  "fistFighting": 25,
  "defense": 11,
  "armor": 11,
  "health": 100,
  "healthMax": 100,
  "speed": 168,
  "outfit": {
    "id": 25
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 50,
  "corpse": 2830,
  "canSeeInvisibility": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Kaplar!"
      ]
    }
  },
  "loot": [
    {
      "id": 2386,
      "percentage": 4
    },
    {
      "id": 2460,
      "percentage": 8
    },
    {
      "id": 2172,
      "percentage": 0.1
    },
    {
      "id": 2464,
      "percentage": 10
    },
    {
      "id": 2458,
      "percentage": 5
    },
    {
      "id": 2148,
      "percentage": 55,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 25,
      "min": 1,
      "max": 15
    },
    {
      "id": 2649,
      "percentage": 15
    },
    {
      "id": 2398,
      "percentage": 13
    },
    {
      "id": 2666,
      "percentage": 10
    },
    {
      "id": 2510,
      "percentage": 20
    },
    {
      "id": 2554,
      "percentage": 3
    },
    {
      "id": 2376,
      "percentage": 10
    }
  ]
}
;
