import CONST from "#const/constants.json" with { "type": "json" };

import { DAMAGE } from "#combat/damage.js";
import { Area } from "#world/area.js";
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";
import { SPELL } from "#data/spells/definitions.js";

export default {
  "name": "Warlock",
  "article": "a",
  "attack": 40,
  "fistFighting": 50,
  "defense": 50,
  "armor": 32,
  "health": 3200,
  "healthMax": 3200,
  "speed": 230,
  "outfit": {
    "id": 130,
    "details": {
      "head": 0,
      "body": 52,
      "legs": 128,
      "feet": 95
    }
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 4000,
  "corpse": 3058,
  "pushCreatures": true,
  "canSeeInvisibility": true,
  "isPushable": false,
  "ignoreBlockPathfind": true,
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
  "maxSummons": 1,
  "behaviour": {
    "fleeAtHealth": 1000,
    "targetStrategy": {
      "chance": 50,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.RANGED,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Learn the secret of our magic! YOUR death!",
        "Even a rat is a better mage than you.",
        "We don't like intruders!"
      ]
    },
    "spells": [{
      "id": SPELL.SUDDEN_DEATH,
      "range": 7,
      "min": 30,
      "max": 75,
      "probability": 0.5,
      "properties": { "projectile": CONST.EFFECT.PROJECTILE.ENERGY }
    }, {
      "id": SPELL.MANA_DRAIN,
      "range": 7,
      "min": 20,
      "max": 55,
      "probability": 0.1667
    }, {
      "id": SPELL.PARALYZE,
      "range": 7,
      "probability": 0.1111,
      "properties": {
        "strength": 80,
        "duration": 40000
      }
    }, {
      "id": SPELL.FIREBALL,
      "range": 7,
      "min": 40,
      "max": 130,
      "probability": 0.3333,
      "properties": { "size": 2, "geometry": Area.square }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.1429,
      "properties": { "size": 1 }
    }, {
      "id": SPELL.FIRE_FIELD,
      "range": 7,
      "probability": 0.2,
      "properties": { "size": 2, "geometry": Area.cross }
    }, {
      "id": SPELL.ENERGY_BEAM,
      "range": 8,
      "min": 30,
      "max": 175,
      "probability": 0.125,
      "properties": { "size": 8 }
    }, {
      "id": SPELL.HEALING,
      "min": 20,
      "max": 80,
      "probability": 0.25,
      "targetSelf": true
    }, {
      "id": SPELL.INVISIBLE,
      "probability": 0.1,
      "targetSelf": true,
      "properties": { "duration": 20000 }
    }, {
      "id": SPELL.SUMMON_CREATURE,
      "probability": 0.1,
      "properties": { "id": 112 }
    }]
  },
  "loot": [
    {
      "id": 2656,
      "percentage": 2
    },
    {
      "id": 2689,
      "percentage": 11
    },
    {
      "id": 2047,
      "percentage": 15
    },
    {
      "id": 2679,
      "percentage": 20,
      "min": 1,
      "max": 4
    },
    {
      "id": 2124,
      "percentage": 1
    },
    {
      "id": 2792,
      "percentage": 3
    },
    {
      "id": 2167,
      "percentage": 3
    },
    {
      "id": 2148,
      "percentage": 30,
      "min": 1,
      "max": 80
    },
    {
      "id": 2466,
      "percentage": 0.3
    },
    {
      "id": 2600,
      "percentage": 13
    },
    {
      "id": 2178,
      "percentage": 2.5
    },
    {
      "id": 2411,
      "percentage": 10
    },
    {
      "id": 1986,
      "percentage": 0.4
    },
    {
      "id": 2123,
      "percentage": 0.2
    },
    {
      "id": 2436,
      "percentage": 7
    },
    {
      "id": 2146,
      "percentage": 1.4
    },
    {
      "id": 2197,
      "percentage": 0.5
    },
    {
      "id": 2151,
      "percentage": 1.1
    }
  ]
}
;
