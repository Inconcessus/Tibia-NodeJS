import CONFIG from "#config" with { "type": "json" };
import CONST from "#const/constants.json" with { "type": "json" };
import { ROLES } from "#player/roles.js";
import { Position } from "#core/position.js";
import { FluidContainer } from "#items/fluid-container.js";
import { ServerMessagePacket } from "#network/protocol.js";
import { Condition } from "#combat/condition.js";
import { Outfit } from "#player/outfit.js";
import { VOCATION } from "#player/vocation.js";
import { WAYPOINTS } from "../world/waypoints.js";
import { RAID } from "../raids/identifiers.js";

/*
 * data/commands/definitions.js
 * The catalog of chat commands available to staff. Each entry declares the minimum role required
 * to execute the command and the handler that carries it out. The CommandHandler loads this map,
 * enforces the role, and dispatches
 */

export const PREFIX = "/";

const parseInteger = function(string) {

  /*
   * parseInteger
   * Parses a command argument to an integer and returns null when invalid or missing
   */

  let value = Number(string);

  if(!Number.isInteger(value)) {
    return null;
  }

  return value;

}

const getOnlinePlayerFromName = function(player, args, usage) {

  /*
   * getOnlinePlayerFromName
   * Resolves a command argument to an online player by name, sending a cancel message and
   * returning null when the argument is missing or does not identify an online player
   */

  let name = args.join(" ");

  if(name === "") {
    player.sendCancelMessage(usage);
    return null;
  }

  let target = gameServer.world.playerHandler.getPlayerByName(name);

  if(target === null) {
    player.sendCancelMessage("A player with this name is not online.");
    return null;
  }

  return target;

}

const handleCommandBehaviour = function(player, args) {

  /*
   * handleCommandBehaviour
   * Updates the behaviour type of a monster in the world
   */

  let id = parseInteger(args[0]);
  let type = parseInteger(args[1]);

  if(id === null || type === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}behavior <creature id> <type>.`);
  }

  let creature = gameServer.world.creatureHandler.getCreatureFromId(id);

  if(creature === null) {
    return player.sendCancelMessage("A creature with this identifier does not exist.");
  }

  // Only monsters accept a behaviour type: NPC behaviour is managed by their conversations
  if(creature.getType() !== CONST.TYPES.MONSTER) {
    return player.sendCancelMessage("This creature is not a monster.");
  }

  return creature.behaviourHandler.setBehaviourType(type);

}

const handleCommandBring = function(player, args) {

  /*
   * handleCommandBring
   * Teleports an online player to the position of the player itself
   */

  let target = getOnlinePlayerFromName(player, args, `Usage: ${PREFIX}bring <player name>.`);

  if(target === null) {
    return;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(target, player.getPosition())) {
    return player.sendCancelMessage("You cannot bring this player to your position.");
  }

}

const handleCommandBroadcast = function(player, args) {

  /*
   * handleCommandBroadcast
   * Broadcasts a message to all of the players in the world
   */

  let message = args.join(" ");

  if(message === "") {
    return player.sendCancelMessage(`Usage: ${PREFIX}broadcast <message>.`);
  }

  return gameServer.world.broadcastPacket(new ServerMessagePacket(message));

}

const handleCommandCondition = function(player, args) {

  /*
   * handleCommandCondition
   * Applies a condition with an outfit property to the player itself
   */

  let cid = parseInteger(args[0]);
  let outfitId = parseInteger(args[1]);

  if(cid === null || outfitId === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}condition <condition id> <outfit id>.`);
  }

  let properties = new Object({
    "outfit": new Outfit({"id": outfitId, "details": null})
  });

  return player.addCondition(new Condition(cid, 10, 1000, properties));

}

const handleCommandDie = function(player) {

  /*
   * handleCommandDie
   * Kills the player itself
   */

  return player.die();

}

const handleCommandDown = function(player) {

  /*
   * handleCommandDown
   * Teleports the player itself one floor down
   */

  if(!gameServer.world.creatureHandler.teleportCreature(player, player.getPosition().down())) {
    return player.sendCancelMessage("You cannot go down from here.");
  }

}

