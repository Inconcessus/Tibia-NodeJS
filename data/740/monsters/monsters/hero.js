import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Hero",
  "article": "a",
  "attack": 58,
  "fistFighting": 80,
  "defense": 50,
  "armor": 35,
  "health": 1400,
  "healthMax": 1400,
  "speed": 280,
  "outfit": {
    "id": 73
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 1200,
  "corpse": 3058,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.ENERGY, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN,
    CONST.CONDITION.ENERGY,
    CONST.CONDITION.PARALYZED
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [80, 10, 10, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Let's have a fight!",
        "Welcome to my battleground.",
        "Have you seen princess Lumelia?",
        "I will sing a tune at your grave."
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 25,
      "max": 100,
      "probability": 0.25,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ARROW }
    }, {
      "id": SPELL.HEALING,
      "min": 25,
      "max": 225,
      "probability": 0.1,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 2544,
      "percentage": 27,
      "min": 1,
      "max": 13
    },
    {
      "id": 2456,
      "percentage": 13
    },
    {
      "id": 2487,
      "percentage": 0.6
    },
    {
      "id": 2491,
      "percentage": 0.5
    },
    {
      "id": 2488,
      "percentage": 0.5
    },
    {
      "id": 2519,
      "percentage": 0.4
    },
    {
      "id": 2392,
      "percentage": 0.5
    },
    {
      "id": 2148,
      "percentage": 60,
      "min": 1,
      "max": 100
    },
    {
      "id": 2681,
      "percentage": 20
    },
    {
      "id": 2652,
      "percentage": 8
    },
    {
      "id": 2071,
      "percentage": 15
    },
    {
      "id": 2666,
      "percentage": 18,
      "min": 1,
      "max": 2
    },
    {
      "id": 2164,
      "percentage": 0.5
    },
    {
      "id": 2744,
      "percentage": 20
    },
    {
      "id": 2120,
      "percentage": 20
    },
    {
      "id": 2661,
      "percentage": 12
    },
    {
      "id": 1949,
      "percentage": 45
    },
    {
      "id": 2377,
      "percentage": 1.5
    },
    {
      "id": 2391,
      "percentage": 1
    },
    {
      "id": 2121,
      "percentage": 5
    }
  ]
}
;
