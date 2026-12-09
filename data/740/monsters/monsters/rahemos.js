import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Rahemos",
  "article": "a",
  "attack": 40,
  "fistFighting": 55,
  "defense": 65,
  "armor": 40,
  "health": 3700,
  "healthMax": 3700,
  "speed": 320,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH_PELERYNA
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 3100,
  "corpse": 3034,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.PARALYZED
  ],
  "meleePoison": 65,
  "maxSummons": 1,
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
        "It's a kind of magic.",
        "Abrah Kadabrah!",
        "Nothing hidden in my warpings.",
        "It's not a trick, it's Rahemos.",
        "Meet my dear friend from hell.",
        "I will make you believe in magic."
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 200,
      "max": 400,
      "probability": 0.2,
      "properties": { "damageType": DAMAGE.ENERGY, "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.ENERGYHIT }
    }, {
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 200,
      "max": 400,
      "probability": 0.2
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 350,
      "max": 400,
      "probability": 0.0667
    }, {
      "id": SPELL.DRUNK,
      "range": 7,
      "probability": 0.0769,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ENERGY, "effect": CONST.EFFECT.MAGIC.TELEPORT, "duration": 50000 }
    }, {
      "id": SPELL.CREATURE_ILLUSION,
      "probability": 0.05,
      "targetSelf": true,
      "properties": { "id": 35 }
    }, {
      "id": SPELL.CREATURE_ILLUSION,
      "range": 7,
      "probability": 0.1429,
      "properties": { "id": 60 }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.125,
      "properties": {
        "strength": 100,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 150,
      "max": 350,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1111,
      "properties": { "id": MONSTER.DEMON }
    }]
  },
  "loot": [
    {
      "id": 2348,
      "percentage": 100
    },
    {
      "id": 2184,
      "percentage": 0.1
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 80
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 85
    },
    {
      "id": 2148,
      "percentage": 35,
      "min": 1,
      "max": 95
    },
    {
      "id": 2662,
      "percentage": 2
    },
    {
      "id": 2176,
      "percentage": 0.5
    },
    {
      "id": 2214,
      "percentage": 5
    },
    {
      "id": 2150,
      "percentage": 10,
      "min": 1,
      "max": 3
    },
    {
      "id": 2447,
      "percentage": 0.1
    },
    {
      "id": 2153,
      "percentage": 1
    }
  ]
}
