import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orshabaal",
  "article": "",
  "attack": 199,
  "fistFighting": 190,
  "defense": 111,
  "armor": 90,
  "health": 22500,
  "healthMax": 22500,
  "speed": 380,
  "outfit": { "id": 201 },
  "fluidType": CONST.FLUID.NONE,
  "experience": 9999,
  "corpse": 2916,
  "ignoreBlockPathfind": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "pushCreatures": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.POISON,
    CONST.CONDITION.PARALYZED
  ],
  "maxSummons": 4,
  "behaviour": {
    "fleeAtHealth": 2500,
    "targetStrategy": {
      "chance": 10,
      "probabilities": [70, 10, 10, 10]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Be prepared for the day my masters will come for you!"
      ],
      "yells": [
        "PRAISED BE MY MASTERS, THE RUTHLESS SEVEN!",
        "YOU ARE DOOMED!",
        "ORSHABAAL IS BACK!",
        "SOULS FOR ORSHABAAL!"
      ]
    },
    "spells": [
      {
        "id": SPELL.HEALING,
        "min": 500,
        "max": 2000,
        "probability": 0.0833,
        "targetSelf": true
      },
      {
        "id": SPELL.HEALING,
        "min": 200,
        "max": 800,
        "probability": 0.1667,
        "targetSelf": true
      },
      {
        "id": SPELL.HASTE,
        "probability": 0.0476,
        "targetSelf": true,
        "properties": {
          "strength": 95,
          "duration": 7000
        }
      },
      {
        "id": SPELL.MANA_DRAIN,
        "range": 7,
        "min": 150,
        "max": 450,
        "probability": 0.125
      },
      {
        "id": SPELL.MANA_DRAIN_STORM,
        "min": 100,
        "max": 250,
        "probability": 0.0588,
        "targetSelf": true,
        "properties": {
          "size": 4,
          "effect": 21
        }
      },
      {
        "id": SPELL.SUMMON_CREATURE,
        "probability": 0.1,
        "properties": {
          "id": 32
        }
      },
      {
        "id": SPELL.FIREBALL,
        "range": 7,
        "min": 145,
        "max": 455,
        "probability": 0.3333,
        "properties": {
          "size": 6
        }
      },
      {
        "id": SPELL.FIRE_FIELD,
        "range": 7,
        "probability": 0.0909,
        "properties": {
          "size": 3
        }
      },
      {
        "id": SPELL.ENERGY_BEAM,
        "range": 8,
        "min": 175,
        "max": 675,
        "probability": 0.1429,
        "properties": {
          "size": 8
        }
      }
    ]
  },
  "loot": [
    {
      "id": 2142,
      "percentage": 3.5
    },
    {
      "id": 2144,
      "percentage": 15,
      "min": 1,
      "max": 15
    },
    {
      "id": 2158,
      "percentage": 1.5
    },
    {
      "id": 2195,
      "percentage": 4
    },
    {
      "id": 2192,
      "percentage": 2.5
    },
    {
      "id": 2125,
      "percentage": 1.5
    },
    {
      "id": 2124,
      "percentage": 5.5
    },
    {
      "id": 2520,
      "percentage": 15.5
    },
    {
      "id": 2462,
      "percentage": 11
    },
    {
      "id": 2387,
      "percentage": 20
    },
    {
      "id": 2434,
      "percentage": 4.5
    },
    {
      "id": 2167,
      "percentage": 13.5
    },
    {
      "id": 2432,
      "percentage": 17
    },
    {
      "id": 2393,
      "percentage": 12.5
    },
    {
      "id": 2148,
      "percentage": 99.9,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 88.8,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 77.7,
      "min": 1,
      "max": 100
    },
    {
      "id": 2148,
      "percentage": 66.6,
      "min": 1,
      "max": 100
    },
    {
      "id": 2179,
      "percentage": 8
    },
    {
      "id": 2470,
      "percentage": 5
    },
    {
      "id": 2033,
      "percentage": 7.5
    },
    {
      "id": 2418,
      "percentage": 4.5
    },
    {
      "id": 2155,
      "percentage": 1.5
    },
    {
      "id": 2188,
      "percentage": 2.5
    },
    {
      "id": 2396,
      "percentage": 7.5
    },
    {
      "id": 2177,
      "percentage": 1
    },
    {
      "id": 2162,
      "percentage": 11.5
    },
    {
      "id": 2472,
      "percentage": 3
    },
    {
      "id": 2514,
      "percentage": 7.5
    },
    {
      "id": 2164,
      "percentage": 5
    },
    {
      "id": 2178,
      "percentage": 4
    },
    {
      "id": 2176,
      "percentage": 12
    },
    {
      "id": 2171,
      "percentage": 4.5
    },
    {
      "id": 2200,
      "percentage": 4.5
    },
    {
      "id": 1982,
      "percentage": 2.6
    },
    {
      "id": 2214,
      "percentage": 13
    },
    {
      "id": 2123,
      "percentage": 3.5
    },
    {
      "id": 2170,
      "percentage": 13
    },
    {
      "id": 2402,
      "percentage": 15.5
    },
    {
      "id": 2436,
      "percentage": 5
    },
    {
      "id": 2150,
      "percentage": 13.5,
      "min": 1,
      "max": 20
    },
    {
      "id": 2145,
      "percentage": 9.5,
      "min": 1,
      "max": 5
    },
    {
      "id": 2149,
      "percentage": 15.5,
      "min": 1,
      "max": 10
    },
    {
      "id": 2146,
      "percentage": 13.5,
      "min": 1,
      "max": 10
    },
    {
      "id": 2165,
      "percentage": 9.5
    },
    {
      "id": 2197,
      "percentage": 4
    },
    {
      "id": 2174,
      "percentage": 2.5
    },
    {
      "id": 2151,
      "percentage": 14,
      "min": 1,
      "max": 7
    },
    {
      "id": 2112,
      "percentage": 14.5
    },
    {
      "id": 2421,
      "percentage": 13.5
    },
    {
      "id": 2377,
      "percentage": 20
    },
    { 
      "id": 2143,
      "percentage": 12.5,
      "min": 1,
      "max": 15
    }
  ]
}
;
