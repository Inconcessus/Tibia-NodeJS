import { ConditionManager } from "./condition.js";
import { MovementSystem } from "../world/movement-system.js";
import { SpriteBuffer } from "../rendering/sprite-buffer.js";
import { Outfit } from "./outfit.js";
import { CharacterElement } from "../interface/screen-elements/screen-element-character.js";
import { FrameGroup } from "../rendering/frame-group.js";
import { CharacterMessage } from "../chat/message-character.js";
import { BoxAnimation } from "../rendering/animation-box.js";

const Creature = function(data) {

  /*
   * Class Creature
   * Container for a generic interactive creature (e.g., monster, NPC, players) that are not the game player itself
   */

  // Save properties to the instance
  this.id = data.id;
  this.type = data.type;
  this.name = data.name;
  this.health = data.health;
  this.healthMax = data.healthMax;
  this.direction = data.direction;
  this.light = data.light;
  this.outfit = new Outfit(data.outfit);
  this.position = data.position;
  this.direction = data.direction;
  this.showName = data.showName;

  // For conditions
  this.conditionHandler = new ConditionManager(data.conditions);

  // Handler for movement
  this.movementSystem = new MovementSystem(this, data.position);

  // Internal information
  this.spriteBuffer = new SpriteBuffer(this.outfit.getSpriteBufferSize(this.outfit.getDataObject()));

  // Create a name DOM element for the creature
  this.createCharacterElement();

  // The target creature of the player
  this.__target = null;

  // Animations that affect the creature
  this.__animations = new Set();

}

Creature.prototype.getId = function() {

  /*
   * Creature.getId
   * Returns the identifier of the creature
   */

  return this.id;

}

Creature.prototype.getAnimations = function() {

  /*
   * Creature.getAnimations
   * Returns the animations that are active on the creature
   */

  return this.__animations;

}

Creature.prototype.getFloor = function() {

  /*
   * Creature.getFloor
   * Returns the floor the creature is on
   */

  return this.getPosition().z;

}

Creature.prototype.getBattleDistance = function(creature) {

  /*
   * Creature.getBattleDistance
   * Returns a sortable distance to another creature where a difference in floor always ranks last
   */

  let self = this.getPosition();
  let other = creature.getPosition();

  return 1000 * Math.abs(self.z - other.z) + Math.max(Math.abs(self.x - other.x), Math.abs(self.y - other.y));

}

Creature.prototype.getName = function() {

  /*
   * Creature.getName
   * Returns the name of the creature
   */

  return this.name;

}

Creature.getMessageSpeakerName = function(type, name) {

  /*
   * Creature.getMessageSpeakerName
   * Returns no speaker label for monster speech and the supplied name otherwise
   */

  return type === CONST.TYPES.MONSTER ? null : name;

}

Creature.prototype.getMessageSpeakerName = function() {

  /*
   * Creature.getMessageSpeakerName
   * Returns no speaker label for monster speech and the creature name otherwise
   */

  return Creature.getMessageSpeakerName(this.type, this.getName());

}

Creature.prototype.getArticle = function() {

  /*
   * Creature.getArticle
   * Players and generic creatures do not use an article
   */

  return "";

}

Creature.prototype.getDescription = function() {

  /*
   * Creature.getDescription
   * Returns the creature's grammatical article and name
   */

  return [ this.getArticle(), this.getName() ].filter(Boolean).join(" ");

}

Creature.prototype.setConditions = function(cids) {

  /*
   * Creature.setConditions
   * Sets all the conditions of the creature from their identifiers
   */

  this.conditionHandler.set(cids);

}

Creature.prototype.hasCondition = function(id) {

  /*
   * Creature.hasCondition
   * Returns true if the creature has the condition with the identifier
   */

  return this.conditionHandler.hasCondition(id);

}

Creature.prototype.getConditions = function() {

  /*
   * Creature.getConditions
   * Returns all the conditions of the creature
   */

  return this.conditionHandler.getConditions()

}

Creature.prototype.getCondition = function(cid) {

  /*
   * Creature.getCondition
   * Returns the condition with the identifier
   */

  return this.conditionHandler.getCondition(cid);

}

Creature.prototype.getMaxVisibleFloor = function() {

  /*
   * Creature.getMaxVisibleFloor
   * Returns the maximum visible floor for the creature
   */

  return this.getChunk().getFirstFloorFromBottom(this.getPosition());

}

