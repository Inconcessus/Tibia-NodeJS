import CONST from "#const/constants.json" with { "type": "json" };
import { BEHAVIOUR } from "#creatures/monster-behaviour.js";

export default {
  "name": "Dog",
  "article": "a",
  "attack": 0,
  "fistFighting": 0,
  "defense": 2,
  "armor": 1,
  "health": 20,
  "healthMax": 20,
  "speed": 124,
  "outfit": {
    "id": 32
  },
  "fluidType": CONST.FLUID.BLOOD,
  "experience": 0,
  "corpse": 2839,
  "canSeeInvisibility": false,
  "behaviour": {
    "fleeAtHealth": 8,
    "targetStrategy": {
      "chance": 0,
      "probabilities": [100, 0, 0, 0]
    },
    "type": BEHAVIOUR.FRIENDLY,
    "voice": {
      "chance": 0.1,
      "interval": 100,
      "texts": [
        "Wuff wuff"
      ]
    }
  },
  "loot": []
}
;
