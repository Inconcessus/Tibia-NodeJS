import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Spearman",
  "article": "an",
  "attack": 17,
  "fistFighting": 19,
  "defense": 12,
  "armor": 6,
  "health": 105,
  "healthMax": 105,
  "speed": 176,
  "outfit": {
    "id": 50
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 38,
  "corpse": 2920,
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
        "Ugaar!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 12,
      "max": 28,
      "probability": 0.0667,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.SPEAR }
    }]
  },
  "loot": [
    {
      "id": 2220,
      "percentage": 7.7
    },
    {
      "id": 2148,
      "percentage": 22,
      "min": 1,
      "max": 7
    },
    {
      "id": 2420,
      "percentage": 10
    },
    {
      "id": 2666,
      "percentage": 30
    },
    {
      "id": 2389,
      "percentage": 23
    },
    {
      "id": 2482,
      "percentage": 9
    },
    {
      "id": 2468,
      "percentage": 10
    }
  ]
}
;