const handleCommandEffect = function(player, args) {

  /*
   * handleCommandEffect
   * Sends a magic effect to the position of the player
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}effect <effect id>.`);
  }

  return gameServer.world.sendMagicEffect(player.getPosition(), id);

}

const handleCommandExperience = function(player, args) {

  /*
   * handleCommandExperience
   * Adds an amount of experience points to the player itself
   */

  let amount = parseInteger(args[0]);

  if(amount === null || amount <= 0) {
    return player.sendCancelMessage(`Usage: ${PREFIX}exp <positive amount>.`);
  }

  player.addExperience(amount, null);
  player.setHealth(player.getHealthMax());
  player.setMana(player.getManaMax());

  return;

}

const handleCommandForward = function(player, args) {

  /*
   * handleCommandForward
   * Teleports the player itself a number of tiles in the direction it is facing
   */

  let tiles = parseInteger(args[0]);

  if(tiles === null || tiles <= 0) {
    return player.sendCancelMessage(`Usage: ${PREFIX}forward <positive number of tiles>.`);
  }

  let position = player.getPosition();

  // Stepping tile by tile leaves the offset of a direction where it is already written
  for(let tile = 0; tile < tiles; tile++) {
    position = position.getPositionFromDirection(player.getDirection());
  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, position)) {
    return player.sendCancelMessage("You cannot move forward that far.");
  }

}

const handleCommandLevel = function(player, args) {

  /*
   * handleCommandLevel
   * Sets the experience level of the player itself
   */

  let level = parseInteger(args[0]);

  if(level === null || level <= 0) {
    return player.sendCancelMessage(`Usage: ${PREFIX}level <positive level>.`);
  }

  let experience = player.skills.getExperience(level);

  player.skills.setSkillValue(CONST.SKILLS.EXPERIENCE, experience);
  player.setLevel(level);
  player.writeMaximumProperties();
  player.setHealth(player.getHealthMax());

  return player.setMana(player.getManaMax());

}

const handleCommandGuildhall = function(player, args) {

  /*
   * handleCommandGuildhall
   * Assigns the guildhall with the given identifier to the player itself
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}guildhall <house id>.`);
  }

  return gameServer.world.houseSystem.setGuildhallOwner(id, player.getCharacterId());

}

const handleCommandHealth = function(player, args) {

  /*
   * handleCommandHealth
   * Sets the health of the player itself
   */

  let value = parseInteger(args[0]);

  if(value === null || value < 0) {
    return player.sendCancelMessage(`Usage: ${PREFIX}health <positive value>.`);
  }

  return player.setHealth(value);

}

