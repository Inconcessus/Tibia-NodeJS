import antidote from "./scripts/antidote.js";
import convinceCreature from "./scripts/convince-creature.js";
import destroyField from "./scripts/destroy-field.js";
import energyBomb from "./scripts/energy-bomb.js";
import energyField from "./scripts/energy-field.js";
import energyWall from "./scripts/energy-wall.js";
import explosion from "./scripts/explosion.js";
import fireBomb from "./scripts/fire-bomb.js";
import fireField from "./scripts/fire-field.js";
import fireWall from "./scripts/fire-wall.js";
import fireball from "./scripts/fireball.js";
import greatFireball from "./scripts/great-fireball.js";
import heavyMagicMissile from "./scripts/heavy-magic-missile.js";
import intenseHealing from "./scripts/intense-healing.js";
import lightMagicMissile from "./scripts/light-magic-missile.js";
import magicWall from "./scripts/magic-wall.js";
import paralyze from "./scripts/paralyze.js";
import poisonBomb from "./scripts/poison-bomb.js";
import poisonField from "./scripts/poison-field.js";
import poisonWall from "./scripts/poison-wall.js";
import suddenDeath from "./scripts/sudden-death.js";
import soulfire from "./scripts/soulfire.js";
import envenom from "./scripts/envenom.js";
import disintegrate from "./scripts/disintegrate.js";
import ultimateHealing from "./scripts/ultimate-healing.js";
import animateDead from "./scripts/animate-dead.js";
import chameleon from "./scripts/chameleon.js";

import { RUNES } from "../items/identifiers.js";

/*
 * The rune item catalog: maps the rune item identifier to the callback that implements its effect
 * and the magic level required to use it. The spell that makes the rune from a blank rune lives in
 * the player casting catalog in data/740/player-spells
 */

export default new Map([
  [ RUNES.LIGHT_MAGIC_MISSILE, {
    "aggressive": true,
    "script": lightMagicMissile,
    "useMagicLevel": 0
  } ],
  [ RUNES.HEAVY_MAGIC_MISSILE, {
    "aggressive": true,
    "script": heavyMagicMissile,
    "useMagicLevel": 1
  } ],
  [ RUNES.SUDDEN_DEATH, {
    "aggressive": true,
    "script": suddenDeath,
    "useMagicLevel": 15
  } ],
  [ RUNES.FIREBALL, {
    "aggressive": true,
    "script": fireball,
    "useMagicLevel": 2
  } ],
  [ RUNES.GREAT_FIREBALL, {
    "aggressive": true,
    "script": greatFireball,
    "useMagicLevel": 4
  } ],
  [ RUNES.EXPLOSION, {
    "aggressive": true,
    "script": explosion,
    "useMagicLevel": 6
  } ],
  [ RUNES.ANTIDOTE, {
    "script": antidote,
    "useMagicLevel": 0
  } ],
  [ RUNES.INTENSE_HEALING, {
    "script": intenseHealing,
    "useMagicLevel": 1
  } ],
  [ RUNES.PARALYZE, {
    "aggressive": true,
    "script": paralyze,
    "useMagicLevel": 18,
    "useMana": 600
  } ],
  [ RUNES.CONVINCE_CREATURE, {
    "aggressive": true,
    "script": convinceCreature,
    "useMagicLevel": 5
  } ],
  [ RUNES.FIRE_FIELD, {
    "aggressive": true,
    "script": fireField,
    "useMagicLevel": 1
  } ],
  [ RUNES.ENERGY_FIELD, {
    "aggressive": true,
    "script": energyField,
    "useMagicLevel": 3
  } ],
  [ RUNES.POISON_FIELD, {
    "aggressive": true,
    "script": poisonField,
    "useMagicLevel": 0
  } ],
  [ RUNES.FIRE_BOMB, {
    "aggressive": true,
    "script": fireBomb,
    "useMagicLevel": 5
  } ],
  [ RUNES.ENERGY_BOMB, {
    "aggressive": true,
    "script": energyBomb,
    "useMagicLevel": 10
  } ],
  [ RUNES.POISON_BOMB, {
    "aggressive": true,
    "script": poisonBomb,
    "useMagicLevel": 4
  } ],
  [ RUNES.FIRE_WALL, {
    "aggressive": true,
    "script": fireWall,
    "useMagicLevel": 6
  } ],
  [ RUNES.ENERGY_WALL, {
    "aggressive": true,
    "script": energyWall,
    "useMagicLevel": 9
  } ],
  [ RUNES.POISON_WALL, {
    "aggressive": true,
    "script": poisonWall,
    "useMagicLevel": 5
  } ],
  [ RUNES.MAGIC_WALL, {
    "script": magicWall,
    "useMagicLevel": 9
  } ],
  [ RUNES.DESTROY_FIELD, {
    "script": destroyField,
    "useMagicLevel": 3
  } ],
  [ RUNES.SOULFIRE, {
    "aggressive": true,
    "script": soulfire,
    "useMagicLevel": 7
  } ],
  [ RUNES.ENVENOM, {
    "aggressive": true,
    "script": envenom,
    "useMagicLevel": 4
  } ],
  [ RUNES.DISINTEGRATE, {
    "script": disintegrate,
    "useMagicLevel": 4
  } ],
  [ RUNES.ULTIMATE_HEALING, {
    "script": ultimateHealing,
    "useMagicLevel": 4
  } ],
  [ RUNES.ANIMATE_DEAD, {
    "script": animateDead,
    "useMagicLevel": 4
  } ],
  [ RUNES.CHAMELEON, {
    "script": chameleon,
    "useMagicLevel": 4
  } ]
]);

export { RUNES };
