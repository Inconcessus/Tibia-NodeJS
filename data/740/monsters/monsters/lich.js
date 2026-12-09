import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Lich",
  "article": "a",
  "attack": 40,
  "fistFighting": 40,
  "defense": 60,
  "armor": 50,
  "meleePoison": 400,
  "health": 880,
  "healthMax": 880,
  "speed": 210,
  "outfit": {
    "id": 99
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 900,
  "corpse": 3025,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "maxSummons": 4,
  "behaviour": {
    "targetStrategy": {
      "chance": 3,
      "probabilities": [80, 10, 10, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Death awaits all!",
        "Doomed be the living!",
        "Death and Decay!",
        "You will endure agony beyond thy death!",
        "Come to me my children!",
        "Pain sweet pain!",
        "Thy living flesh offends me!"
      ]
    },
    "spells": [{
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 100,
      "max": 150,
      "probability": 0.0333,
      "properties": { "effect": CONST.EFFECT.MAGIC.MAGIC_BLUE }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1429,
      "properties": {
        "strength": 95,
        "duration": 30000
      }
    }, {
      "id": SPELL.BANSHEE_SING,
      "min": 40,
      "max": 160,
      "probability": 0.1667,
      "targetSelf": true,
      "properties": { "size": 2, "effect": CONST.EFFECT.MAGIC.MAGIC_RED }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 8,
      "min": 50,
      "max": 150,
      "probability": 0.0833
    }, {
      "id": SPELL.POISON_CONDITION,
      "range": 8,
      "min": 300,
      "max": 300,
      "probability": 0.0833,
      "properties": {
        "effect": CONST.EFFECT.MAGIC.HITBYPOISON
      }
    }, {
      "id": SPELL.HEALING,
      "min": 50,
      "max": 100,
      "probability": 0.1667,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1667,
      "properties": { "id": 13 }
    }]
  },
  "loot": [
    {
      "id": 2144,
      "percentage": 5
    },
    {
      "id": 2656,
      "percentage": 0.1
    },
    {
      "id": 2535,
      "percentage": 0.2
    },
    {
      "id": 2237,
      "percentage": 20
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 80
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 40
    },
    {
      "id": 2178,
      "percentage": 0.5
    },
    {
      "id": 2171,
      "percentage": 0.1
    },
    {
      "id": 2214,
      "percentage": 1
    },
    {
      "id": 2175,
      "percentage": 10
    },
    {
      "id": 2401,
      "percentage": 60
    },
    {
      "id": 2479,
      "percentage": 0.5
    },
    {
      "id": 2143,
      "percentage": 2.5
    }
  ]
}
;