const handleCommandHouse = function(player, args) {

  /*
   * handleCommandHouse
   * Assigns the house with the given identifier to the player itself
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}house <house id>.`);
  }

  return gameServer.world.houseSystem.setHouseOwner(id, player.getCharacterId());

}

const handleCommandItem = function(player, args) {

  /*
   * handleCommandItem
   * Creates an item with an optional count, adding pickupable items to the player's inventory and
   * placing everything else on the floor
   */

  let id = parseInteger(args[0]);
  let count = parseInteger(args[1]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}item <item id> <count>.`);
  }

  let thing = gameServer.database.createThing(id);

  if(thing === null) {
    return player.sendCancelMessage("An item with this identifier does not exist.");
  }

  // The count is optional, only meaningful for stackable items, and clamped to a valid stack count
  if(count !== null && (thing.isStackable() || thing instanceof FluidContainer)) {
    thing.setCount(count.clamp(1, CONFIG.WORLD.MAXIMUM_STACK_COUNT));
  }

  // Items that cannot be picked up do not belong in a container: create them on the player's tile
  if(!thing.isPickupable()) {
    if(!gameServer.world.addThing(player.getPosition(), thing)) {
      return player.sendCancelMessage("The item cannot be created here.");
    }

    return;
  }

  // Add straight to the inventory: never fall back to dropping the item on the floor
  if(!player.equipment.addToInventory(thing)) {
    return player.sendCancelMessage("There is not enough room in your backpack.");
  }

}

const handleCommandKick = function(player, args) {

  /*
   * handleCommandKick
   * Disconnects an online player from the game world
   */

  let target = getOnlinePlayerFromName(player, args, `Usage: ${PREFIX}kick <player name>.`);

  if(target === null) {
    return;
  }

  return target.disconnect();

}

const handleCommandKill = function(player, args) {

  /*
   * handleCommandKill
   * Deals an online player its maximum health in damage by name, keeping attack reporting and
   * immediate death inside the regular health flow
   */

  let target = getOnlinePlayerFromName(player, args, `Usage: ${PREFIX}kill <player name>.`);

  if(target === null) {
    return;
  }

  let damage = target.getHealthMax();

  // Tell the target who dealt the lethal damage before the health update and death close are flushed
  gameServer.world.combatHandler.reportDamage(player, target, damage);

  return target.decreaseHealth(player, damage);

}

const handleCommandLogout = function(player) {

  /*
   * handleCommandLogout
   * Disconnects the player itself from the game world
   */

  return player.disconnect();

}

const handleCommandMana = function(player, args) {

  /*
   * handleCommandMana
   * Sets the mana of the player itself
   */

  let value = parseInteger(args[0]);

  if(value === null || value < 0) {
    return player.sendCancelMessage(`Usage: ${PREFIX}mana <positive value>.`);
  }

  return player.setMana(value);

}

const handleCommandNPC = function(player, args) {

  /*
   * handleCommandNPC
   * Spawns the NPC with the given identifier at the position of the player
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}npc <npc id>.`);
  }

  let npc = gameServer.database.getNPC(id);

  if(npc === null) {
    return player.sendCancelMessage("An NPC with this identifier does not exist.");
  }

  return gameServer.world.creatureHandler.spawnNPC(npc, player.getPosition());

}

const handleCommandPath = function(player, args) {

  /*
   * handleCommandPath
   * Visualizes pathfinding from the player to a relative position with magic effects
   */

  let dx = parseInteger(args[0]);
  let dy = parseInteger(args[1]);

  if(dx === null || dy === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}path <dx> <dy>.`);
  }

  let from = player.getPosition();
  let to = from.add(new Position(dx, dy, 0));
  let path = gameServer.world.findPath(player, from, to, 1);

  if(path.length === 0) {
    return player.sendCancelMessage("No path to this position exists.");
  }

  path.forEach(function(tile) {
    gameServer.world.sendMagicEffect(tile.getPosition(), CONST.EFFECT.MAGIC.TELEPORT);
  });

}

const handleCommandRemove = function(player, args) {

  /*
   * handleCommandRemove
   * Removes the creature with the given identifier from the world
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}remove <creature id>.`);
  }

  let creature = gameServer.world.creatureHandler.getCreatureFromId(id);

  if(creature === null) {
    return player.sendCancelMessage("A creature with this identifier does not exist.");
  }

  // Players remain connected through their socket and must be disconnected instead
  if(creature.getType() === CONST.TYPES.PLAYER) {
    return player.sendCancelMessage("Players cannot be removed from the world.");
  }

  return gameServer.world.creatureHandler.removeCreatureFromWorld(creature);

}

const handleCommandSkill = function(player, args) {

  /*
   * handleCommandSkill
   * Adds an amount of points to a skill of the player itself
   */

  let id = parseInteger(args[0]);
  let value = parseInteger(args[1]);

  if(id === null || value === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}skill <skill id> <value>.`);
  }

  // Set to the requested level
  return player.skills.set(id, player.skills.getSkillValueForLevel(id, value));

}

const handleCommandSpawn = function(player, args) {

  /*
   * handleCommandSpawn
   * Spawns the monster with the given identifier at the position of the player
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}spawn <monster id>.`);
  }

  if(gameServer.database.getMonster(id) === null) {
    return player.sendCancelMessage("A monster with this identifier does not exist.");
  }

  return gameServer.world.creatureHandler.spawnMonster(id, player.getPosition());

}

