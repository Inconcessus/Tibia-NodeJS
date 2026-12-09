import { RAID } from "./identifiers.js";
import { TIME } from "#world/world-clock.js";

import orshabaal from "./raids/orshabaal.js";
import abDendrielBadgers from "./raids/ab-dendriel-badgers.js";
import abDendrielWolves from "./raids/ab-dendriel-wolves.js";
import ankrahmunScarabs from "./raids/ankrahmun-scarabs.js";
import carlinTowerOrcs from "./raids/carlin-tower-orcs.js";
import cormayaDwarves from "./raids/cormaya-dwarves.js";
import darashiaUndead from "./raids/darashia-undead.js";
import darashiaWasps from "./raids/darashia-wasps.js";
import dracoriaDragons from "./raids/dracoria-dragons.js";
import edronSkunks from "./raids/edron-skunks.js";
import foldaYetis from "./raids/folda-yetis.js";
import kazordoonSpiders from "./raids/kazordoon-spiders.js";
import northroadOutlaws from "./raids/northroad-outlaws.js";
import orclandOrcs from "./raids/orcland-orcs.js";
import rookgaardRats from "./raids/rookgaard-rats.js";
import stonehomeGhouls from "./raids/stonehome-ghouls.js";
import thaisCaveRats from "./raids/thais-cave-rats.js";
import thaisLighthouseOrcs from "./raids/thais-lighthouse-orcs.js";
import thaisOrcInvasion from "./raids/thais-orc-invasion.js";
import venoreElfInvasion from "./raids/venore-elf-invasion.js";
import venoreSwampElves from "./raids/venore-swamp-elves.js";

export default new Map([
  [ RAID.ORSHABAAL, {
    "name": "Orshabaal",
    "enabled": true,
    "interval": TIME.YEARLY,
    "waves": orshabaal
  } ],
  [ RAID.AB_DENDRIEL_BADGERS, {
    "name": "Ab'Dendriel Badgers",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": abDendrielBadgers
  } ],
  [ RAID.AB_DENDRIEL_WOLVES, {
    "name": "Ab'Dendriel Wolves",
    "enabled": true,
    "interval": TIME.MONTHLY,
    "waves": abDendrielWolves
  } ],
  [ RAID.ANKRAHMUN_SCARABS, {
    "name": "Ankrahmun Scarabs",
    "enabled": true,
    "interval": 6 * TIME.MONTHLY,
    "waves": ankrahmunScarabs
  } ],
  [ RAID.CARLIN_TOWER_ORCS, {
    "name": "Carlin Tower Orcs",
    "enabled": true,
    "interval": TIME.MONTHLY,
    "waves": carlinTowerOrcs
  } ],
  [ RAID.CORMAYA_DWARVES, {
    "name": "Cormaya Dwarves",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": cormayaDwarves
  } ],
  [ RAID.DARASHIA_UNDEAD, {
    "name": "Darashia Undead",
    "enabled": true,
    "interval": 6 * TIME.MONTHLY,
    "waves": darashiaUndead
  } ],
  [ RAID.DARASHIA_WASPS, {
    "name": "Darashia Wasps",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": darashiaWasps
  } ],
  [ RAID.DRACORIA_DRAGONS, {
    "name": "Dracoria Dragons",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": dracoriaDragons
  } ],
  [ RAID.EDRON_SKUNKS, {
    "name": "Edron Skunks",
    "enabled": true,
    "interval": TIME.MONTHLY,
    "waves": edronSkunks
  } ],
  [ RAID.FOLDA_YETIS, {
    "name": "Folda Yetis",
    "enabled": true,
    "interval": TIME.MONTHLY,
    "waves": foldaYetis
  } ],
  [ RAID.KAZORDOON_SPIDERS, {
    "name": "Kazordoon Spiders",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": kazordoonSpiders
  } ],
  [ RAID.NORTHROAD_OUTLAWS, {
    "name": "Northroad Outlaws",
    "enabled": true,
    "interval": TIME.WEEKLY,
    "waves": northroadOutlaws
  } ],
  [ RAID.ORCLAND_ORCS, {
    "name": "Orcland Orcs",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": orclandOrcs
  } ],
  [ RAID.ROOKGAARD_RATS, {
    "name": "Rookgaard Rats",
    "enabled": true,
    "interval": TIME.DAILY,
    "waves": rookgaardRats
  } ],
  [ RAID.STONEHOME_GHOULS, {
    "name": "Stonehome Ghouls",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": stonehomeGhouls
  } ],
  [ RAID.THAIS_CAVE_RATS, {
    "name": "Thais Cave Rats",
    "enabled": true,
    "interval": TIME.WEEKLY,
    "waves": thaisCaveRats
  } ],
  [ RAID.THAIS_LIGHTHOUSE_ORCS, {
    "name": "Thais Lighthouse Orcs",
    "enabled": true,
    "interval": TIME.WEEKLY,
    "waves": thaisLighthouseOrcs
  } ],
  [ RAID.THAIS_ORC_INVASION, {
    "name": "Thais Orc Invasion",
    "enabled": true,
    "interval": 6 * TIME.MONTHLY,
    "waves": thaisOrcInvasion
  } ],
  [ RAID.VENORE_ELF_INVASION, {
    "name": "Venore Elf Invasion",
    "enabled": true,
    "interval": 6 * TIME.MONTHLY,
    "waves": venoreElfInvasion
  } ],
  [ RAID.VENORE_SWAMP_ELVES, {
    "name": "Venore Swamp Elves",
    "enabled": true,
    "interval": 2 * TIME.WEEKLY,
    "waves": venoreSwampElves
  } ]
]);