Creature.prototype.setHealth = function(value) {

  /*
   * Creature.setHealth
   * Sets the health of the creature and updates the character element
   */

  if(value < 0 || value > this.healthMax) {
    return;
  }

  this.health = value;
  this.characterElement.update();

}

Creature.prototype.setHealthMax = function(value) {

  /*
   * Creature.setHealthMax
   * Sets the maximum health of the creature and updates the character element
   */

  this.healthMax = value;
  this.characterElement.update();

}

Creature.prototype.setLight = function(value) {

  /*
   * Creature.setLight
   * Sets the light color and level of the creature from a single packed value
   */

  this.light.color = (value >> 16) & 0xFFFF;
  this.light.level = (value >> 0) & 0xFFFF;

}

Creature.prototype.setMana = function(value) {

  /*
   * Creature.setMana
   * Sets the mana of the creature when the value is within bounds
   */

  if(value < 0 || value > this.manaMax) {
    return;
  }

  this.mana = value;

}

Creature.prototype.getLight = function() {

  /*
   * Creature.getLight
   * Returns the light that the creature emits
   */

  return this.light;

}

Creature.prototype.setManaMax = function(value) {

  /*
   * Creature.setManaMax
   * Sets the maximum mana of the creature
   */

  this.manaMax = value;

}

Creature.prototype.getCharacterFrames = function() {

  /*
   * Creature.getCharacterFrames
   * Returns the character and mount frames and frame groups to be rendered
   */

  // Get both the character and the mount data objects
  let characterObject = this.outfit.getDataObject();

  if(characterObject === null) {
    return null;
  }

  // Define the variables to return
  let characterGroup, characterFrame;

  // The character is not taking a step: get the idle group
  if(!this.movementSystem.isWalking()) {

    characterGroup = characterObject.getFrameGroup(FrameGroup.prototype.GROUP_IDLE);

    if(characterObject.isAlwaysAnimated()) {
      characterFrame = characterGroup.getAlwaysAnimatedFrame();
    } else {
      characterFrame = 0;
    }

  } else {

    characterGroup = characterObject.getFrameGroup(FrameGroup.prototype.GROUP_MOVING);
    characterFrame = this.movementSystem.getWalkingFrame(characterGroup.animationLength);

  }

  // Return the frames and groups to be used by the renderer
  return { characterGroup, characterFrame }

}

Creature.prototype.getPosition = function() {

  /*
   * Creature.getPosition
   * Returns the position of the creature
   */

  return this.movementSystem.getPosition();

}

Creature.prototype.hasTarget = function() {

  /*
   * Creature.hasTarget
   * Returns true if the creature has a target
   */

  return this.__target !== null;

}

Creature.prototype.serverSetOutfit = function(outfit) {

  /*
   * Creature.serverSetOutfit
   * Updates the current outfit of the creature with a new outfit
   */

  this.outfit = outfit;

  // Clear the outfit sprite buffer to make room for the new sprite
  this.spriteBuffer = new SpriteBuffer(this.outfit.getSpriteBufferSize(this.outfit.getDataObject()));

}

Creature.prototype.setPosition = function(position) {

  /*
   * Creature.setPosition
   * Sets the creature position to a new position in the world
   */

  // Remove from the previous tile
  let fromTile = gameClient.world.getTileFromWorldPosition(this.getPosition());

  // Delete it from the local client tile
  if(fromTile !== null) {
    fromTile.removeCreature(this);
  }

  // Update the position and set to the next tile/sector
  this.movementSystem.setPosition(position);
  gameClient.world.getTileFromWorldPosition(position).addCreature(this);

}

Creature.prototype.getMana = function() {

  /*
   * Creature.getMana
   * Returns the mana of the creature
   */

  return this.mana;

}

Creature.prototype.getManaMax = function() {

  /*
   * Creature.getManaMax
   * Returns the maximum mana of the creature
   */

  return this.manaMax;

}

Creature.prototype.getHealth = function() {

  /*
   * Creature.getHealth
   * Returns the health of the creature
   */

  return this.health;

}

Creature.prototype.getHealthMax = function() {

  /*
   * Creature.getHealthMax
   * Returns the maximum health of the creature
   */

  return this.healthMax;

}

Creature.prototype.getManaPercentage = function() {

  /*
   * Creature.getManaPercentage
   * Returns the mana as a percentage
   */

  return this.getManaFraction().toPercentage();

}

Creature.prototype.getManaFraction = function() {

  /*
   * Creature.getManaFraction
   * Returns the mana fraction of a creature
   */

  return (this.getMana() / this.getManaMax()).clamp(0, 1);

}

