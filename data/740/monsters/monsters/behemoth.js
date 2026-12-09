import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Behemoth",
  "article": "a",
  "attack": 75,
  "fistFighting": 110,
  "defense": 65,
  "armor": 50,
  "health": 4000,
  "healthMax": 4000,
  "speed": 340,
  "outfit": {
    "id": 55
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 2500,
  "corpse": 2931,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "You're so little!",
        "Human flesh - delicious!"
      ],
      "yells": [
        "Crush the intruders!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 30,
      "max": 155,
      "probability": 0.1429,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.LARGEROCK }
    }, {
      "id": SPELL.HASTE,
      "probability": 0.0667,
      "targetSelf": true,
      "properties": {
        "strength": 45,
        "duration": 8000
      }
    }]
  },
  "loot": [
    {
      "id": 2023,
      "percentage": 11
    },
    {
      "id": 2231,
      "percentage": 7
    },
    {
      "id": 2416,
      "percentage": 15
    },
    {
      "id": 2125,
      "percentage": 0.3
    },
    {
      "id": 2489,
      "percentage": 3
    },
    {
      "id": 2387,
      "percentage": 10
    },
    {
      "id": 2393,
      "percentage": 1
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 60
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 80
    },
    {
      "id": 2666,
      "percentage": 40,
      "min": 1,
      "max": 6
    },
    {
      "id": 2553,
      "percentage": 6
    },
    {
      "id": 2463,
      "percentage": 2
    },
    {
      "id": 2150,
      "percentage": 4,
      "min": 1,
      "max": 2
    },
    {
      "id": 2645,
      "percentage": 0.4
    },
    {
      "id": 2174,
      "percentage": 0.8
    },
    {
      "id": 2377,
      "percentage": 4
    }
  ]
}
;
