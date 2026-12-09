import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";

export default {
  "name": "Amazon",
  "article": "an",
  "attack": 16,
  "fistFighting": 24,
  "defense": 11,
  "armor": 11,
  "health": 110,
  "healthMax": 110,
  "speed": 172,
  "outfit": {
    "id": LOOKTYPES.FEMALE.HUNTER,
    "details": {
      "head": 113,
      "body": 120,
      "legs": 95,
      "feet": 115
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 60,
  "corpse": 3065,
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
        "Yeeee ha!",
        "Your head will be mine!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 5,
      "max": 25,
      "probability": 0.1,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.THROWINGKNIFE }
    }]
  },
  "loot": [
    {
      "id": 2691,
      "percentage": 30
    },
    {
      "id": 2125,
      "percentage": 0.2
    },
    {
      "id": 2379,
      "percentage": 80
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 10
    },
    {
      "id": 2467,
      "percentage": 50
    },
    {
      "id": 2385,
      "percentage": 23
    },
    {
      "id": 2229,
      "percentage": 80,
      "min": 1,
      "max": 2
    },
    {
      "id": 2147,
      "percentage": 0.1
    },
    {
      "id": 2526,
      "percentage": 5
    },
    {
      "id": 2050,
      "percentage": 5
    }
  ]
}
