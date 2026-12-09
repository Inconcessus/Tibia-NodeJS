import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Gargoyle",
  "article": "a",
  "attack": 24,
  "fistFighting": 45,
  "defense": 30,
  "armor": 26,
  "health": 250,
  "healthMax": 250,
  "speed": 200,
  "outfit": {
    "id": 95
  },
  "fluidType": CONST.FLUID.NONE,
  "experience": 150,
  "corpse": 3022,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": false,
  "immunities": [
    [ DAMAGE.POISON, 0.0 ],
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.LIFE_DRAIN, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN
  ],
  "behaviour": {
    "fleeAtHealth": 30,
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 0, 30, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Harrrr Harrrr!",
        "Stone sweet stone.",
        "Feel my claws, softskin.",
        "Chhhhhrrrrk!",
        "There is a stone in your shoe!"
      ]
    },
    "spells": [{
      "id": SPELL.HEALING,
      "min": 5,
      "max": 10,
      "probability": 0.1,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2513,
      "percentage": 1.5
    },
    {
      "id": 2209,
      "percentage": 0.1
    },
    {
      "id": 2489,
      "percentage": 0.2
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 10
    },
    {
      "id": 2148,
      "percentage": 40,
      "min": 1,
      "max": 20
    },
    {
      "id": 2671,
      "percentage": 20,
      "min": 1,
      "max": 2
    },
    {
      "id": 2666,
      "percentage": 50
    },
    {
      "id": 2394,
      "percentage": 1
    },
    {
      "id": 1294,
      "percentage": 10,
      "min": 1,
      "max": 10
    },
    {
      "id": 2457,
      "percentage": 0.2
    },
    {
      "id": 2448,
      "percentage": 8
    },
    {
      "id": 2129,
      "percentage": 0.2
    }
  ]
}
;
