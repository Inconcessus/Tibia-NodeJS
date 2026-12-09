import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Ancient Scarab",
  "article": "an",
  "attack": 50,
  "fistFighting": 80,
  "defense": 33,
  "armor": 36,
  "meleePoison": 100,
  "health": 1000,
  "healthMax": 1000,
  "speed": 218,
  "outfit": {
    "id": 79
  },
  "fluidType": CONST.FLUID.SLIME,
  "experience": 720,
  "corpse": 3004,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "maxSummons": 3,
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [70, 20, 0, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 60,
      "max": 75,
      "probability": 0.1111,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.125,
      "properties": {
        "strength": 90,
        "duration": 25000,
        "projectile": CONST.EFFECT.PROJECTILE.POISON,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.PARALYZE_CLOUD,
      "probability": 0.25,
      "targetSelf": true,
      "properties": {
        "strength": 80,
        "duration": 20000,
        "size": 4,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.POISON_STORM,
      "probability": 0.1667,
      "targetSelf": true,
      "min": 300,
      "max": 300,
      "properties": {
        "size": 4,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.HASTE,
      "probability": 0.0769,
      "targetSelf": true,
      "properties": {
        "strength": 85,
        "duration": 9000
      }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1429,
      "properties": { "id": 65 }
    }]
  },
  "loot": [
    {
      "id": 2142,
      "percentage": 1
    },
    {
      "id": 2440,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 44.4,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 75.7,
      "min": 1,
      "max": 66
    },
    {
      "id": 2148,
      "percentage": 99.9,
      "min": 1,
      "max": 22
    },
    {
      "id": 2162,
      "percentage": 10.9
    },
    {
      "id": 2463,
      "percentage": 10
    },
    {
      "id": 2135,
      "percentage": 0.5
    },
    {
      "id": 2159,
      "percentage": 5,
      "min": 1,
      "max": 2
    },
    {
      "id": 2159,
      "percentage": 1
    },
    {
      "id": 2540,
      "percentage": 0.5
    },
    {
      "id": 2150,
      "percentage": 1.2,
      "min": 1,
      "max": 4
    },
    {
      "id": 2149,
      "percentage": 0.6,
      "min": 1,
      "max": 3
    }
  ]
}
;
