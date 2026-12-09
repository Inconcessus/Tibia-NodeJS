import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Demon",
  "article": "a",
  "attack": 80,
  "fistFighting": 120,
  "defense": 65,
  "armor": 40,
  "health": 8200,
  "healthMax": 8200,
  "speed": 240,
  "outfit": {
    "id": 35
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 6000,
  "corpse": 2916,
  "ignoreBlockPathfind": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "pushCreatures": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.PARALYZED
  ],
  "maxSummons": 1,
  "behaviour": {
    "targetStrategy": {
      "chance": 10,
      "probabilities": [70, 10, 10, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 1.0,
      "interval": 100,
      "texts": [
        "Your resistance is futile!"
      ],
      "yells": [
        "MUHAHAHAHA!",
        "I SMELL FEEEEEAAAR!",
        "CHAMEK ATH UTHUL ARAK!",
        "Your soul will be mine!"
      ]
    },
    "spells": [{
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 30,
      "max": 70,
      "probability": 0.125
    }, {
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 45,
      "max": 155,
      "probability": 0.3333,
      "properties": { "size": 6 }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.1429,
      "properties": { "size": 1 }
    }, {
      "id": SPELL.ENERGY_BEAM,
      "range": 8,
      "min": 60,
      "max": 360,
      "probability": 0.1,
      "properties": { "size": 8 }
    }, {
      "id": SPELL.HEALING,
      "min": 30,
      "max": 120,
      "probability": 0.1429,
      "targetSelf": true
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.0833,
      "properties": { "id": 50 }
    }]
  },
  "loot": [
    {
      "id": 2520,
      "percentage": 0.7
    },
    {
      "id": 2462,
      "percentage": 1.2
    },
    {
      "id": 2387,
      "percentage": 20
    },
    {
      "id": 2432,
      "percentage": 4
    },
    {
      "id": 2795,
      "percentage": 20,
      "min": 1,
      "max": 6
    },
    {
      "id": 2393,
      "percentage": 2
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 50,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 100
    },
    {
      "id": 2179,
      "percentage": 1.1
    },
    {
      "id": 2470,
      "percentage": 0.4
    },
    {
      "id": 2418,
      "percentage": 1.5
    },
    {
      "id": 2396,
      "percentage": 0.6
    },
    {
      "id": 2472,
      "percentage": 0.1
    },
    {
      "id": 2514,
      "percentage": 0.5
    },
    {
      "id": 2164,
      "percentage": 0.2
    },
    {
      "id": 2176,
      "percentage": 3
    },
    {
      "id": 2171,
      "percentage": 0.7
    },
    {
      "id": 1982,
      "percentage": 1.3
    },
    {
      "id": 2214,
      "percentage": 0.5
    },
    {
      "id": 2149,
      "percentage": 11
    },
    {
      "id": 2165,
      "percentage": 1.4
    },
    {
      "id": 2151,
      "percentage": 3.5
    }
  ]
}
;
