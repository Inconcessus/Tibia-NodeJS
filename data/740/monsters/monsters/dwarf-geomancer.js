import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Dwarf Geomancer",
  "article": "a",
  "attack": 30,
  "fistFighting": 50,
  "defense": 35,
  "armor": 15,
  "health": 380,
  "healthMax": 380,
  "speed": 200,
  "outfit": {
    "id": 66
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 245,
  "corpse": 2987,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ],
    [ DAMAGE.POISON, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.POISON,
    CONST.CONDITION.BURN
  ],
  "behaviour": {
    "fleeAtHealth": 150,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Hail Durin!",
        "Earth is the strongest element.",
        "Dust to dust."
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 25,
      "max": 80,
      "probability": 0.3333,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.LARGEROCK }
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 15,
      "max": 65,
      "probability": 0.25
    }, {
      "id": SPELL.HEALING,
      "min": 25,
      "max": 100,
      "probability": 0.5,
      "targetSelf": true
    }]
  },
  "loot": [
    {
      "id": 1987,
      "percentage": 50
    },
    {
      "id": 2260,
      "percentage": 10
    },
    {
      "id": 2423,
      "percentage": 1
    },
    {
      "id": 2213,
      "percentage": 0.3
    },
    {
      "id": 2148,
      "percentage": 70,
      "min": 1,
      "max": 30
    },
    {
      "id": 2643,
      "percentage": 40
    },
    {
      "id": 2162,
      "percentage": 12
    },
    {
      "id": 2673,
      "percentage": 18,
      "min": 1,
      "max": 2
    },
    {
      "id": 2146,
      "percentage": 0.1
    },
    {
      "id": 2481,
      "percentage": 8
    },
    {
      "id": 2175,
      "percentage": 0.4
    },
    {
      "id": 2468,
      "percentage": 20
    },
    {
      "id": 2787,
      "percentage": 60,
      "min": 1,
      "max": 2
    }
  ]
}
;
