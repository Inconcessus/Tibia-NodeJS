import CONST from "#const/constants.json" with { "type": "json" };
import CONFIG from "#config" with { "type": "json" };
import { Player } from "../player/player.js";
import { NPC } from "../npc/npc.js";
import { Tile } from "../world/tile.js";
import { HouseTile } from "../systems/house-tile.js";
import { Door } from "../items/door.js";
import { ServerMessagePacket } from "./protocol.js";

const PacketHandler = function() {

  /*
   * Class PacketHandler
   * Handles incoming packets
   */

}

PacketHandler.prototype.handleLogout = function(gameSocket) {

  /*
   * PacketHandler.handleLogout
   * Handles a logout request from the player
   */

  // Block request because the player is still in combat
  if(gameSocket.player.isInCombat()) {
    return gameSocket.player.sendCancelMessage("You cannot logout while in combat.");
  }

  if(gameSocket.player.isInNoLogoutZone()) {
    return gameSocket.player.sendCancelMessage("You may not logout here.");
  }

  // Otherwise feel free to close the gamesocket and clean up
  gameSocket.player.disconnect();

}

PacketHandler.prototype.handleTurn = function(player, direction) {

  /*
   * PacketHandler.handleTurn
   * Handles a request from the player to turn and face a direction
   */

  if(direction === null) {
    return;
  }

  player.setDirection(direction);

}

PacketHandler.prototype.moveItem = function(player, packet) {

  /*
   * PacketHandler.moveItem
   * Handles a request from the player to move a thing from one place to another
   */

  gameServer.world.moveSystem.handleMoveItem(player, packet);

}

PacketHandler.prototype.handleItemLook = function(player, packet) {

  /*
   * PacketHandler.handleItemLook
   * Handles a look event at an item or creature or tile
   */

  if(packet === null) {
    return;
  }

  let { toWhere, toIndex } = packet;

  // Invalid thing supplied
  if(toWhere === null) {
    return;
  }

  // Anything off screen is not there to be looked at; a look reaches across floors, so it is gated
  // by the projected viewport the client actually draws rather than the player's own floor alone
  if(!player.canSeeThingProjected(toWhere)) {
    return;
  }

  let adjacent = player.isBesidesThing(toWhere);
  let los = gameServer.world.hasLineOfSight(player, toWhere);

  // Looking at a creature on the tile
  if(toWhere instanceof Tile) {

    let creature = toWhere.getCreature();

    if(creature !== null) {
      return this.writeLookText(player, creature.getLookText(adjacent, los));
    }

  }

  // Get the item at the requested index
  let thing = toWhere.peekIndex(toIndex);

  // Overwrite with the thing itself
  if(thing === null) {
    return;
  }

  // Looking at house
  if(toWhere instanceof HouseTile) {
    if(thing instanceof Door) {
      return this.writeLookText(player, toWhere.getLookText(player));
    }
  }

  return this.writeLookText(player, thing.getLookText(adjacent, los));

}

PacketHandler.prototype.writeLookText = function(player, lookText) {

  /*
   * PacketHandler.writeLookText
   * Writes the look text of a creature or item to the player
   */

  return player.write(new ServerMessagePacket(lookText, CONST.COLOR.LIGHTGREEN));

}

PacketHandler.prototype.handleContainerClose = function(player, containerId) {

  /*
   * PacketHandler.handleContainerClose
   * Handles an incoming request to close a container
   */

  let container = player.containerManager.getContainerFromId(containerId);

  if(container !== null) {
    return player.containerManager.closeContainer(container);
  }

}

PacketHandler.prototype.handleTargetCreature = function(player, id) {

  /*
   * PacketHandler.handleTargetCreature
   * Handles an incoming creature target packet
   */

  // Cancel target
  if(id === 0) {
    return player.actionHandler.setTarget(null);
  }

  let creature = gameServer.world.creatureHandler.getCreatureFromId(id);

  // No creature found
  if(creature === null) {
    return player.actionHandler.setTarget(null);
  }

  // May not attack from within a protection zone
  if(player.isInProtectionZone()) {
    return player.actionHandler.setTarget(null);
  }

  // Can not target NPCs
  if(creature instanceof NPC) {
    return player.actionHandler.setTarget(null);
  }

  // Can not target creatures that act as fixed objects (e.g., a flamethrower)
  if(creature.isObject()) {
    return player.actionHandler.setTarget(null);
  }

  // PVP is disabled: do not allow targeting of players
  if(!CONFIG.SERVER.PVP.ENABLED) {
    if(creature instanceof Player) {
      return player.actionHandler.setTarget(null);
    }
  }

  // Can see the target
  if(player.canSee(creature.position)) {
    return player.actionHandler.setTarget(creature);
  }

}

PacketHandler.prototype.handlePlayerSay = function(player, packet) {

  /*
   * PacketHandler.handlePlayerSay
   * When player says a message handle it
   */

  if(packet === null) {
    return;
  }

  if(packet.message === null) {
    return;
  }

  // Messages said in any channel are first checked against the spell dictionary
  if(player.spellbook.castWords(packet.message)) {
    return;
  }

  // The channel manager applies the chat policy and routes the message to the channel
  gameServer.world.channelManager.send(player, packet);

}

export { PacketHandler };
