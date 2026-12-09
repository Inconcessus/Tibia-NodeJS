import { SEX } from "#player/sex.js";
import { LOOKTYPES } from "./looktypes.js";

// The catalog of every outfit that a player can wear. Granted outfits are given to all
// players of the matching sex (and premium status when the outfit requires premium):
// the others (e.g., elf, dwarf) are never given and can only be learned in the world
const OUTFITS = new Map([
  [ LOOKTYPES.MALE.CITIZEN, {
    "name": "Citizen",
    "sex": SEX.MALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.HUNTER, {
    "name": "Hunter",
    "sex": SEX.MALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.MAGE, {
    "name": "Mage",
    "sex": SEX.MALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.KNIGHT, {
    "name": "Knight",
    "sex": SEX.MALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.NOBLEMAN, {
    "name": "Nobleman",
    "sex": SEX.MALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.SUMMONER, {
    "name": "Summoner",
    "sex": SEX.MALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.MALE.WARRIOR, {
    "name": "Warrior",
    "sex": SEX.MALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.CITIZEN, {
    "name": "Citizen",
    "sex": SEX.FEMALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.HUNTER, {
    "name": "Hunter",
    "sex": SEX.FEMALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.MAGE, {
    "name": "Mage",
    "sex": SEX.FEMALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.KNIGHT, {
    "name": "Knight",
    "sex": SEX.FEMALE,
    "premium": false,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.NOBLEMAN, {
    "name": "Noblewoman",
    "sex": SEX.FEMALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.SUMMONER, {
    "name": "Summoner",
    "sex": SEX.FEMALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.FEMALE.WARRIOR, {
    "name": "Warrior",
    "sex": SEX.FEMALE,
    "premium": true,
    "granted": true
  } ],
  [ LOOKTYPES.OTHER.ELF, {
    "name": "Elf",    "premium": true,
    "granted": false
  } ],
  [ LOOKTYPES.OTHER.DWARF, {
    "name": "Dwarf",    "premium": true,
    "granted": false
  } ],
  [ LOOKTYPES.OTHER.GAMEMASTER, {
    "name": "Gamemaster",    "premium": true,
    "granted": false
  } ]
]);

export { OUTFITS };