const handleCommandSummon = function(player, args) {

  /*
   * handleCommandSummon
   * Summons the monster with the given identifier for the player itself
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}summon <monster id>.`);
  }

  return gameServer.world.creatureHandler.summonCreature(player, id);

}

const handleCommandTeleport = function(player, args) {

  /*
   * handleCommandTeleport
   * Teleports the player itself to the given world position
   */

  // Accept "x y z" as well as comma-separated "x,y,z" or "x, y, z"
  let coordinates = args.join(" ").split(/[\s,]+/).filter(part => part !== "");

  let x = parseInteger(coordinates[0]);
  let y = parseInteger(coordinates[1]);
  let z = parseInteger(coordinates[2]);

  if(x === null || y === null || z === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}teleport <x> <y> <z>.`);
  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, new Position(x, y, z))) {
    return player.sendCancelMessage("You cannot teleport to this position.");
  }

}

const handleCommandUnhouse = function(player, args) {

  /*
   * handleCommandUnhouse
   * Removes the owner from the house with the given identifier
   */

  let id = parseInteger(args[0]);

  if(id === null) {
    return player.sendCancelMessage(`Usage: ${PREFIX}unhouse <house id>.`);
  }

  return gameServer.world.houseSystem.removeHouseOwner(id);

}

const handleCommandUp = function(player) {

  /*
   * handleCommandUp
   * Teleports the player itself one floor up
   */

  if(!gameServer.world.creatureHandler.teleportCreature(player, player.getPosition().up())) {
    return player.sendCancelMessage("You cannot go up from here.");
  }

}

const handleCommandGoto = function(player, args) {

  /*
   * handleCommandGoto
   * Teleports the player itself to a currently online player
   */

  let target = getOnlinePlayerFromName(player, args, `Usage: ${PREFIX}goto <player name>.`);

  if(target === null) {
    return;
  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, target.getPosition())) {
    return player.sendCancelMessage("You cannot teleport to this player.");
  }

}

const handleCommandVocation = function(player, args) {

  /*
   * handleCommandVocation
   * Sets the vocation of the player itself
   */

  let vocation = parseInteger(args[0]);

  if(vocation === null || !Object.values(VOCATION).includes(vocation)) {
    return player.sendCancelMessage(`Usage: ${PREFIX}vocation <vocation id>.`);
  }

  player.setVocation(vocation);

  return player.sendServerMessage(`You are now a ${player.getVocation().getName()}.`);

}

const handleCommandWaypoint = function(player, args) {

  /*
   * handleCommandWaypoint
   * Teleports the player itself to a configured waypoint
   */

  let waypoint = args.join(" ").toUpperCase().replace(/[-\s]+/g, "_");

  if(waypoint === "") {
    return player.sendCancelMessage(`Usage: ${PREFIX}waypoint <name>.`);
  }

  if(!WAYPOINTS.hasOwnProperty(waypoint)) {
    return player.sendCancelMessage("This waypoint does not exist.");
  }

  if(!gameServer.world.creatureHandler.teleportCreature(player, WAYPOINTS[waypoint])) {
    return player.sendCancelMessage("You cannot teleport to this waypoint.");
  }

}

const getPlaytimeString = function(seconds) {

  /*
   * getPlaytimeString
   * Writes a number of seconds as the hours and minutes a player would say them in
   */

  let hours = Math.floor(seconds / 3600);
  let minutes = Math.floor(seconds / 60) % 60;

  // A character that just arrived has neither
  if(hours === 0 && minutes === 0) {
    return "less than a minute";
  }

  let parts = new Array();

  if(hours > 0) {
    parts.push(`${hours} ${pluralize("hour", hours)}`);
  }

  if(minutes > 0) {
    parts.push(`${minutes} ${pluralize("minute", minutes)}`);
  }

  return parts.join(" and ");

}

const pluralize = function(word, count) {

  /*
   * pluralize
   * Returns the word in the number the count calls for
   */

  if(count === 1) {
    return word;
  }

  return `${word}s`;

}

const handleCommandPlaytime = function(player, args) {

  /*
   * handleCommandPlaytime
   * Tells the player how long their character has been online, in total and this session
   */

  let total = getPlaytimeString(player.getPlaytime());
  let session = getPlaytimeString(player.getSessionPlaytime());

  return player.sendServerMessage(`You have played ${total}, of which ${session} this session.`);

}

const handleCommandRaid = function(player, args) {

  /*
   * handleCommandRaid
   * Triggers a raid by name, running its spawns immediately without touching its schedule
   */

  let name = args.join(" ").toUpperCase().replace(/[-\s]+/g, "_");

  if(name === "") {
    return player.sendCancelMessage(`Usage: ${PREFIX}raid <name>.`);
  }

  if(!RAID.hasOwnProperty(name)) {
    return player.sendCancelMessage("A raid with this name does not exist.");
  }

  let raid = gameServer.world.raidHandler.getRaid(RAID[name]);

  if(raid === null) {
    return player.sendCancelMessage("This raid is not enabled.");
  }

  raid.execute();

  return player.sendServerMessage(`Triggered raid ${name}.`);

}

export default new Map([
  [ "behavior", { "role": ROLES.GOD, "handler": handleCommandBehaviour } ],
  [ "bring", { "role": ROLES.GOD, "handler": handleCommandBring } ],
  [ "broadcast", { "role": ROLES.GOD, "handler": handleCommandBroadcast } ],
  [ "condition", { "role": ROLES.GOD, "handler": handleCommandCondition } ],
  [ "die", { "role": ROLES.GOD, "handler": handleCommandDie } ],
  [ "down", { "role": ROLES.GOD, "handler": handleCommandDown } ],
  [ "effect", { "role": ROLES.GOD, "handler": handleCommandEffect } ],
  [ "exp", { "role": ROLES.GOD, "handler": handleCommandExperience } ],
  [ "forward", { "role": ROLES.GOD, "handler": handleCommandForward } ],
  [ "goto", { "role": ROLES.GOD, "handler": handleCommandGoto } ],
  [ "guildhall", { "role": ROLES.GOD, "handler": handleCommandGuildhall } ],
  [ "health", { "role": ROLES.GOD, "handler": handleCommandHealth } ],
  [ "house", { "role": ROLES.GOD, "handler": handleCommandHouse } ],
  [ "item", { "role": ROLES.GOD, "handler": handleCommandItem } ],
  [ "kick", { "role": ROLES.GOD, "handler": handleCommandKick } ],
  [ "kill", { "role": ROLES.GOD, "handler": handleCommandKill } ],
  [ "level", { "role": ROLES.GOD, "handler": handleCommandLevel } ],
  [ "logout", { "role": ROLES.GOD, "handler": handleCommandLogout } ],
  [ "mana", { "role": ROLES.GOD, "handler": handleCommandMana } ],
  [ "npc", { "role": ROLES.GOD, "handler": handleCommandNPC } ],
  [ "path", { "role": ROLES.GOD, "handler": handleCommandPath } ],
  [ "playtime", { "role": ROLES.NONE, "handler": handleCommandPlaytime } ],
  [ "raid", { "role": ROLES.GOD, "handler": handleCommandRaid } ],
  [ "remove", { "role": ROLES.GOD, "handler": handleCommandRemove } ],
  [ "skill", { "role": ROLES.GOD, "handler": handleCommandSkill } ],
  [ "spawn", { "role": ROLES.GOD, "handler": handleCommandSpawn } ],
  [ "summon", { "role": ROLES.GOD, "handler": handleCommandSummon } ],
  [ "teleport", { "role": ROLES.GOD, "handler": handleCommandTeleport } ],
  [ "unhouse", { "role": ROLES.GOD, "handler": handleCommandUnhouse } ],
  [ "up", { "role": ROLES.GOD, "handler": handleCommandUp } ],
  [ "vocation", { "role": ROLES.GOD, "handler": handleCommandVocation } ],
  [ "waypoint", { "role": ROLES.GOD, "handler": handleCommandWaypoint } ]
]);
