import { CharacterMessage } from "../chat/message-character.js";
import { Monster } from "../entities/monster.js";
import { Creature } from "../entities/creature.js";

const PacketHandler = function() {

  /*
   * Class PacketHandler
   * Containers handler functions for all incoming network packets from the gameserver
   */

}

PacketHandler.prototype.handleChangeEquipment = function(packet) {

  /*
   * PacketHandler.handleChangeEquipment
   * Handles a packet that updates the items the player has equipped
   */

  gameClient.player.equipment.setItems(packet);

  // Hotkeys may reach a different set of items
  gameClient.interface.hotkeyBar.render();

}

PacketHandler.prototype.handleTradePacket = function(packet) {

  /*
   * PacketHandler.handleTradePacket
   * Handles a packet that opens the trade modal
   */

  gameClient.interface.modalManager.open("trade-modal");

}

PacketHandler.prototype.handleTradeAcceptPacket = function(packet) {

  /*
   * PacketHandler.handleTradeAcceptPacket
   * Handles a packet that a party accepted or modified the trade
   */

  gameClient.player.containerSystem.getContainer(packet.cid).accepted = packet.accepted;

  if(!packet.accepted) {
    return gameClient.interface.notificationManager.setCancelMessage("The trade was modified.");
  }

  switch(packet.cid) {
    case CONST.CONTAINER.OFFER: return gameClient.interface.notificationManager.setCancelMessage(`The other player accepted the trade.`);
    case CONST.CONTAINER.TRADE: return gameClient.interface.notificationManager.setCancelMessage("You accepted the trade.");
  }


}

PacketHandler.prototype.handleTradeCancelPacket = function() {

  /*
   * PacketHandler.handleTradeCancelPacket
   * Handles a packet that the trade was cancelled
   */

  gameClient.player.containerSystem.getContainer(CONST.CONTAINER.OFFER).accepted = false;
  gameClient.player.containerSystem.getContainer(CONST.CONTAINER.TRADE).accepted = false;

  gameClient.interface.notificationManager.setCancelMessage("Trade cancelled.");
  gameClient.interface.modalManager.open("trade-box-modal");

}

PacketHandler.prototype.handleTradeCompletePacket = function() {

  /*
   * PacketHandler.handleTradeCompletePacket
   * Handles a packet that the trade was completed
   */

  gameClient.player.containerSystem.getContainer(CONST.CONTAINER.OFFER).accepted = false;
  gameClient.player.containerSystem.getContainer(CONST.CONTAINER.TRADE).accepted = false;

  gameClient.interface.notificationManager.setCancelMessage("Trade completed.");
  gameClient.interface.modalManager.open("trade-box-modal");

}

PacketHandler.prototype.handlePropertyChange = function(packet) {

  /*
   * PacketHandler.handlePropertyChange
   * Handles an incoming packet that changes a property of a creature
   */

  let creature = gameClient.world.getCreature(packet.guid);

  if(creature === null) {
    return;
  }

  switch(packet.property) {
    case CONST.PROPERTY.CAPACITY: return creature.setCapacity(packet.value);
    case CONST.PROPERTY.CAPACITY_MAX: return creature.setCapacityMax(packet.value);
    case CONST.PROPERTY.HEALTH: return creature.setHealth(packet.value);
    case CONST.PROPERTY.HEALTH_MAX: return creature.setHealthMax(packet.value);
    case CONST.PROPERTY.MANA: return creature.setMana(packet.value);
    case CONST.PROPERTY.MANA_MAX: return creature.setManaMax(packet.value);
    case CONST.PROPERTY.SPEED: return creature.setSpeed(packet.value);
    case CONST.PROPERTY.DIRECTION: return creature.setDirection(packet.value);
    case CONST.PROPERTY.LIGHT: return creature.setLight(packet.value);
  }

}

PacketHandler.prototype.handleWorldTime = function(time) {

  /*
   * PacketHandler.handleWorldTime
   * Handles an incoming packet with the world time by setting the phase offset between client / phase
   */

  gameClient.world.clock.setPhase(time);

}

