import { UNIQUE_ID } from "./identifiers.js";

import * as abDendriel from "./definitions/ab-dendriel/ab-dendriel.js";
import * as carlin from "./definitions/carlin/carlin.js";
import * as darashia from "./definitions/darashia/darashia.js";
import * as edron from "./definitions/edron/edron.js";
import * as jakundaf from "./definitions/jakundaf/jakundaf.js";
import * as kazordoon from "./definitions/kazordoon/kazordoon.js";
import * as other from "./definitions/other/other.js";
import * as rookgaard from "./definitions/rookgaard/rookgaard.js";
import * as thais from "./definitions/thais/thais.js";
import * as venore from "./definitions/venore/venore.js";
import ankrahmunAncientTombsQuest from "./definitions/ankrahmun/ancient-tombs/ancient-tombs-quest.js";
import * as ankrahmunScarabBasins from "./definitions/ankrahmun/ancient-tombs/scarab-basins.js";
import * as ankrahmunPharaohChambers from "./definitions/ankrahmun/ancient-tombs/pharaoh-chambers.js";
import ankrahmunArkothepBookcase from "./definitions/ankrahmun/ancient-tombs/arkothep-bookcase.js";
import ankrahmunAshmunrahBookcase from "./definitions/ankrahmun/ancient-tombs/ashmunrah-bookcase.js";
import * as ankrahmunHelmetAltar from "./definitions/ankrahmun/ancient-tombs/helmet-altar.js";
import * as ankrahmunMagicHats from "./definitions/ankrahmun/ancient-tombs/magic-hats.js";
import ankrahmunCobraMarkTile from "./definitions/ankrahmun/ancient-tombs/cobra-mark-tile.js";
import * as ankrahmunPacmanRoom from "./definitions/ankrahmun/pacman-room.js";
import * as ankrahmunSerpentineTower from "./definitions/ankrahmun/serpentine-tower.js";
import * as ankrahmunMysticFlames from "./definitions/ankrahmun/mystic-flames.js";
import ankrahmunTombEntrance from "./definitions/ankrahmun/tomb-entrance.js";
import ankrahmunScarabSand from "./definitions/ankrahmun/scarab-sand.js";
import * as ankrahmunSevenFlames from "./definitions/ankrahmun/ancient-tombs/seven-flames.js";
import * as ankrahmunTombsMusic from "./definitions/ankrahmun/ancient-tombs/tombs-music.js";
import * as ankrahmunLeverTeleporter from "./definitions/ankrahmun/ancient-tombs/lever-teleporter.js";
import * as ankrahmunDipthrahDoors from "./definitions/ankrahmun/ancient-tombs/dipthrah-doors.js";
import * as ankrahmunSixSwitchTeleporter from "./definitions/ankrahmun/ancient-tombs/six-switch-teleporter.js";
import * as ankrahmunThalasTombTeleporter from "./definitions/ankrahmun/ancient-tombs/thalas-tomb-teleporter.js";
import * as ankrahmunTimedSwitch from "./definitions/ankrahmun/ancient-tombs/timed-switch.js";
import * as rookgaardSpikeSwordSecret from "./definitions/rookgaard/spike-sword-secret.js";
import fibulaWell from "./definitions/fibula/well.js";
import fibulaDeeperFibulaQuest from "./definitions/fibula/deeper-fibula-quest.js";
import femurHillsGoblinQuest from "./definitions/femur-hills/goblin-quest.js";
import femurHillsTowerBook from "./definitions/femur-hills/tower-book.js";
import femurHillsTowerGrass from "./definitions/femur-hills/tower-grass.js";
import * as senjaAlawarsVault from "./definitions/senja/alawars-vault-quest.js";

