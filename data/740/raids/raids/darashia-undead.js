import { MONSTER } from "#data/monsters/definitions.js";

export default [
  {
    "delay": 1,
    "message": "Sightings of undead, west of Darashia! Imminent invasion is suspected!",
    "spawns": [
      {
        "monster": MONSTER.SKELETON,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 10,
        "min": 12,
        "max": 24
      }
    ]
  },
  {
    "delay": 220,
    "spawns": [
      {
        "monster": MONSTER.SKELETON,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 10,
        "min": 20,
        "max": 30
      },
      {
        "monster": MONSTER.GHOUL,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 6,
        "max": 12
      }
    ]
  },
  {
    "delay": 340,
    "spawns": [
      {
        "monster": MONSTER.SKELETON,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 10,
        "min": 10,
        "max": 20
      },
      {
        "monster": MONSTER.GHOUL,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 10,
        "max": 20
      },
      {
        "monster": MONSTER.CRYPT_SHAMBLER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.VAMPIRE,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 10,
        "min": 1,
        "max": 3
      }
    ]
  },
  {
    "delay": 460,
    "message": "The undead are attacking Darashia!",
    "spawns": [
      {
        "monster": MONSTER.GHOUL,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 16,
        "max": 32
      },
      {
        "monster": MONSTER.CRYPT_SHAMBLER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 12,
        "max": 24
      },
      {
        "monster": MONSTER.DEMON_SKELETON,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 13,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.BEHOLDER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 4,
        "max": 8
      },
      {
        "monster": MONSTER.NECROMANCER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 11,
        "min": 1,
        "max": 2
      },
      {
        "monster": MONSTER.VAMPIRE,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 10,
        "min": 2,
        "max": 6
      }
    ]
  },
  {
    "delay": 580,
    "spawns": [
      {
        "monster": MONSTER.LICH,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 1,
        "max": 2
      },
      {
        "monster": MONSTER.MUMMY,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.VAMPIRE,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 5,
        "max": 10
      },
      {
        "monster": MONSTER.BONEBEAST,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 3,
        "max": 6
      },
      {
        "monster": MONSTER.GHOUL,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 20,
        "min": 9,
        "max": 18
      },
      {
        "monster": MONSTER.CRYPT_SHAMBLER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 10,
        "max": 20
      },
      {
        "monster": MONSTER.DEMON_SKELETON,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 10,
        "max": 20
      },
      {
        "monster": MONSTER.BEHOLDER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 15,
        "min": 6,
        "max": 12
      },
      {
        "monster": MONSTER.NECROMANCER,
        "position": { "x": 33170, "y": 32432, "z": 8 },
        "spread": 12,
        "min": 4,
        "max": 8
      }
    ]
  }
];
