import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Minotaur Guard",
  "article": "a",
  "attack": 35,
  "fistFighting": 50,
  "defense": 32,
  "armor": 15,
  "health": 185,
  "healthMax": 185,
  "speed": 190,
  "outfit": {
    "id": 29
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 160,
  "corpse": 2876,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 10, 20, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Kirll Karrrl!",
        "Kaplar!"
      ]
    }
  },
  "loot": [
    {
      "id": 2513,
      "percentage": 2
    },
    {
      "id": 2465,
      "percentage": 4
    },
    {
      "id": 2464,
      "percentage": 3
    },
    {
      "id": 2648,
      "percentage": 1
    },
    {
      "id": 2387,
      "percentage": 0.4
    },
    {
      "id": 2580,
      "percentage": 5
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 20
    },
    {
      "id": 2388,
      "percentage": 10
    },
    {
      "id": 2649,
      "percentage": 15
    },
    {
      "id": 2666,
      "percentage": 10
    }
  ]
}
;
