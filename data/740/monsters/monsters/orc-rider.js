import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Rider",
  "article": "an",
  "attack": 41,
  "fistFighting": 48,
  "defense": 20,
  "armor": 9,
  "health": 180,
  "healthMax": 180,
  "speed": 260,
  "outfit": {
    "id": 4
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 110,
  "corpse": 2972,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 30, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Grrrrrrr",
        "Orc arga Huummmak!"
      ]
    },
    "spells": [{
      "id": SPELL.HASTE,
      "probability": 0.0667,
      "targetSelf": true,
      "properties": {
        "strength": 45,
        "duration": 6000
      }
    }]
  },
  "loot": [
    {
      "id": 1988,
      "percentage": 30
    },
    {
      "id": 2513,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 0.1,
      "min": 1,
      "max": 80
    },
    {
      "id": 2666,
      "percentage": 30,
      "min": 1,
      "max": 3
    },
    {
      "id": 2425,
      "percentage": 1
    },
    {
      "id": 2428,
      "percentage": 15
    },
    {
      "id": 2483,
      "percentage": 0.6
    },
    {
      "id": 2482,
      "percentage": 15
    },
    {
      "id": 2050,
      "percentage": 8
    },
    {
      "id": 2129,
      "percentage": 10
    }
  ]
}
;