const definitions = new Map([

  // Venore
  // Blood herb
  [ UNIQUE_ID.VENORE_BLOOD_HERB_REWARD, {"on": "use", "callback": venore.bloodHerbQuest } ],

  // Black knight
  [ UNIQUE_ID.VENORE_BLACK_KNIGHT_KEY_REWARD, {"on": "use", "callback": venore.blackKnightQuest } ],
  [ UNIQUE_ID.VENORE_BLACK_KNIGHT_KEY_REWARD_2, {"on": "use", "callback": venore.blackKnightQuest } ],
  [ UNIQUE_ID.VENORE_BLACK_KNIGHT_CROWN_ARMOR_REWARD, {"on": "use", "callback": venore.blackKnightQuest } ],
  [ UNIQUE_ID.VENORE_BLACK_KNIGHT_CROWN_SHIELD_REWARD, {"on": "use", "callback": venore.blackKnightQuest } ],

  // Shadowthorne
  [ UNIQUE_ID.VENORE_TIME_RING_CRYSTAL_BALL_REWARD, {"on": "use", "callback": venore.shadowthorne } ],
  [ UNIQUE_ID.VENORE_TIME_RING_ELVEN_AMULET_REWARD, {"on": "use", "callback": venore.shadowthorne } ],
  [ UNIQUE_ID.VENORE_TIME_RING_REWARD, {"on": "use", "callback": venore.shadowthorne } ],
  [ UNIQUE_ID.VENORE_SHADOWTHORNE_BOW_BACKPACK_REWARD, {"on": "use", "callback": venore.shadowthorne } ],
  [ UNIQUE_ID.VENORE_SHADOWTHORNE_AMMUNITION_BACKPACK_REWARD, {"on": "use", "callback": venore.shadowthorne } ],

  // Orc shaman
  [ UNIQUE_ID.VENORE_ORC_SHAMAN_REWARD, {"on": "use", "callback": venore.orcShamanQuest } ],

  // Wyda's hut key
  [ UNIQUE_ID.VENORE_WYDA_HUT_KEY_REWARD, {"on": "use", "callback": venore.wydaHutKeyQuest } ],
  [ UNIQUE_ID.VENORE_SILVER_BROOCH_QUEST, {"on": "use", "callback": venore.silverBroochQuest } ],

  // Voodoo doll quest: one chest holds a magic light wand, the other the voodoo doll
  [ UNIQUE_ID.VENORE_VOODOO_DOLL_MAGIC_LIGHT_WAND_REWARD, {"on": "use", "callback": venore.voodooDollQuest } ],
  [ UNIQUE_ID.VENORE_VOODOO_DOLL_REWARD, {"on": "use", "callback": venore.voodooDollQuest } ],

  // Amazon camp
  [ UNIQUE_ID.VENORE_AMAZON_CAMP_SKULL_OF_RATHA_REWARD, {"on": "use", "callback": venore.amazonCampQuest } ],
  [ UNIQUE_ID.VENORE_AMAZON_CAMP_DWARVEN_RING_REWARD, {"on": "use", "callback": venore.amazonCampQuest } ],
  [ UNIQUE_ID.VENORE_AMAZON_CAMP_CRYSTAL_NECKLACE_REWARD, {"on": "use", "callback": venore.amazonCampQuest } ],
  [ UNIQUE_ID.VENORE_STALAGMITE_LEVER, {"on": "use", "callback": venore.mechanisms.useStalagmiteLever } ],
  [ UNIQUE_ID.VENORE_BRAZIER_TILE_NORTH, {"on": "enter", "callback": venore.mechanisms.enterBrazierTile } ],
  [ UNIQUE_ID.VENORE_BRAZIER_TILE_SOUTH, {"on": "enter", "callback": venore.mechanisms.enterBrazierTile } ],

  // Depot games: stepping on the tile drops the player to the floor at z - 1
  [ UNIQUE_ID.VENORE_DEPOT_GAMES, {"on": "enter", "callback": venore.depotGamesTeleport } ],

  // Thais
  [ UNIQUE_ID.THAIS_BATTLE_AXE_REWARD, {"on": "use", "callback": thais.battleAxeQuest } ],
  [ UNIQUE_ID.THAIS_LIFE_RING_QUEST, {"on": "use", "callback": thais.lifeRingQuest } ],
  [ UNIQUE_ID.THAIS_CYCLOPS_QUEST, {"on": "use", "callback": thais.cyclopsQuest } ],
  [ UNIQUE_ID.THAIS_THROWING_STAR_QUEST, {"on": "use", "callback": thais.throwingStarQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_DWARVEN_RING_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_ELVEN_AMULET_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_KNIGHT_AXE_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_TOWER_SHIELD_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_WARRIOR_HELMET_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_DEEPER_FIBULA_KEY_REWARD, {"on": "use", "callback": fibulaDeeperFibulaQuest } ],
  [ UNIQUE_ID.THAIS_MAD_MAGE_HAT_REWARD, {"on": "use", "callback": thais.madMageQuest } ],
  [ UNIQUE_ID.THAIS_MAD_MAGE_STONE_SKIN_AMULETS_REWARD, {"on": "use", "callback": thais.madMageQuest } ],
  [ UNIQUE_ID.THAIS_MAD_MAGE_STAR_AMULET_REWARD, {"on": "use", "callback": thais.madMageQuest } ],
  [ UNIQUE_ID.THAIS_MAD_MAGE_ROOM_BOOK_REWARD, {"on": "use", "callback": thais.madMageQuest } ],
  [ UNIQUE_ID.THAIS_NAGINATA_REWARD, {"on": "use", "callback": thais.naginataQuest } ],
  [ UNIQUE_ID.THAIS_NAGINATA_ROCK, {"on": "useWith", "callback": thais.naginataRock } ],
  [ UNIQUE_ID.THAIS_NOBLE_ARMOR_CROWN_HELMET_REWARD, {"on": "use", "callback": thais.nobleArmorQuest } ],
  [ UNIQUE_ID.THAIS_NOBLE_ARMOR_REWARD, {"on": "use", "callback": thais.nobleArmorQuest } ],
  [ UNIQUE_ID.THAIS_SCALE_ARMOR_REWARD, {"on": "use", "callback": thais.scaleArmorQuest } ],

  [ UNIQUE_ID.THAIS_LIGHTHOUSE_BATTLE_HAMMER_REWARD, {"on": "use", "callback": thais.lighthouseQuest.use } ],
  [ UNIQUE_ID.THAIS_LIGHTHOUSE_DARK_SHIELD_REWARD, {"on": "use", "callback": thais.lighthouseQuest.use } ],
  [ UNIQUE_ID.THAIS_STAIR_TRIGGER, {"on": "enter", "callback": thais.lighthouseQuest.enterStairTrigger } ],
  [ UNIQUE_ID.THAIS_TELEPORTER_LEVER, {"on": "use", "callback": thais.lighthouseQuest.useTeleporterLever } ],
  [ UNIQUE_ID.THAIS_BEHOLDER_BRIDGE_LEVER, {"on": "use", "callback": thais.mechanisms.useBridgeLever } ],
  [ UNIQUE_ID.THAIS_NORTH_DUNGEON_LEVER, {"on": "use", "callback": thais.mechanisms.useNorthDungeonLever } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_BRIDGE_LEVER, {"on": "use", "callback": thais.mintwallinBridge } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_DAMAGE_TILE, {"on": "enter", "callback": thais.mintwallinDamageTiles } ],
  [ UNIQUE_ID.THAIS_SIX_RUBIES_REWARD, {"on": "use", "callback": thais.sixRubiesQuest } ],
  [ UNIQUE_ID.THAIS_WALL_RELOCATION_LEVER, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_ANCIENT_TEMPLE_KEY_3610_REWARD, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_SEWER_GRATE_TRIGGER, {"on": "enter", "callback": thais.devilHelmetQuest.enterSewerGrateTrigger } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_SMALL_SAPPHIRES_REWARD, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_HALBERD_REWARD, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_DEVIL_HELMET_REWARD, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_KEY_3620, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_KEY_3650, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_MINTWALLIN_KEY, {"on": "use", "callback": thais.devilHelmetQuest.use } ],
  [ UNIQUE_ID.THAIS_DEAD_HUMAN_SUPPLIES_REWARD, {"on": "use", "callback": thais.deadHumanQuest } ],
  [ UNIQUE_ID.THAIS_MOUNT_STERNUM_TREASURE_REWARD, {"on": "use", "callback": thais.mountSternum } ],
  [ UNIQUE_ID.THAIS_ANCIENT_TEMPLE_KEY_3600_REWARD, {"on": "use", "callback": thais.ancientTemple } ],
  [ UNIQUE_ID.THAIS_ANCIENT_TEMPLE_GARLIC_NECKLACE_REWARD, {"on": "use", "callback": thais.ancientTemple } ],
  [ UNIQUE_ID.THAIS_ANCIENT_TEMPLE_CLUB_RING_REWARD, {"on": "use", "callback": thais.ancientTemple } ],

  // Sorcerer guild
  [ UNIQUE_ID.THAIS_SORCERER_GUILD_GUARD, {"on": "enter", "callback": thais.sorcererGuildGuard } ],

  // Lighthouse trapdoor
  [ UNIQUE_ID.THAIS_LIGHTHOUSE_TRAPDOOR_LEVER, {"on": "use", "callback": thais.lighthouseQuest.useTrapdoorLever } ],

  // Henhouse switches that open and seal the hatches in the platform floor above them
  [ UNIQUE_ID.THAIS_CHICKEN_LADDER_LEVER_NORTH, {"on": "use", "callback": thais.chickenLadder } ],
  [ UNIQUE_ID.THAIS_CHICKEN_LADDER_LEVER_SOUTH, {"on": "use", "callback": thais.chickenLadder } ],

  // Carlin
  [ UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_OBSIDIAN_LANCE_REWARD, {"on": "use", "callback": carlin.griffinShieldQuest } ],
  [ UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_REWARD, {"on": "use", "callback": carlin.griffinShieldQuest } ],
  [ UNIQUE_ID.CARLIN_GRIFFIN_SHIELD_DWARVEN_AXE_REWARD, {"on": "use", "callback": carlin.griffinShieldQuest } ],
  [ UNIQUE_ID.CARLIN_CRYSTAL_WAND_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_CRYSTAL_WAND_SD_RUNES_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_DEMONA_STEALTH_RING_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_DEMONA_ENERGY_RING_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_DEMONA_PURPLE_TOME_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_DEMONA_TIBIA_MAP_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_DEMONA_FIELDS_OF_GLORY_MAP_REWARD, {"on": "use", "callback": carlin.demona } ],
  [ UNIQUE_ID.CARLIN_FANFARE_BONE_KEY_REWARD, {"on": "use", "callback": carlin.fanfare } ],
  [ UNIQUE_ID.CARLIN_FANFARE_REWARD, {"on": "use", "callback": carlin.fanfare } ],
  [ UNIQUE_ID.CARLIN_MAZE_LEVER, {"on": "use", "callback": carlin.mazeLever } ],
  [ UNIQUE_ID.CARLIN_MAZE_FIELD_TRAP_LEVER, {"on": "use", "callback": carlin.mazeFieldTrap } ],

  // Banshee quest handlers
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_LEVER_NORTH, {"on": "use", "callback": carlin.banshee.wallLevers.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_LEVER_SOUTH, {"on": "use", "callback": carlin.banshee.wallLevers.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_ENTRANCE_LEVER, {"on": "use", "callback": carlin.banshee.wallLevers.useEntranceLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_FUGIO_CORPSE_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_HIDDEN_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.hiddenSeal.enter } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_1, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_2, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_3, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_4, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_5, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_LEVER_6, {"on": "use", "callback": carlin.banshee.logicSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_LOGIC_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.logicSeal.enter } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TRUE_PATH_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.truePathSeal.enterFlame } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_SACRIFICE_TILE, {"on": "add", "callback": carlin.banshee.sacrificeSeal.add } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_STONE_SKIN_AMULETS_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TOWER_SHIELD_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_GIANT_SWORD_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_STEALTH_RING_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_PLATINUM_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_BOOTS_OF_HASTE_REWARD, {"on": "use", "callback": carlin.banshee.rewards.use } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_SACRIFICE_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.sacrificeSeal.enter } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_1, {"on": "use", "callback": carlin.banshee.demonrageSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_2, {"on": "use", "callback": carlin.banshee.demonrageSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_3, {"on": "use", "callback": carlin.banshee.demonrageSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_4, {"on": "use", "callback": carlin.banshee.demonrageSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_LEVER_5, {"on": "use", "callback": carlin.banshee.demonrageSeal.useLever } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.demonrageSeal.enterFlame } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_PLAGUE_SEAL_FLAME, {"on": "enter", "callback": carlin.banshee.plagueSeal.enterFlame } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TRUE_PATH_FIRST_TILE, {"on": "enter", "callback": carlin.banshee.truePathSeal.enterFirstTile } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TRUE_PATH_CORRECT_TILE, {"on": "enter", "callback": carlin.banshee.truePathSeal.enterCorrectTile } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TRUE_PATH_REJECTING_TILE, {"on": "enter", "callback": carlin.banshee.truePathSeal.enterRejectingTile } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_DEMONRAGE_WARLOCK_TILE, {"on": "enter", "callback": carlin.banshee.demonrageSeal.enterWarlockTile } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_PLAGUE_PEARL_TILE, {"on": "teleport", "callback": carlin.banshee.plagueSeal.enterPearlTile } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_BARRIER_NORTH, [
    {"on": "enter", "callback": carlin.banshee.corridorBarrier.enter },
    {"on": "add", "callback": carlin.banshee.corridorBarrier.add }
  ]],
  [ UNIQUE_ID.CARLIN_BANSHEE_BARRIER_SOUTH, [
    {"on": "enter", "callback": carlin.banshee.corridorBarrier.enter },
    {"on": "add", "callback": carlin.banshee.corridorBarrier.add }
  ]],
  [ UNIQUE_ID.CARLIN_BANSHEE_TUNNEL_NORTH_TILE, {"on": "enter", "callback": carlin.banshee.tunnelHoles.enter } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_TUNNEL_SOUTH_TILE, {"on": "enter", "callback": carlin.banshee.tunnelHoles.enter } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_RESET_NORTH, {"on": "enter", "callback": carlin.banshee.wallLevers.enterWallReset } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_WALL_RESET_SOUTH, {"on": "enter", "callback": carlin.banshee.wallLevers.enterWallReset } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_ENTRANCE_PLATE, {"on": "enter", "callback": carlin.banshee.wallLevers.enterEntrancePlate } ],
  [ UNIQUE_ID.CARLIN_BANSHEE_STATUE_PLATE, {"on": "enter", "callback": carlin.banshee.statuePlate.enter } ],

  // Family brooch
  [ UNIQUE_ID.CARLIN_FAMILY_BROOCH_REWARD, {"on": "use", "callback": carlin.whiteRaven.familyBroochQuest } ],

  // The trespass tile inside the White Raven Monastery's restricted chambers
  [ UNIQUE_ID.CARLIN_WHITE_RAVEN_INTRUSION_TILE, {"on": "enter", "callback": carlin.whiteRaven.intrusion } ],

  // The tile that opens the catacombs below the White Raven Monastery
  [ UNIQUE_ID.CARLIN_WHITE_RAVEN_CATACOMBS_TILE, {"on": "enter", "callback": carlin.whiteRaven.catacombs } ],

  // The intruder's bag: the stolen key and the caretaker's warning scroll
  [ UNIQUE_ID.CARLIN_WHITE_RAVEN_KEY_BAG_REWARD, {"on": "use", "callback": carlin.whiteRaven.bag } ],

  // Ab'dendriel
  // Elvenbane
  [ UNIQUE_ID.AB_DENDRIEL_ELVENBANE_TREASURE_BAG_REWARD, {"on": "use", "callback": abDendriel.elvenbaneQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_ELVENBANE_SUPPLY_BAG_REWARD, {"on": "use", "callback": abDendriel.elvenbaneQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_ELVENBANE_DWARVEN_SHIELD_REWARD, {"on": "use", "callback": abDendriel.elvenbaneQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_ELVENBANE_MORNING_STAR_REWARD, {"on": "use", "callback": abDendriel.elvenbaneQuest } ],

  // Orc fortress
  [ UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_FIRE_SWORD_REWARD, {"on": "use", "callback": abDendriel.orcFortressQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_ARMOR_REWARD, {"on": "use", "callback": abDendriel.orcFortressQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_ORC_FORTRESS_KNIGHT_AXE_REWARD, {"on": "use", "callback": abDendriel.orcFortressQuest } ],

  // Draconia
  [ UNIQUE_ID.AB_DENDRIEL_DRACONIA_WALL_LEVER, {"on": "use", "callback": abDendriel.hellgate.draconiaQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONIA_STONE_LEVER, {"on": "use", "callback": abDendriel.hellgate.draconiaQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONIA_WEAPON_BAG_REWARD, {"on": "use", "callback": abDendriel.hellgate.draconiaQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONIA_JEWELRY_BAG_REWARD, {"on": "use", "callback": abDendriel.hellgate.draconiaQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONIA_KEY_3008_REWARD, {"on": "use", "callback": abDendriel.hellgate.draconiaQuest } ],
  [ UNIQUE_ID.AB_DENDRIEL_HELLGATE_WASP_CAVE_LEVER, {"on": "use", "callback": abDendriel.hellgate.waspCaveLever } ],

  // Sacrificial stones outside Dracona: offerings laid on them reappear inside
  [ UNIQUE_ID.AB_DENDRIEL_SACRIFICIAL_STONE_NORTH, {"on": "add", "callback": abDendriel.hellgate.sacrificialStones } ],
  [ UNIQUE_ID.AB_DENDRIEL_SACRIFICIAL_STONE_SOUTH, {"on": "add", "callback": abDendriel.hellgate.sacrificialStones } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRAGONS_CEMETERY_TELEPORTER, {"on": "teleport", "callback": abDendriel.hellgate.dragonsCemeteryTeleporter } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONA_TILE_1, {"on": "enter", "callback": abDendriel.hellgate.draconaTiles.enterDraconaTile1 } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONA_TILE_2, {"on": "enter", "callback": abDendriel.hellgate.draconaTiles.enterDraconaTile2 } ],
  [ UNIQUE_ID.AB_DENDRIEL_DRACONA_SWITCH_TELEPORTER, {"on": "teleport", "callback": abDendriel.hellgate.draconaSwitchTeleporter } ],

  // Placeholder body: any corpse still behind an unfinished quest door hands over a bug-report book
  [ UNIQUE_ID.AB_DENDRIEL_BUG_BODY, {"on": "use", "callback": abDendriel.bugBody } ],

  // A cave spot picked for a white mushroom
  [ UNIQUE_ID.AB_DENDRIEL_MUSHROOM_CAVE, {"on": "use", "callback": abDendriel.mushroomCave } ],

  // Ankrahmun
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_RIGHT_HORN_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_LEFT_HORN_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ORNAMENT_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_GEM_HOLDER_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_DAMAGED_HELMET_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_PIECE_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],
  [ UNIQUE_ID.ANKRAHMUN_ANCIENT_TOMBS_HELMET_ADORNMENT_REWARD, {"on": "use", "callback": ankrahmunAncientTombsQuest } ],

  // Arkothep's bookcase: a verse on the ancient tombs
  [ UNIQUE_ID.ANKRAHMUN_ARKOTHEP_BOOKCASE_REWARD, {"on": "use", "callback": ankrahmunArkothepBookcase } ],

  // Ashmunrah's bookcase: the tale of the forging of the eight helmets
  [ UNIQUE_ID.ANKRAHMUN_ASHMUNRAH_BOOKCASE_REWARD, {"on": "use", "callback": ankrahmunAshmunrahBookcase } ],

  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_MAHRDIS, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_MORGUTHIS, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_RAHEMOS, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_THALAS, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_VASHRESAMUN, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_DIPTHRAH, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_FORCEFIELD_OMRUC, {"on": "teleport", "callback": ankrahmunPharaohChambers.teleport } ],

  // The altar of Ashmunrah
  [ UNIQUE_ID.ANKRAHMUN_HELMET_ALTAR, {"on": "add", "callback": ankrahmunHelmetAltar.add } ],

  // The magician hats and their switches
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_NORTH, {"on": "use", "callback": ankrahmunMagicHats.use } ],
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_MIDDLE, {"on": "use", "callback": ankrahmunMagicHats.use } ],
  [ UNIQUE_ID.ANKRAHMUN_MAGIC_HAT_LEVER_SOUTH, {"on": "use", "callback": ankrahmunMagicHats.use } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_COBRA_MARK_TILE, {"on": "enter", "callback": ankrahmunCobraMarkTile } ],
  [ UNIQUE_ID.ANKRAHMUN_PACMAN_ROOM_PAINTING, {"on": "use", "callback": ankrahmunPacmanRoom.use } ],

  // The pacman room's two edge tiles that wrap a walker across to the opposite side
  [ UNIQUE_ID.ANKRAHMUN_PACMAN_ROOM_WEST_WARP, {"on": "enter", "callback": ankrahmunPacmanRoom.enterWarp } ],
  [ UNIQUE_ID.ANKRAHMUN_PACMAN_ROOM_EAST_WARP, {"on": "enter", "callback": ankrahmunPacmanRoom.enterWarp } ],

  // Serpentine tower: a torch burns away the sealing wall once, and a lever toggles the magic walls
  [ UNIQUE_ID.ANKRAHMUN_SERPENTINE_TOWER_TORCH, {"on": "use", "callback": ankrahmunSerpentineTower.useTorch } ],
  [ UNIQUE_ID.ANKRAHMUN_SERPENTINE_TOWER_LEVER, {"on": "use", "callback": ankrahmunSerpentineTower.useLever } ],
  [ UNIQUE_ID.ANKRAHMUN_SERPENTINE_TOWER_TELEPORTER, {"on": "teleport", "callback": ankrahmunSerpentineTower.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_SERPENTINE_TOWER_PEARL, {"on": "use", "callback": ankrahmunSerpentineTower.usePearl } ],

  // The mystic flames linking the tower top and the cellar beneath it
  [ UNIQUE_ID.ANKRAHMUN_MYSTIC_FLAME_TOWER, [
    {"on": "enter", "callback": ankrahmunMysticFlames.enter },
    {"on": "add", "callback": ankrahmunMysticFlames.add }
  ]],
  [ UNIQUE_ID.ANKRAHMUN_MYSTIC_FLAME_CELLAR, [
    {"on": "enter", "callback": ankrahmunMysticFlames.enter },
    {"on": "add", "callback": ankrahmunMysticFlames.add }
  ]],

  // The sand over each tomb entrance, dug open by a shovel
  [ UNIQUE_ID.ANKRAHMUN_TOMB_ENTRANCE_SAND, {"on": "useWith", "callback": ankrahmunTombEntrance } ],

  // The desert sand where scarabs nest, dug up by a shovel
  [ UNIQUE_ID.ANKRAHMUN_SCARAB_SAND, {"on": "useWith", "callback": ankrahmunScarabSand } ],

  // Tomb exit flames: stepping onto one carries the player back out, pairing with the scarab basins
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_DIPTHRAH, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_RAHEMOS, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_MORGUTHIS, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_VASHRESAMUN, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_THALAS, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_OMRUC, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_MAHRDIS, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_EXIT_ARKOTHEP, {"on": "enter", "callback": ankrahmunScarabBasins.enterExit } ],
  [ UNIQUE_ID.ANKRAHMUN_SEVEN_FLAMES_TILE, {"on": "enter", "callback": ankrahmunSevenFlames.enterFlame } ],
  [ UNIQUE_ID.ANKRAHMUN_SEVEN_FLAMES_TELEPORTER, {"on": "teleport", "callback": ankrahmunSevenFlames.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_MUSIC_ITEM, {"on": "use", "callback": ankrahmunTombsMusic.play } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_MUSIC_EXIT, {"on": "teleport", "callback": ankrahmunTombsMusic.leave } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_LEVER_TELEPORTER, {"on": "teleport", "callback": ankrahmunLeverTeleporter.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_DIPTHRAH_TRUE_TILE, {"on": "enter", "callback": ankrahmunDipthrahDoors.enterTrue } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_DIPTHRAH_FALSE_TILE, {"on": "enter", "callback": ankrahmunDipthrahDoors.enterFalse } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_DIPTHRAH_TELEPORTER, {"on": "teleport", "callback": ankrahmunDipthrahDoors.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMBS_SIX_SWITCH_TELEPORTER, {"on": "teleport", "callback": ankrahmunSixSwitchTeleporter.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_THALAS_TOMB_LEVER_TELEPORTER, {"on": "teleport", "callback": ankrahmunThalasTombTeleporter.teleport } ],
  [ UNIQUE_ID.ANKRAHMUN_TIMED_SWITCH, {"on": "use", "callback": ankrahmunTimedSwitch.use } ],

  // Scarab basins
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_DIPTHRAH, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_RAHEMOS, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_MORGUTHIS, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_VASHRESAMUN, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_THALAS, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_OMRUC, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_MAHRDIS, {"on": "add", "callback": ankrahmunScarabBasins.add } ],
  [ UNIQUE_ID.ANKRAHMUN_TOMB_BASIN_ARKOTHEP, {"on": "add", "callback": ankrahmunScarabBasins.add } ],

  // Darashia
  [ UNIQUE_ID.DARASHIA_GHOSTSHIP_PLATE_ARMOR_REWARD, {"on": "use", "callback": darashia.ghostshipQuest } ],
  [ UNIQUE_ID.DARASHIA_MEDUSA_SHIELD_REWARD, {"on": "use", "callback": darashia.medusaShieldQuest } ],
  [ UNIQUE_ID.DARASHIA_BLACK_PYRAMID_PROTECTION_AMULET_REWARD, {"on": "use", "callback": darashia.blackPyramidQuest } ],
  [ UNIQUE_ID.DARASHIA_BLACK_PYRAMID_STEALTH_RING_REWARD, {"on": "use", "callback": darashia.blackPyramidQuest } ],
  [ UNIQUE_ID.DJINN_WAR_TEAR_FOUNTAIN, {"on": "use", "callback": darashia.djinnWar.useFountain } ],
  [ UNIQUE_ID.DJINN_WAR_MALOR_CHAMBER, {"on": "use", "callback": darashia.djinnWar.useChamber } ],
  [ UNIQUE_ID.DJINN_WAR_GABEL_CHAMBER, {"on": "use", "callback": darashia.djinnWar.useChamber } ],

  // Kazordoon
  [ UNIQUE_ID.KAZORDOON_CRUSADER_HELMET_REWARD, {"on": "use", "callback": kazordoon.crusaderHelmetQuest } ],

  // Paradox tower
  [ UNIQUE_ID.KAZORDOON_PARADOX_DEAD_TREE_KEY, {"on": "use", "callback": kazordoon.paradoxTower.deadTree.use } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_WOODEN_WAND_REWARD, {"on": "use", "callback": kazordoon.paradoxTower.rewards.use } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PHOENIX_EGG_REWARD, {"on": "use", "callback": kazordoon.paradoxTower.rewards.use } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATINUM_REWARD, {"on": "use", "callback": kazordoon.paradoxTower.rewards.use } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_TALON_REWARD, {"on": "use", "callback": kazordoon.paradoxTower.rewards.use } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_SKULL_ALTAR_TILE, {"on": "enter", "callback": kazordoon.paradoxTower.skullAltars.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_TREE_TILE, {"on": "enter", "callback": kazordoon.paradoxTower.treeTile.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_GRASS_TILE, {"on": "enter", "callback": kazordoon.paradoxTower.grassFloor.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_GRASS_RESET_TILE, {"on": "enter", "callback": kazordoon.paradoxTower.grassFloor.reset } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_MIRROR_CONFIRM_LEVER, {"on": "use", "callback": kazordoon.paradoxTower.mirrorFloor.useConfirmLever } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_GHOUL_LEVER, {"on": "use", "callback": kazordoon.paradoxTower.ghoulFloor.useLever } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_GHOUL_PLATE, [
    {"on": "add", "callback": kazordoon.paradoxTower.ghoulFloor.add },
    {"on": "remove", "callback": kazordoon.paradoxTower.ghoulFloor.remove }
  ]],
  [ UNIQUE_ID.KAZORDOON_PARADOX_SACRIFICE_LEVER, {"on": "use", "callback": kazordoon.paradoxTower.sacrificeFloor.useLever } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_CHESS_LEVER, {"on": "use", "callback": kazordoon.paradoxTower.chessFloor.useLever } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_TOWER_EXIT, {"on": "enter", "callback": kazordoon.paradoxTower.towerExit.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_WOODEN_WAND, {"on": "enter", "callback": kazordoon.paradoxTower.treasureRoom.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_PHOENIX_EGG, {"on": "enter", "callback": kazordoon.paradoxTower.treasureRoom.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_PLATINUM, {"on": "enter", "callback": kazordoon.paradoxTower.treasureRoom.enter } ],
  [ UNIQUE_ID.KAZORDOON_PARADOX_PLATE_TALON, {"on": "enter", "callback": kazordoon.paradoxTower.treasureRoom.enter } ],

  [ UNIQUE_ID.KAZORDOON_CIRCLE_ROOM_WAR_HAMMER_REWARD, {"on": "use", "callback": kazordoon.circleRoomQuest } ],
  [ UNIQUE_ID.KAZORDOON_CIRCLE_ROOM_DWARVEN_AXE_REWARD, {"on": "use", "callback": kazordoon.circleRoomQuest } ],
  [ UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3800_REWARD, {"on": "use", "callback": kazordoon.emperorCookiesQuest } ],
  [ UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3801_REWARD, {"on": "use", "callback": kazordoon.emperorCookiesQuest } ],
  [ UNIQUE_ID.KAZORDOON_EMPEROR_COOKIES_KEY_3802_REWARD, {"on": "use", "callback": kazordoon.emperorCookiesQuest } ],
  [ UNIQUE_ID.KAZORDOON_IRON_HAMMER_REWARD, {"on": "use", "callback": kazordoon.ironHammerQuest } ],
  [ UNIQUE_ID.KAZORDOON_STEEL_HELMET_REWARD, {"on": "use", "callback": kazordoon.steelHelmetQuest } ],
  [ UNIQUE_ID.KAZORDOON_STEEL_HELMET_GOLD_REWARD, {"on": "use", "callback": kazordoon.steelHelmetQuest } ],
  [ UNIQUE_ID.KAZORDOON_STEEL_HELMET_STEEL_HELMET_REWARD, {"on": "use", "callback": kazordoon.steelHelmetQuest } ],
  [ UNIQUE_ID.KAZORDOON_STEEL_HELMET_SCROLL_REWARD, {"on": "use", "callback": kazordoon.steelHelmetQuest } ],

  // Throne levers
  [ UNIQUE_ID.KAZORDOON_THRONE_LEVER_1, {"on": "use", "callback": kazordoon.throneLevers.useLever } ],
  [ UNIQUE_ID.KAZORDOON_THRONE_LEVER_2, {"on": "use", "callback": kazordoon.throneLevers.useLever } ],

  // Elevator levers: carry whoever stands on the platform to the far end
  [ UNIQUE_ID.KAZORDOON_ELEVATOR_LEVER_UP, {"on": "use", "callback": kazordoon.elevatorLevers } ],
  [ UNIQUE_ID.KAZORDOON_ELEVATOR_LEVER_DOWN, {"on": "use", "callback": kazordoon.elevatorLevers } ],

  // Troll longsword quest
  [ UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_TREASURE_BAG_REWARD, {"on": "use", "callback": kazordoon.trollLongswordQuest } ],
  [ UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_SUPPLY_BAG_REWARD, {"on": "use", "callback": kazordoon.trollLongswordQuest } ],
  [ UNIQUE_ID.KAZORDOON_TROLL_LONGSWORD_REWARD, {"on": "use", "callback": kazordoon.trollLongswordQuest } ],

  // Jakundaf desert area
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_LEVER, {"on": "use", "callback": jakundaf.desertDungeonsQuest } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_PLATINUM_REWARD, {"on": "use", "callback": jakundaf.desertDungeonsQuest } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEONS_GREEN_BAG_REWARD, {"on": "use", "callback": jakundaf.desertDungeonsQuest } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_KEY_4009, {"on": "use", "callback": jakundaf.desertDungeonKeyQuest } ],

  // A pickaxe breaks through this stone one swing in five
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_ROCK, {"on": "useWith", "callback": jakundaf.desertDungeonRock } ],

  // A crowbar pries this sealed door open, unlocking it for good
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_DOOR, {"on": "useWith", "callback": jakundaf.desertDungeonDoor } ],

  // Standing on this tile hides the library's framework wall; stepping off restores it
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_LIBRARY_TILE, [
    {"on": "enter", "callback": jakundaf.desertDungeonLibrary.enter },
    {"on": "exit", "callback": jakundaf.desertDungeonLibrary.exit }
  ]],

  // One teleport per vocation: the wrong vocation is turned back
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_SORCERER_TELEPORT, {"on": "teleport", "callback": jakundaf.desertDungeonVocationTeleports } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_DRUID_TELEPORT, {"on": "teleport", "callback": jakundaf.desertDungeonVocationTeleports } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_PALADIN_TELEPORT, {"on": "teleport", "callback": jakundaf.desertDungeonVocationTeleports } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_KNIGHT_TELEPORT, {"on": "teleport", "callback": jakundaf.desertDungeonVocationTeleports } ],

  // An empty rock that yields a silver key with action id 4055
  [ UNIQUE_ID.JAKUNDAF_DESERT_QUEST_EMPTY_ROCK, {"on": "use", "callback": jakundaf.desertQuestEmptyRock } ],

  // The panpipe chest: a bag of panpipes, two small amethysts and a power ring
  [ UNIQUE_ID.JAKUNDAF_DESERT_QUEST_PANPIPE, {"on": "use", "callback": jakundaf.desertQuestPanpipe } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_QUEST_KEY_4001, {"on": "use", "callback": jakundaf.desertQuestKey4001 } ],

  // A lever that clears the metal bars blocking the way
  [ UNIQUE_ID.JAKUNDAF_DESERT_QUEST_METAL_BARS, {"on": "use", "callback": jakundaf.desertQuestMetalBars } ],

  // A lever that lays a bridge over the lava pit and takes it away again
  [ UNIQUE_ID.JAKUNDAF_DESERT_DUNGEON_BRIDGE_LEVER, {"on": "use", "callback": jakundaf.desertDungeonBridgeLever } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_LEVER, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_SMITHHAMMER_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_GOLD_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_TALON_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_AMMUNITION_BAG_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_SWORD_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_BACKPACK_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_DREAM_BOOK_REWARD, {"on": "use", "callback": jakundaf.plainsOfHavocQuest } ],

  // Dragon cave: standing on the tile clears the stalagmites walling it off; stepping off restores them
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_DRAGON_CAVE_TILE, [
    {"on": "enter", "callback": jakundaf.plainsOfHavocDragonCaveTile.enter },
    {"on": "exit", "callback": jakundaf.plainsOfHavocDragonCaveTile.exit }
  ]],

  // Dragon cave: the chest that hands over a red bag of jewelry
  [ UNIQUE_ID.JAKUNDAF_PLAINS_OF_HAVOC_DRAGON_CAVE_CHEST, {"on": "use", "callback": jakundaf.plainsOfHavocDragonCaveChest } ],

  // The end of the overgrown path by the Triangle Tower sparkles the first time a player reaches it
  [ UNIQUE_ID.JAKUNDAF_JUNGLE_PATH_TILE, {"on": "enter", "callback": jakundaf.junglePathTile } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_SPIKE_SWORD, {"on": "use", "callback": jakundaf.spikeSwordQuest } ],
  [ UNIQUE_ID.JAKUNDAF_TRIANGLE_TOWER_LEVER, {"on": "use", "callback": jakundaf.triangleTower } ],
  [ UNIQUE_ID.JAKUNDAF_DESERT_TRIANGLE_TOWER, {"on": "use", "callback": jakundaf.triangleTower } ],
  [ UNIQUE_ID.JAKUNDAF_NECROMANT_HOUSE_KEY_3701_REWARD, {"on": "use", "callback": jakundaf.necromantHouse.useKeyReward } ],
  [ UNIQUE_ID.JAKUNDAF_NECROMANT_HOUSE_CORPSE_REWARD, {"on": "use", "callback": jakundaf.necromantHouse.useCorpseReward } ],
  [ UNIQUE_ID.JAKUNDAF_ISLE_OF_MISTS_EMERALDS_REWARD, {"on": "use", "callback": jakundaf.isleOfMistsQuest } ],
  [ UNIQUE_ID.JAKUNDAF_ISLE_OF_MISTS_DRUID_TELEPORTER, {"on": "teleport", "callback": jakundaf.isleOfMistsTeleporter } ],
  [ UNIQUE_ID.JAKUNDAF_CYCLOPS_BOOK_REWARD, {"on": "use", "callback": jakundaf.cyclopsBook } ],
  [ UNIQUE_ID.OUTLAW_CAMP_COPPER_KEY_3301_REWARD, {"on": "use", "callback": jakundaf.outlawCampQuest } ],
  [ UNIQUE_ID.OUTLAW_CAMP_SILVER_KEY_REWARD, {"on": "use", "callback": jakundaf.outlawCampQuest } ],
  [ UNIQUE_ID.OUTLAW_CAMP_COPPER_KEY_3303_REWARD, {"on": "use", "callback": jakundaf.outlawCampQuest } ],
  [ UNIQUE_ID.OUTLAW_CAMP_GOLDEN_KEY_REWARD, {"on": "use", "callback": jakundaf.outlawCampQuest } ],
  [ UNIQUE_ID.OUTLAW_CAMP_OVEN_LEVER, {"on": "use", "callback": jakundaf.outlawCampMechanisms.ovenLever } ],
  [ UNIQUE_ID.OUTLAW_CAMP_POWER_LEVER, {"on": "use", "callback": jakundaf.outlawCampMechanisms.powerLever } ],
  [ UNIQUE_ID.OUTLAW_CAMP_BURN_LEVER, {"on": "use", "callback": jakundaf.outlawCampMechanisms.burnLever } ],
  [ UNIQUE_ID.OUTLAW_CAMP_BRIGHT_SWORD_REWARD, {"on": "use", "callback": jakundaf.outlawCampQuest } ],

  // Rookgaard
  [ UNIQUE_ID.ROOKGAARD_BEAR_ROOM_KEY_REWARD, {"on": "use", "callback": rookgaard.bearRoomQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BEAR_ROOM_CHAIN_ARMOR_REWARD, {"on": "use", "callback": rookgaard.bearRoomQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BEAR_ROOM_BRASS_HELMET_REWARD, {"on": "use", "callback": rookgaard.bearRoomQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BEAR_ROOM_AMMUNITION_REWARD, {"on": "use", "callback": rookgaard.bearRoomQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BEAR_ROOM_LEVER, {"on": "use", "callback": rookgaard.bearRoomQuest } ],
  [ UNIQUE_ID.ROOKGAARD_PRESENT_REWARD, {"on": "use", "callback": rookgaard.presentQuest } ],
  [ UNIQUE_ID.ROOKGAARD_CAPTAIN_IGLUE_SALMON_REWARD, {"on": "use", "callback": rookgaard.captainIglueQuest } ],
  [ UNIQUE_ID.ROOKGAARD_CAPTAIN_IGLUE_LETTER_REWARD, {"on": "use", "callback": rookgaard.captainIglueQuest } ],
  [ UNIQUE_ID.ROOKGAARD_COMBAT_KNIFE_REWARD, {"on": "use", "callback": rookgaard.combatKnifeQuest } ],
  [ UNIQUE_ID.ROOKGAARD_DOUBLET_REWARD, {"on": "use", "callback": rookgaard.doubletQuest } ],
  [ UNIQUE_ID.ROOKGAARD_GOBLIN_TEMPLE_SNOWBALL_REWARD, {"on": "use", "callback": rookgaard.goblinTempleQuest } ],
  [ UNIQUE_ID.ROOKGAARD_GOBLIN_TEMPLE_BAG_REWARD, {"on": "use", "callback": rookgaard.goblinTempleQuest } ],

  // Katana
  [ UNIQUE_ID.ROOKGAARD_KATANA_LEVER, {"on": "use", "callback": rookgaard.katanaQuest } ],
  [ UNIQUE_ID.ROOKGAARD_KATANA_VIKING_HELMET_REWARD, {"on": "use", "callback": rookgaard.katanaQuest } ],
  [ UNIQUE_ID.ROOKGAARD_KATANA_REWARD, {"on": "use", "callback": rookgaard.katanaQuest } ],
  [ UNIQUE_ID.ROOKGAARD_KATANA_KEY_REWARD, {"on": "use", "callback": rookgaard.katanaQuest } ],

  [ UNIQUE_ID.ROOKGAARD_RAPIER_REWARD, {"on": "use", "callback": rookgaard.rapierQuest } ],
  [ UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_CARLIN_SWORD_REWARD, {"on": "use", "callback": rookgaard.minotaurHellQuest } ],
  [ UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_FISHING_ROD_REWARD, {"on": "use", "callback": rookgaard.minotaurHellQuest } ],
  [ UNIQUE_ID.ROOKGAARD_MINOTAUR_HELL_AMMUNITION_REWARD, {"on": "use", "callback": rookgaard.minotaurHellQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BLACK_BOOK_REWARD, {"on": "use", "callback": rookgaard.blackBookQuest } ],
  [ UNIQUE_ID.ROOKGAARD_HONEY_FLOWER_REWARD, {"on": "use", "callback": rookgaard.honeyFlowerQuest } ],
  [ UNIQUE_ID.ROOKGAARD_DRAGON_CORPSE_REWARD, {"on": "use", "callback": rookgaard.dragonCorpseQuest } ],
  [ UNIQUE_ID.ROOKGAARD_SMALL_AXE_REWARD, {"on": "use", "callback": rookgaard.smallAxeQuest } ],
  [ UNIQUE_ID.ROOKGAARD_TORCH_REWARD, {"on": "use", "callback": rookgaard.torchQuest } ],
  [ UNIQUE_ID.ROOKGAARD_BANANA_REWARD, {"on": "use", "callback": rookgaard.bananaQuest } ],
  [ UNIQUE_ID.ROOKGAARD_SECOND_BANANA_REWARD, {"on": "use", "callback": rookgaard.secondBananaQuest } ],

  // Premium-area boundary
  [ UNIQUE_ID.ROOKGAARD_PREMIUM_GUARD, {"on": "enter", "callback": rookgaard.premiumGuard } ],

  // Level boundary
  [ UNIQUE_ID.ROOKGAARD_LEVEL_GUARD, {"on": "enter", "callback": rookgaard.levelGuard } ],

  // Training rooms
  [ UNIQUE_ID.ROOKGAARD_RAT_CAVE_LEVER, {"on": "use", "callback": rookgaard.ratCaveLever } ],
  [ UNIQUE_ID.ROOKGAARD_WALL_TUTORIAL_LEVER, {"on": "use", "callback": rookgaard.wallTutorialLever } ],
  [ UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_BUG_LEVER, {"on": "use", "callback": rookgaard.combatArena } ],
  [ UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_WOLF_LEVER, {"on": "use", "callback": rookgaard.combatArena } ],
  [ UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_TROLL_LEVER, {"on": "use", "callback": rookgaard.combatArena } ],
  [ UNIQUE_ID.ROOKGAARD_COMBAT_ARENA_SPIDER_LEVER, {"on": "use", "callback": rookgaard.combatArena } ],

  // Spike sword secret
  [ UNIQUE_ID.ROOKGAARD_SPIKE_SWORD_PRIME_TILE, {"on": "enter", "callback": rookgaardSpikeSwordSecret.enterPrime } ],
  [ UNIQUE_ID.ROOKGAARD_SPIKE_SWORD_CLEAR_TILE, {"on": "enter", "callback": rookgaardSpikeSwordSecret.enterClear } ],

  // Edron
  [ UNIQUE_ID.EDRON_BARBARIAN_AXE_REWARD, {"on": "use", "callback": edron.orcCave } ],
  [ UNIQUE_ID.EDRON_BARBARIAN_AXE_LEVER, {"on": "use", "callback": edron.orcCave } ],
  [ UNIQUE_ID.EDRON_ORC_CAVE_DARK_ARMOR_REWARD, {"on": "use", "callback": edron.orcCave } ],
  [ UNIQUE_ID.EDRON_ORC_CAVE_SCIMITAR_REWARD, {"on": "use", "callback": edron.orcCave } ],
  [ UNIQUE_ID.EDRON_ORC_CAVE_PEARLS_GOLD_REWARD, {"on": "use", "callback": edron.orcCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_CLUB_RING_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_RED_GEM_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_SWORD_RING_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_TIME_RING_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_ULTIMATE_HEALING_RUNE_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_WEDDING_RING_REWARD, {"on": "use", "callback": edron.heroCave } ],
  [ UNIQUE_ID.EDRON_HERO_CAVE_DRAGON_NECKLACE_REWARD, {"on": "use", "callback": edron.heroCave } ],

  // Edron orcs poison dagger backpack
  [ UNIQUE_ID.EDRON_ORCS_POISON_DAGGER_REWARD, {"on": "use", "callback": edron.orcsPoisonDaggerQuest } ],

  // Edron mana fluid quest
  [ UNIQUE_ID.EDRON_MANA_FLUID_QUEST, {"on": "use", "callback": edron.manaFluidQuest } ],

  // Edron orc shaman quest
  [ UNIQUE_ID.EDRON_ORC_SHAMAN_QUEST, {"on": "use", "callback": edron.orcShamanQuest } ],

  // Standing on the hidden tile opens a rope spot out of the pit beside it
  [ UNIQUE_ID.EDRON_HIDDEN_ROPE_SPOT_TILE, [
    {"on": "enter", "callback": edron.hiddenRopeSpot.enter },
    {"on": "exit", "callback": edron.hiddenRopeSpot.exit }
  ]],

  // Demon helmet
  [ UNIQUE_ID.EDRON_DEMON_HELMET_WALL_TRIGGER, {"on": "enter", "callback": edron.demonHelmetWallTrigger } ],
  [ UNIQUE_ID.EDRON_DEMON_HELMET_LEVER, {"on": "use", "callback": edron.demonHelmetQuest } ],
  [ UNIQUE_ID.EDRON_DEMON_HELMET_REWARD, {"on": "use", "callback": edron.demonHelmetQuest } ],
  [ UNIQUE_ID.EDRON_DEMON_SHIELD_REWARD, {"on": "use", "callback": edron.demonHelmetQuest } ],
  [ UNIQUE_ID.EDRON_STEEL_BOOTS_REWARD, {"on": "use", "callback": edron.demonHelmetQuest } ],

  // Goblin cave
  [ UNIQUE_ID.EDRON_GOBLIN_STEEL_SHIELD_REWARD, {"on": "use", "callback": edron.goblinQuest } ],
  [ UNIQUE_ID.EDRON_GOBLIN_SILVER_AMULET_REWARD, {"on": "use", "callback": edron.goblinQuest } ],

  // Dragon cave
  [ UNIQUE_ID.EDRON_FIRE_AXE_SUPPLY_BAG_REWARD, {"on": "use", "callback": edron.fireAxeQuest } ],
  [ UNIQUE_ID.EDRON_FIRE_AXE_REWARD, {"on": "use", "callback": edron.fireAxeQuest } ],

  // Annihilator
  [ UNIQUE_ID.EDRON_ANNIHILATOR_LEVER, {"on": "use", "callback": edron.annihilatorQuest } ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_DEMON_ARMOR_REWARD, {"on": "use", "callback": edron.annihilatorQuest } ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_MAGIC_SWORD_REWARD, {"on": "use", "callback": edron.annihilatorQuest } ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_STONECUTTER_AXE_REWARD, {"on": "use", "callback": edron.annihilatorQuest } ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_BEAR_REWARD, {"on": "use", "callback": edron.annihilatorQuest } ],
  [ UNIQUE_ID.EDRON_ANNIHILATOR_EXIT, {"on": "teleport", "callback": edron.annihilatorExit } ],

  // Behemoth quest
  [ UNIQUE_ID.EDRON_BEHEMOTH_LEVER, {"on": "use", "callback": edron.behemothQuest } ],
  [ UNIQUE_ID.EDRON_BEHEMOTH_DEMON_SHIELD_REWARD, {"on": "use", "callback": edron.behemothQuest } ],
  [ UNIQUE_ID.EDRON_BEHEMOTH_GOLDEN_ARMOR_REWARD, {"on": "use", "callback": edron.behemothQuest } ],
  [ UNIQUE_ID.EDRON_BEHEMOTH_GUARDIAN_HALBERD_REWARD, {"on": "use", "callback": edron.behemothQuest } ],
  [ UNIQUE_ID.EDRON_BEHEMOTH_AMULETS_REWARD, {"on": "use", "callback": edron.behemothQuest } ],

  // Troll cave
  [ UNIQUE_ID.EDRON_TROLL_CAVE_BRASS_LEGS_REWARD, {"on": "use", "callback": edron.trollCaveQuest } ],
  [ UNIQUE_ID.EDRON_TROLL_CAVE_GARLIC_NECKLACE_REWARD, {"on": "use", "callback": edron.trollCaveQuest } ],

  // Warlock room
  [ UNIQUE_ID.EDRON_VAMPIRE_SHIELD_DRAGON_LANCE_REWARD, {"on": "use", "callback": edron.vampireShieldQuest } ],
  [ UNIQUE_ID.EDRON_VAMPIRE_SHIELD_REWARD, {"on": "use", "callback": edron.vampireShieldQuest } ],
  [ UNIQUE_ID.EDRON_WARLOCK_ROOM_BAG_REWARD, {"on": "use", "callback": edron.warlockRoomBag } ],

  // Parchment rune
  [ UNIQUE_ID.EDRON_PARCHMENT_ROOM_KEY_6010_COFFIN_REWARD, {"on": "use", "callback": edron.parchmentRoomQuest.use } ],
  [ UNIQUE_ID.PARCHMENT_ROOM_TRAP, {"on": "remove", "callback": edron.parchmentRoomQuest.remove } ],

  // Fibula
  [ UNIQUE_ID.FIBULA_WELL, {"on": "use", "callback": fibulaWell } ],

  // Femur Hills goblin quest
  [ UNIQUE_ID.FEMUR_HILLS_GOBLIN_POWER_RING_REWARD, {"on": "use", "callback": femurHillsGoblinQuest } ],
  [ UNIQUE_ID.FEMUR_HILLS_GOBLIN_BRONZE_AMULET_REWARD, {"on": "use", "callback": femurHillsGoblinQuest } ],
  [ UNIQUE_ID.FEMUR_HILLS_TOWER_BOOK_REWARD, {"on": "use", "callback": femurHillsTowerBook } ],
  [ UNIQUE_ID.FEMUR_HILLS_TOWER_GRASS, {"on": "enter", "callback": femurHillsTowerGrass } ],

  // Senja
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_COPPER_KEY_4501_REWARD, {"on": "use", "callback": senjaAlawarsVault.use } ],
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_COPPER_KEY_4503_REWARD, {"on": "use", "callback": senjaAlawarsVault.use } ],
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_BAG_REWARD, {"on": "use", "callback": senjaAlawarsVault.use } ],
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_BROADSWORD_REWARD, {"on": "use", "callback": senjaAlawarsVault.use } ],
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_WHITE_PEARLS_REWARD, {"on": "use", "callback": senjaAlawarsVault.use } ],
  [ UNIQUE_ID.SENJA_ALAWARS_VAULT_LEVER, {"on": "use", "callback": senjaAlawarsVault.useLever } ],

  // City teleporters
  [ UNIQUE_ID.CITY_TELEPORTER, {"on": "teleport", "callback": other.cityTeleporter } ],

  // Depot switch tiles: stepping up to a locker reports how full the depot is
  [ UNIQUE_ID.DEPOT_TILE, {"on": "enter", "callback": other.depotTile } ],

  // The jammed mailbox on Folda: a crowbar frees its flap, and it refuses mail until it is freed
  [ UNIQUE_ID.POSTMAN_FOLDA_MAILBOX, [
    {"on": "useWith", "callback": other.postman.fixFoldaMailbox },
    {"on": "use", "callback": other.postman.useFoldaMailbox }
  ]],

  // The chest in Kevin's back room that holds Dermot's present for whoever he sent to deliver it
  [ UNIQUE_ID.POSTMAN_DERMOT_PRESENT_CHEST, {"on": "use", "callback": other.postman.dermotPresentChest } ],

  // Waldo's remains under the trolls' mountain, which give up his posthorn to the searcher
  [ UNIQUE_ID.POSTMAN_WALDO_CORPSE, {"on": "use", "callback": other.postman.waldoCorpse } ],

  // The chest in Kevin's back room that holds Santa's letterbag for whoever he sent to deliver it
  [ UNIQUE_ID.POSTMAN_SANTA_LETTERS_CHEST, {"on": "use", "callback": other.postman.santaLettersChest } ],

  // Santa's mailbox on Vega: the letterbag used on it ends the errand
  [ UNIQUE_ID.POSTMAN_SANTA_MAILBOX, {"on": "useWith", "callback": other.postman.deliverSantaLetters } ],

  // Traps that spring when the tile they lie on is stepped on
  [ UNIQUE_ID.SPIKE_TRAP, {"on": "enter", "callback": other.spikeTrap } ],

  // GM Island: a switch that jolts the electric chair beside it with energy
  [ UNIQUE_ID.GM_ISLAND_ELECTRIC_CHAIR_LEVER, {"on": "use", "callback": other.gmIslandElectricChair } ],

  // GM Island: a mailbox that delivers what staff post in it to every character
  [ UNIQUE_ID.GM_ISLAND_BROADCAST_MAILBOX, {"on": "mail", "callback": other.gmIslandBroadcastMailbox } ],

  // A hollow dead tree that opens as a container holding three crates
  [ UNIQUE_ID.CRATE_TREE, {"on": "use", "callback": other.crateTree } ]

]);

export default definitions;
