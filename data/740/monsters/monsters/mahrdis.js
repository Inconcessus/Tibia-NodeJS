import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Mahrdis",
  "article": "a",
  "attack": 45,
  "fistFighting": 60,
  "defense": 60,
  "armor": 40,
  "health": 3900,
  "healthMax": 3900,
  "speed": 340,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 3050,
  "corpse": 3016,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.PARALYZED
  ],
  "meleePoison": 65,
  "maxSummons": 4,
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
        "Burnnnnnnnnn!",
        "Fire, Fire!",
        "May my flames engulf you!",
        "The eternal flame demands its due!",
        "I am hotter than hot.",
        "Ashes to ashes!"
      ]
    },
    "spells": [{
      "id": SPELL.BERSERK,
      "min": 350,
      "max": 450,
      "probability": 0.3333,
      "targetSelf": true,
      "properties": { "size": 2, "damageType": DAMAGE.FIRE, "effect": CONST.EFFECT.MAGIC.EXPLOSIONHIT }
    }, {
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 150,
      "max": 450,
      "probability": 0.0625,
      "properties": { "damageType": DAMAGE.FIRE, "projectile": CONST.EFFECT.PROJECTILE.FIRE, "effect": CONST.EFFECT.MAGIC.HITBYFIRE }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 350,
      "max": 400,
      "probability": 0.0667
    }, {
      "id": SPELL.SOULFIRE,
      "range": 1,
      "probability": 0.25,
      "properties": {
        "damage": 30,
        "ticks": 10,
        "interval": 9000,
        "effect": CONST.EFFECT.MAGIC.FIREAREA
      }
    }, {
      "id": SPELL.BURN_WAVE,
      "range": 8,
      "probability": 0.125,
      "properties": {
        "damage": 30,
        "ticks": 10,
        "interval": 9000,
        "effect": CONST.EFFECT.MAGIC.EXPLOSIONAREA
      }
    }, {
      "id": SPELL.FIRE_FIELD,
      "probability": 0.1111,
      "targetSelf": true,
      "properties": { "size": 3 }
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.125,
      "properties": {
        "strength": 90,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 390,
      "max": 410,
      "probability": 0.2,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1111,
      "properties": { "id": MONSTER.FIRE_ELEMENTAL }
    }]
  },
  "loot": [
    {
      "id": 2353,
      "percentage": 100
    },
    {
      "id": 2432,
      "percentage": 0.2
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
      "id": 2141,
      "percentage": 0.1
    },
    {
      "id": 2168,
      "percentage": 5
    },
    {
      "id": 2539,
      "percentage": 0.1
    },
    {
      "id": 2156,
      "percentage": 1
    },
    {
      "id": 2147,
      "percentage": 10,
      "min": 1,
      "max": 3
    }
  ]
}