PacketHandler.prototype.handleSetTarget = function(id) {

  /*
   * PacketHandler.handleSetTarget
   * Handles server-side event that sets the target of the player
   */

  // An identifier of zero means null
  if(id === 0) {
    gameClient.interface.setCancelMessage("Target lost");
    return gameClient.player.setTarget(null);
  }

  // Set the target creature if it exists
  let creature = gameClient.world.getCreature(id);

  if(creature === null) {
    return;
  }

  gameClient.player.setTarget(creature);

}

PacketHandler.prototype.handleConditionPacket = function(packet) {

  /*
   * PacketHandler.handleConditionPacket
   * Handles an incoming change to a condition
   */

  let creature = gameClient.world.getCreature(packet.cid);

  if(creature === null) {
    return;
  }

  creature.setConditions(packet.conditions);

}

PacketHandler.prototype.handlePlayerStatistics = function(packet) {

  /*
   * PacketHandler.handlePlayerStatistics
   * Handles a change capacity packet
   */

  // Ignore these packets
  if(gameClient.player === null) {
    return;
  }

  // Update the character state
  gameClient.player.state.capacity = packet.capacity;
  gameClient.player.state.attack = packet.attack;
  gameClient.player.state.armor = packet.armor;
  gameClient.player.state.speed = packet.speed;

}

PacketHandler.prototype.handleOpenChannel = function(packet) {

  /*
   * PacketHandler.handleOpenChannel
   * Handles incoming packet to open a particular global chat channel
   */

  gameClient.interface.channelManager.handleOpenChannel(packet);

}

PacketHandler.prototype.handleSendDistanceEffect = function(packet) {

  /*
   * PacketHandler.handleSendDistanceEffect
   * Handles incoming packet to send a distance effect from a position to a position
   */

  gameClient.renderer.animationSystem.addDistanceAnimation(packet);

}

PacketHandler.prototype.handleCombatEvent = function(packet) {

  /*
   * PacketHandler.handleCombatEvent
   * Handles a combat event (an attack or a heal) and reports it in the console
   */

  let playerId = gameClient.player.getId();
  let sourceCreature = null;

  if(packet.source !== 0) {
    sourceCreature = gameClient.world.getCreature(packet.source);
  }

  let targetCreature = gameClient.world.getCreature(packet.target);

  // Only an attack on the local player outlines the actor; a heal draws no incoming-hit box
  if(!packet.heal && packet.target === playerId) {
    if(sourceCreature !== null) {
      sourceCreature.addBoxAnimation(CONST.COLOR.BLACK);
    }
  }

  return gameClient.interface.channelManager.addCombatMessage(packet, sourceCreature, targetCreature);

}

PacketHandler.prototype.handleSendMagicEffect = function(packet) {

  /*
   * PacketHandler.handleSendMagicEffect
   * Handles incoming packet to send a magic effect to a position
   */

  gameClient.renderer.animationSystem.addPositionAnimation(packet);

}

PacketHandler.prototype.handleTilePacket = function(packet) {

  /*
   * PacketHandler.handleTilePacket
   * Handles incoming packet about a tile
   */

  let tile = gameClient.world.getTileFromWorldPosition(packet.position);

  if(tile === null) {
    return;
  }

  // Overwrite the identifier and items
  tile.id = packet.id;
  tile.items = packet.items;

  // The viewport cache filters out skipped tiles (e.g. id 0) and is otherwise only rebuilt on
  // movement, so refresh it here to show a tile that changed renderability without waiting for a step
  gameClient.world.lattice.updateViewport();

}

PacketHandler.prototype.handleAcceptLogin = function(packet) {

  /*
   * PacketHandler.handleAcceptLogin
   * Accepts the login reqeust and stores a player to memory
   */

  gameClient.handleAcceptLogin(packet);

}

PacketHandler.prototype.handleFriendlist = function(friendlist) {

  /*
   * PacketHandler.handleFriendlist
   * Handles remove friend
   */

  gameClient.player.friendlist.setFriends(friendlist);

}

