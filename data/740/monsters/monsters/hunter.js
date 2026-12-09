import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Hunter",
  "article": "a",
  "attack": 13,
  "fistFighting": 18,
  "defense": 10,
  "armor": 8,
  "health": 150,
  "healthMax": 150,
  "speed": 210,
  "outfit": {
    "id": 129,
    "details": {
      "head": 95,
      "body": 116,
      "legs": 120,
      "feet": 115
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 150,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 10,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Guess who we are hunting, hahaha!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 25,
      "max": 75,
      "probability": 0.5,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW }
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 70,
      "min": 1,
      "max": 10
    },
    {
      "id": 2544,
      "percentage": 40,
      "min": 1,
      "max": 12
    },
    {
      "id": 2456,
      "percentage": 30
    },
    {
      "id": 2465,
      "percentage": 5
    },
    {
      "id": 2460,
      "percentage": 5
    },
    {
      "id": 2546,
      "percentage": 5,
      "min": 1,
      "max": 3
    },
    {
      "id": 2201,
      "percentage": 3
    },
    {
      "id": 2461,
      "percentage": 10
    },
    {
      "id": 2649,
      "percentage": 14
    },
    {
      "id": 2675,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2690,
      "percentage": 11,
      "min": 1,
      "max": 2
    },
    {
      "id": 2147,
      "percentage": 0.2
    },
    {
      "id": 2050,
      "percentage": 5
    }
  ]
}
;
