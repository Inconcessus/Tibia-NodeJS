import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Shaman",
  "article": "an",
  "attack": 13,
  "fistFighting": 20,
  "defense": 10,
  "armor": 8,
  "health": 115,
  "healthMax": 115,
  "speed": 140,
  "outfit": {
    "id": 6
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 110,
  "corpse": 2860,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.ENERGY
  ],
  "maxSummons": 4,
  "behaviour": {
    "fleeAtHealth": 15,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Grak brrretz gulu.",
        "Huumans stinkk!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 5,
      "max": 25,
      "probability": 0.125,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 20,
      "max": 25,
      "probability": 0.0769,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.FIREAREA }
    }, {
      "id": SPELL.HEALING,
      "min": 8,
      "max": 35,
      "probability": 0.25,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.25,
      "properties": { "id": 108 }
    }]
  },
  "loot": [
    {
      "id": 1973,
      "percentage": 4.5
    },
    {
      "id": 2464,
      "percentage": 9
    },
    {
      "id": 2458,
      "percentage": 9
    },
    {
      "id": 1987,
      "percentage": 11
    },
    {
      "id": 2686,
      "percentage": 11,
      "min": 1,
      "max": 2
    },
    {
      "id": 2148,
      "percentage": 90,
      "min": 1,
      "max": 5
    },
    {
      "id": 2389,
      "percentage": 10
    },
    {
      "id": 2401,
      "percentage": 7
    },
    {
      "id": 2188,
      "percentage": 1
    }
  ]
}
;
