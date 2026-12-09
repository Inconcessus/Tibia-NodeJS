import CONST from "#const/constants.json" with { "type": "json" };
import { DAMAGE } from "#combat/damage.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Orc Leader",
  "article": "an",
  "attack": 48,
  "fistFighting": 52,
  "defense": 45,
  "armor": 20,
  "health": 450,
  "healthMax": 450,
  "speed": 230,
  "outfit": {
    "id": 59
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 270,
  "corpse": 2938,
  "ignoreBlockPathfind": true,
  "pushCreatures": true,
  "isPushable": false,
  "canSeeInvisibility": true,
  "immunities": [
    [ DAMAGE.FIRE, 0.0 ]
  ],
  "conditionImmunities": [
    CONST.CONDITION.BURN
  ],
  "behaviour": {
    "targetStrategy": {
      "chance": 5,
      "probabilities": [70, 15, 15, 0]
    },
    "type": BEHAVIOUR.HOSTILE,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Ulderek futgyr human!"
      ]
    },
    "spells": [{
      "id": SPELL.PROJECTILE,
      "range": 7,
      "min": 10,
      "max": 60,
      "probability": 0.1667,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.THROWINGKNIFE }
    }]
  },
  "loot": [
    {
      "id": 1988,
      "percentage": 20
    },
    {
      "id": 2478,
      "percentage": 2.5
    },
    {
      "id": 2413,
      "percentage": 0.8
    },
    {
      "id": 2379,
      "percentage": 23
    },
    {
      "id": 2667,
      "percentage": 30
    },
    {
      "id": 2148,
      "percentage": 28,
      "min": 1,
      "max": 35
    },
    {
      "id": 2397,
      "percentage": 8
    },
    {
      "id": 2666,
      "percentage": 15,
      "min": 1,
      "max": 2
    },
    {
      "id": 2463,
      "percentage": 1.5
    },
    {
      "id": 2647,
      "percentage": 0.4
    },
    {
      "id": 2510,
      "percentage": 10
    },
    {
      "id": 2419,
      "percentage": 12
    },
    {
      "id": 2207,
      "percentage": 4
    },
    {
      "id": 2410,
      "percentage": 10,
      "min": 1,
      "max": 4
    },
    {
      "id": 2475,
      "percentage": 0.1
    }
  ]
}
;