PacketHandler.prototype.handleCancelMessage = function(packet) {

  /*
   * PacketHandler.handleCancelMessage
   * Wrapper for a cancel message
   */

  gameClient.interface.notificationManager.setCancelMessage(packet);

}

PacketHandler.prototype.handleServerData = function(packet) {

  /*
   * PacketHandler.handleServerData
   * Handles incoming important server data (e.g., version and server tick rate)
   */

  gameClient.setServerData(packet);

}

PacketHandler.prototype.handleEmote = function(packet) {

  /*
   * PacketHandler.handleEmote
   * Handles a packet with an emote that floats above the creature
   */

  let sourceCreature = gameClient.world.getCreature(packet.id);

  if(sourceCreature === null) {
    return;
  }

  gameClient.interface.screenElementManager.createFloatingTextElement(
    packet.message,
    sourceCreature.getPosition(),
    packet.color
  );

}

PacketHandler.prototype.handleChunk = function(chunk) {

  /*
   * PacketHandler.handleChunk
   * Handles incoming sector tiles
   */

  // Add the chunks and sort them by the identifier
  gameClient.world.lattice.setChunk(chunk);

}

PacketHandler.prototype.handleAdvanceLevel = function() {

  /*
   * PacketHandler.handleAdvanceLevel
   * Handles a packet that the player advanced a level
   */

  gameClient.player.advanceLevel();

}

PacketHandler.prototype.handleServerError = function(message) {

  /*
   * PacketHandler.handleServerError
   * Handles a server error by showing it in the connecting floater
   */

  return gameClient.interface.modalManager.open("floater-connecting", message);

}

PacketHandler.prototype.handleServerMessage = function({ message, color }) {

  /*
   * PacketHandler.handleServerMessage
   * Handles an incoming server broadcasted message
   */

  // Server messages are always in red
  gameClient.interface.notificationManager.setServerMessage(message, color);

}

PacketHandler.prototype.handleChangeOutfit = function(packet) {

  /*
   * PacketHandler.handleChangeOutfit
   * Function to handle incoming change outfit packet
   */

  // Fetch the entity by the passed identifier and update its outfit
  let creature = gameClient.world.getCreature(packet.id);

  if(creature === null) {
    return;
  }

  creature.serverSetOutfit(packet.outfit);

}

PacketHandler.prototype.getLiquidText = function(liquidType) {

  /*
   * PacketHandler.getLiquidText
   * Maps the liquid identifier to readable text
   */

  switch(liquidType) {
    case 0:
      return null;
    case 1:
    case 9:
      return "water";
    case 2:
      return "blood";
    case 3:
      return "beer";
    case 4:
    case 12:
      return "slime";
    case 5:
      return "lemonade";
    case 6:
      return "milk";
    case 7:
      return "mana fluid";
    case 10:
      return "health fluid";
    case 11:
      return "oil";
    case 13:
      return "urine";
    case 14:
      return "coconut milk";
    case 15:
      return "wine";
    case 19:
      return "mud";
    case 21:
      return "fruit juice";
    case 26:
      return "lava";
    case 27:
      return "rum";
    default:
      return "unknown substance";
  }

}

PacketHandler.prototype.handleLiquidMessage = function(packet) {

  /*
   * PacketHandler.handleLiquidMessage
   * Handles an incoming liquid message
   */

  let liquid = this.getLiquidText(packet.count);

  if(liquid === null) {
    return "You see an empty %s.".format(packet.name);
  }

  return "You see %s %s of %s.".format(packet.article, packet.name, liquid);

}

PacketHandler.prototype.getItemDescription = function(packet) {

  /*
   * PacketHandler.getItemDescription
   * Returns the item information from a thing
   */

  let thing = new Item(packet.cid);

  if(thing.isFluidContainer() || thing.isSplash()) {
    return this.handleLiquidMessage(packet);
  }

  // Single
  if(packet.count === 0 || packet.count === 1) {
    return "You see %s %s.".format(packet.article, packet.name);
  }

  // Counts, singular and plural
  if(packet.name.slice(-1) === "s") {
    return "You see %s %ses.".format(packet.count, packet.name);
  } else {
    return "You see %s %ss.".format(packet.count, packet.name);
  }

}