Creature.prototype.getHealthPercentage = function() {

  /*
   * Creature.getHealthPercentage
   * Returns the health as a percentage 
   */

  return this.getHealthFraction().toPercentage();

}

Creature.prototype.getHealthFraction = function() {

  /*
   * Creature.getHealthFraction
   * Returns the health fraction of a creature
   */

  return (this.getHealth() / this.getHealthMax()).clamp(0, 1);

}

Creature.prototype.say = function(packet) {

  /*
   * Creature.say
   * Says a message packet from the server
   */

  // Reset the text buffer
  this.textBuffer = new Array();

  if(packet.type !== CONST.TYPES.MONSTER) {
    gameClient.interface.channelManager.addMessage(0, new CharacterMessage(packet.message, 0, this.getName(), CONST.COLOR.YELLOW));
  }

  // New lines indicate breaks in speaking
  this.textBuffer = packet.message.split("\n");

  // Write text to the game screen
  return this.setActiveTextElement(this.textBuffer.shift(), packet.color);

}

Creature.prototype.addBoxAnimation = function(color) {

  /*
   * Creature.addBoxAnimation
   * Adds a box animation around the creature (e.g., when attacking or being attacked)
   */

  if(this.showName) {
    this.__animations.add(new BoxAnimation(color));
  }

}

Creature.prototype.deleteAnimation = function(animation) {

  /*
   * Creature.deleteAnimation
   * Deletes an animation that is attached to a creature
   */

  this.__animations.delete(animation);

}

Creature.prototype.increaseHealth = function(amount) {

  /*
   * Creature.increaseHealth
   * Increases the health of the creature until a maximum
   */

  this.state.health = (this.state.health + amount).clamp(0, this.maxHealth);

}

Creature.prototype.getTarget = function() {

  /*
   * Creature.getTarget
   * Returns the current target of the creature
   */

  return this.__target;

}

Creature.prototype.remove = function() {

  /*
   * Creature.remove
   * Removes the creatures references and DOM elements
   */

  // Make sure to remove the name element from the DOM
  this.characterElement.remove();

}

Creature.prototype.setSpeed = function(value) {

  /*
   * Creature.setSpeed
   * Sets the capacity value of the player
   */

  this.speed = value;

}

Creature.prototype.getSpeed = function() {

  /*
   * Creature.getSpeed
   * Returns the speed of the creature
   */

  return this.speed;

}

Creature.prototype.getDirection = function() {

  /*
   * Creature.getDirection
   * Returns the facing direction of the creature
   */

  // A teleport faces the direction it stored: recomputing it spans more than a tile and yields none
  if(this.movementSystem.isWalking()) {
    return this.movementSystem.getMoveDirectionCardinal();
  }

  return this.direction;

}

Creature.prototype.getChunk = function() {

  /*
   * Creature.getChunk
   * Returns the current chunk that the creature belongs to
   */

  return gameClient.world.lattice.getChunkFromWorldPosition(this.getPosition());

}

Creature.prototype.canSeeSmall = function(thing) {

  /*
   * Creature.canSeeSmall
   * Returns true when the creature can see a world object fully
   */

  let projectedSelf = this.getPosition().projected();
  let projectedThing = thing.getPosition().projected();

  // Calculate delta in view (account for elevation projection)
  let dx = Math.abs(projectedSelf.x - projectedThing.x);
  let dy = Math.abs(projectedSelf.y - projectedThing.y);

  // Must be visible in both x and y
  return (dx < 8) && (dy < 6);

}

Creature.prototype.setDirection = function(direction) {

  /*
   * Creature.setDirection
   * Sets the direction that the creature is facing
   */

  this.direction = direction;

}

Creature.prototype.setActiveTextElement = function(message, color) {

  /*
   * Creature.setActiveTextElement
   * Sets a new active text element for the creature
   */

  // Show NPC and Player inforation in the chat channel
  return gameClient.interface.screenElementManager.createTextElement(
    this,
    message,
    color
  );

}

Creature.prototype.createCharacterElement = function() {

  /*
   * Creature.createCharacterElement
   * Creates a name tag DOM element for the creature
   */

  // We use a sticky text element for the nametag
  this.characterElement = new CharacterElement(this);

  // Add it to the DOM
  if(this.showName) {
    gameClient.interface.screenElementManager.add(this.characterElement.element);
  }

}

export { Creature };
