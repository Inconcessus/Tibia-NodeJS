import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Black Knight",
  "article": "the",
  "attack": 60,
  "fistFighting": 88,
  "defense": 60,
  "armor": 42,
  "health": 1800,
  "healthMax": 1800,
  "speed": 390,
  "outfit": {
    "id": 131,
    "details": {
      "head": 95,
      "body": 95,
      "legs": 95,
      "feet": 95
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 1600,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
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
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 3,
      "probabilities": [80, 10, 10, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "By Bolg's Blood!",
        "You're no match for me!"
      ],
      "yells": [
        "MINE!",
        "NO PRISONERS!",
        "NO MERCY!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 165,
      "probability": 0.1429,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.SPEAR }
    }]
  },
  "loot": [
    {
      "id": 2417,
      "percentage": 7
    },
    {
      "id": 2195,
      "percentage": 0.5
    },
    {
      "id": 2478,
      "percentage": 13
    },
    {
      "id": 2691,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2489,
      "percentage": 2
    },
    {
      "id": 2490,
      "percentage": 2
    },
    {
      "id": 2414,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 33.3,
      "min": 1,
      "max": 60
    },
    {
      "id": 2148,
      "percentage": 22.2,
      "min": 1,
      "max": 90
    },
    {
      "id": 2381,
      "percentage": 13
    },
    {
      "id": 2476,
      "percentage": 1
    },
    {
      "id": 2430,
      "percentage": 2.5
    },
    {
      "id": 2477,
      "percentage": 1
    },
    {
      "id": 2463,
      "percentage": 10
    },
    {
      "id": 2120,
      "percentage": 15
    },
    {
      "id": 2133,
      "percentage": 0.8
    },
    {
      "id": 2389,
      "percentage": 30,
      "min": 1,
      "max": 3
    },
    {
      "id": 2457,
      "percentage": 10
    },
    {
      "id": 2377,
      "percentage": 10
    },
    {
      "id": 2475,
      "percentage": 5
    }
  ]
}
;