PacketHandler.prototype.handleCharacterInformation = function(packet) {

  /*
   * PacketHandler.handleCharacterInformation
   * Handles an incoming server packet with character information
   */

  if(packet.type === CONST.TYPES.PLAYER) {

    let sex = packet.sex === 0 ? "He" : "She";

    // Show a server message
    gameClient.interface.notificationManager.setServerMessage(
      "You see %s. %s is level %s (%s).".format(packet.name, sex, packet.level, packet.cid),
      CONST.COLOR.LIGHTGREEN
    );

    // Add to the console in lightgreen
    gameClient.interface.channelManager.addConsoleMessage(
      "You see %s. %s is level %s.".format(packet.name, sex, packet.level),
      CONST.COLOR.LIGHTGREEN
    );

  } else if(packet.type === CONST.TYPES.MONSTER) {

    gameClient.interface.notificationManager.setServerMessage(
      "You see a %s (%s).".format(packet.name, packet.cid),
      CONST.COLOR.LIGHTGREEN
    );

  }

}

PacketHandler.prototype.handleEntityRemove = function(id) {

  /*
   * PacketHandler.handleEntityRemove
   * Handles incoming remove entity packet and deletes reference
   */

  let creature = gameClient.world.getCreature(id);

  if(creature === null) {
    return
  }

  // Never dereference self
  if(gameClient.player === creature) {
    return;
  }

  gameClient.world.removeCreature(creature);

}

PacketHandler.prototype.handlePlayerStatus = function({ name, online }) {

  /*
   * PacketHandler.handlePlayerStatus
   * Handles a packet with the online status of a friend
   */

  gameClient.player.friendlist.setOnlineStatus(name, online);

  if(online) {
    gameClient.interface.notificationManager.setCancelMessage(`${name} has logged in.`);
  } else {
    gameClient.interface.notificationManager.setCancelMessage(`${name} has logged out.`);
  }

}

PacketHandler.prototype.handleSkillPacket = function(packet) {

  /*
   * PacketHandler.handleSkillPacket
   * Handles a packet that updates the skills of the player
   */

  gameClient.player.skills.setSkills(packet);

}

PacketHandler.prototype.handleSkill = function(packet) {

  /*
   * PacketHandler.handleSkill
   * Handles a packet that updates a single skill of the player
   */

  gameClient.player.skills.setSkill(packet.type, packet.value, packet.percentage);

}

PacketHandler.prototype.handleExperience = function(packet) {

  /*
   * PacketHandler.handleExperience
   * Updates the experience total and logs the gain to the console channel
   */

  gameClient.player.skills.setExperience(packet.total);

  let message = "You gained %s experience.".format(packet.experience);

  if(packet.name !== "") {
    message = "You gained %s experience killing a %s.".format(packet.experience, packet.name);
  }

  gameClient.interface.channelManager.addConsoleMessage(message);

}

PacketHandler.prototype.handleCreatureServerMove = function(packet) {

  /*
   * PacketHandler.handleCreatureServerMove
   * Handles a server packet that confirms a creature with an identifier moves to a new position
   */

  // See if the entity already exists
  let entity = gameClient.world.getCreature(packet.id);

  // Cannot move unknown entities: this should not happen
  if(entity === null) {
    return;
  }

  // Execute movement
  gameClient.world.handleCreatureMove(packet.id, packet.position, packet.speed);

  // If the entity being reference is the player: confirm the client-side walking
  if(gameClient.player === entity) {
    return this.update();
  }

  // Only undo a speculative client-side step if blocked
  if(this.isUnconfirmedPlayerCollision(packet.position)) {
    gameClient.player.backport();
  }

}

PacketHandler.prototype.isUnconfirmedPlayerCollision = function(position) {

  /*
   * PacketHandler.isUnconfirmedPlayerCollision
   * Returns true when another creature occupies the destination of a still-unconfirmed prewalk
   */

  return !gameClient.player.movementSystem.isServerConfirmed() && gameClient.player.getPosition().equals(position);

}

