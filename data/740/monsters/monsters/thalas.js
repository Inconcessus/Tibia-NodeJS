import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Thalas",
  "article": "a",
  "attack": 65,
  "fistFighting": 110,
  "defense": 60,
  "armor": 40,
  "health": 4100,
  "healthMax": 4100,
  "speed": 320,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 2950,
  "corpse": 3016,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "meleePoison": 700,
  "maxSummons": 8,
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
        "You will become a feast for my maggots.",
        "Death and decay!",
        "Death awaits you.",
        "Your precious life will be wasted.",
        "Green is my favourite color.",
        "Flesssh to dussst!"
      ]
    },
    "spells": [{
      "id": SPELL.POISON_WAVE,
      "range": 8,
      "min": 150,
      "max": 400,
      "probability": 0.1667,
      "properties": { "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 175,
      "max": 475,
      "probability": 0.25,
      "properties": { "damageType": DAMAGE.POISON, "projectile": CONST.EFFECT.PROJECTILE.POISON, "effect": CONST.EFFECT.MAGIC.POISONAREA }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 250,
      "max": 650,
      "probability": 0.0625
    }, {
      "id": SPELL.POISON_STORM,
      "probability": 0.1429,
      "targetSelf": true,
      "min": 420,
      "max": 420,
      "properties": {
        "size": 4,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.0588,
      "properties": {
        "strength": 100,
        "duration": 50000
      }
    }, {
      "id": SPELL.PARALYZE_CLOUD,
      "probability": 0.1429,
      "targetSelf": true,
      "properties": {
        "strength": 80,
        "duration": 12000,
        "size": 4,
        "effect": CONST.EFFECT.MAGIC.POISONAREA
      }
    }, {
      "id": SPELL.HEALING,
      "min": 150,
      "max": 300,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.0833,
      "properties": { "id": MONSTER.SLIME }
    }]
  },
  "loot": [
    {
      "id": 2351,
      "percentage": 100
    },
    {
      "id": 2451,
      "percentage": 1.5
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
      "id": 2155,
      "percentage": 1
    },
    {
      "id": 2411,
      "percentage": 20
    },
    {
      "id": 2409,
      "percentage": 2
    },
    {
      "id": 2149,
      "percentage": 10,
      "min": 1,
      "max": 3
    },
    {
      "id": 2169,
      "percentage": 5
    }
  ]
}
