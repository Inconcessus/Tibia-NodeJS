import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";
import { LOOKTYPES } from "#data/outfits/looktypes.js";
import { MONSTER } from "#data/monsters/definitions.js";

export default {
  "name": "Morguthis",
  "article": "a",
  "attack": 85,
  "fistFighting": 150,
  "defense": 85,
  "armor": 75,
  "health": 4800,
  "healthMax": 4800,
  "speed": 320,
  "outfit": {
    "id": LOOKTYPES.MONSTER.PHARAOH
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 3000,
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
  "meleePoison": 65,
  "behaviour": {
    "type": BEHAVIOUR.HOSTILE,
    "targetStrategy": {
      "chance": 5,
      "probabilities": [80, 10, 10, 0]
    },
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Vengeance!",
        "You will make a fine trophy.",
        "Come and fight me, cowards!",
        "I am the supreme warrior!",
        "Let me hear the music of battle.",
        "Anotherone to bite the dust!"
      ]
    },
    "spells": [{
      "id": SPELL.BERSERK,
      "min": 150,
      "max": 600,
      "probability": 0.0625,
      "targetSelf": true,
      "properties": { "size": 2, "effect": CONST.EFFECT.MAGIC.MORTAREA }
    }, {
      "id": SPELL.BERSERK,
      "min": 150,
      "max": 450,
      "probability": 0.2,
      "targetSelf": true,
      "properties": { "size": 2, "effect": CONST.EFFECT.MAGIC.HITAREA }
    }, {
      "id": SPELL.LIFE_DRAIN,
      "range": 1,
      "min": 150,
      "max": 400,
      "probability": 0.0667
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.25,
      "properties": {
        "strength": 100,
        "duration": 50000
      }
    }, {
      "id": SPELL.HEALING,
      "min": 50,
      "max": 250,
      "probability": 0.125,
      "targetSelf": true
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.0769,
      "targetSelf": true,
      "properties": { "duration": 1000 }
    }, {
      "id": SPELL.HASTE,
      "probability": 0.0667,
      "targetSelf": true,
      "properties": {
        "strength": 60,
        "duration": 5000
      }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.0667,
      "properties": { "id": MONSTER.HERO }
    }]
  },
  "loot": [
    {
      "id": 2144,
      "percentage": 10
    },
    {
      "id": 2136,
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
      "id": 2430,
      "percentage": 5
    },
    {
      "id": 2443,
      "percentage": 0.1
    },
    {
      "id": 2645,
      "percentage": 0.1
    },
    {
      "id": 2197,
      "percentage": 5
    },
    {
      "id": 2350,
      "percentage": 100
    }
  ]
}