PacketHandler.prototype.update = function() {

  /*
   * PacketHandler.update
   * Confirms the server state and refreshes the chunks, viewport and minimap
   */

  gameClient.player.movementSystem.setServerConfirmation(true);
  gameClient.world.checkChunks();
  gameClient.world.lattice.updateViewport();
  gameClient.minimap.reset();

  // Resume autowalking when confirmation arrived after the local movement already ended
  gameClient.player.movementSystem.continuePathfinding();

}

PacketHandler.prototype.handleReadText = function(packet) {

  /*
   * PacketHandler.handleReadText
   * Handles an incoming readable text packet
   */

  // Open the readable modal
  gameClient.interface.modalManager.open("readable-modal", packet);

}

PacketHandler.prototype.handleChannelMessage = function(packet) {

  /*
   * PacketHandler.handleChannelMessage
   * Handles an incoming entity speak event
   */

  gameClient.interface.channelManager.addMessage(packet.id, new CharacterMessage(packet.message, 0, packet.name, packet.color));

}

PacketHandler.prototype.handleCreatureMessage = function(packet) {

  /*
   * PacketHandler.handleCreatureMessage
   * Handles an incoming spoken message (whisper, say or yell) and renders it in the right scope
   */

  if(packet.loudness === CONST.LOUDNESS.YELL) {

    // Surface the yell in the default channel log regardless of visibility
    if(packet.type !== CONST.TYPES.MONSTER) {
      gameClient.interface.channelManager.addMessage(0, new CharacterMessage(packet.message, 0, packet.name, CONST.COLOR.YELLOW));
    }

    // Draw at the packet position even when the creature was never referenced to this client.
    gameClient.interface.screenElementManager.createTextElementAt(
      packet.id,
      Creature.getMessageSpeakerName(packet.type, packet.name),
      packet.position,
      packet.message,
      packet.color
    );

    return;

  }

  let entity = gameClient.world.getCreature(packet.id);

  // The entity for this packet does not exist..
  if(entity === null) {
    return;
  }

  // Only when visible (client-side check)
  if(!gameClient.player.canSeeSmall(entity)) {
    return;
  }

  entity.say(packet);

}

PacketHandler.prototype.handleEntityTeleport = function(packet) {

  /*
   * PacketHandler.handleEntityTeleport
   * Handles a server packet to teleport an entity
   */

  let entity = gameClient.world.getCreature(packet.id);

  // Ignore packet
  if(entity === null) {
    return;
  }

  // Set the position of the entity
  entity.setPosition(packet.position);

  // Special handler if the player is the creature being teleported
  if(gameClient.player === entity) {
    gameClient.player.movementSystem.teleport(packet.duration);
    return this.update();
  }

  // A teleport only rejects a speculative prewalk
  if(this.isUnconfirmedPlayerCollision(packet.position)) {
    gameClient.player.backport();
  }

}

PacketHandler.prototype.handleEntityReference = function(packet) {

  /*
   * PacketHandler.handleEntityReference
   * Handles an incoming entity reference with the entity information
   */

  // Do not reference self
  if(gameClient.player && packet.id === gameClient.player.id) {
    return;
  }

  if(packet.type === CONST.TYPES.MONSTER) {
    gameClient.world.addCreature(new Monster(packet));
  } else {
    gameClient.world.addCreature(new Creature(packet));
  }


}

PacketHandler.prototype.handleCreatureTurn = function(packet) {

  /*
   * PacketHandler.handleCreatureTurn
   * Handles turn direction for a creature
   */

  let creature = gameClient.world.getCreature(packet.id);

  if(creature === null) {
    return;
  }

  creature.setTurnBuffer(packet.direction);

}

PacketHandler.prototype.handleReceivePrivateMessage = function(packet) {

  /*
   * PacketHandler.handleReceivePrivateMessage
   * Handles an incoming private message and directs it to the proper channel
   */

  // Try to get the channel
  let channel = gameClient.interface.channelManager.addPrivateMessage(packet);

}

export { PacketHandler };
