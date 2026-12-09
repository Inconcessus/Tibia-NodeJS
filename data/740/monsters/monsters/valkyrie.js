import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Valkyrie",
  "article": "a",
  "attack": 20,
  "fistFighting": 35,
  "defense": 14,
  "armor": 12,
  "health": 190,
  "healthMax": 190,
  "speed": 176,
  "outfit": {
    "id": 139,
    "details": {
      "head": 113,
      "body": 38,
      "legs": 76,
      "feet": 96
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 85,
  "corpse": 3065,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 10,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Stand still!",
        "One more head for me!",
        "Head off!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 7,
      "max": 35,
      "probability": 0.1429,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.SPEAR }
    }]
  },
  "loot": [
    {
      "id": 2464,
      "percentage": 10
    },
    {
      "id": 2458,
      "percentage": 4
    },
    {
      "id": 2379,
      "percentage": 25
    },
    {
      "id": 2387,
      "percentage": 0.4
    },
    {
      "id": 2148,
      "percentage": 32,
      "min": 1,
      "max": 12
    },
    {
      "id": 2666,
      "percentage": 30,
      "min": 1,
      "max": 3
    },
    {
      "id": 2463,
      "percentage": 0.8
    },
    {
      "id": 2200,
      "percentage": 1.1
    },
    {
      "id": 2674,
      "percentage": 7.5,
      "min": 1,
      "max": 2
    },
    {
      "id": 2229,
      "percentage": 80,
      "min": 1,
      "max": 2
    },
    {
      "id": 2145,
      "percentage": 0.1
    },
    {
      "id": 2389,
      "percentage": 60,
      "min": 1,
      "max": 3
    }
  ]
}
;
