import CONFIG from "#config" with { "type": "json" };
import { GenericLock } from "../core/generic-lock.js";
import { ServerMessagePacket } from "../network/protocol.js";

const PlayerIdleHandler = function(player) {

  /*
   * Class PlayerIdleHandler
   * Handles idle behavior of player and informs and kicks them after a set number of seconds
   */

  this.player = player;

  // Lock for informing and kicking the player
  this.informTimer = new GenericLock();
  this.disconnectTimer = new GenericLock();

  // When these locks run out apply these callback functions
  this.informTimer.on("unlock", this.warnPlayer.bind(this));
  this.disconnectTimer.on("unlock", this.disconnectPlayer.bind(this));

  // Start them locked
  this.extend();

}

PlayerIdleHandler.prototype.disconnectPlayer = function() {

  /*
   * PlayerIdleHandler.disconnectPlayer
   * Disconnects the player
   */

  this.player.disconnect();

}

PlayerIdleHandler.prototype.extend = function() {

  /*
   * PlayerIdleHandler.extend
   * Call this function to reset and extend the idle handler
   */

  // Lock or extend the inform and kick locks
  this.informTimer.lockSeconds(CONFIG.WORLD.IDLE.WARN_SECONDS);
  this.disconnectTimer.lockSeconds(CONFIG.WORLD.IDLE.WARN_SECONDS + CONFIG.WORLD.IDLE.KICK_SECONDS);

}

PlayerIdleHandler.prototype.warnPlayer = function() {

  /*
   * PlayerIdleHandler.warnPlayer
   * Warns the player they have been idle and are about to be disconnected from the game 
   */

  let warning = `You have been idle for ${CONFIG.WORLD.IDLE.WARN_SECONDS} seconds and will be disconnected after ${CONFIG.WORLD.IDLE.KICK_SECONDS} seconds.`;

  this.player.write(new ServerMessagePacket(warning));

}

PlayerIdleHandler.prototype.cleanup = function() {

  /*
   * PlayerIdleHandler.cleanup
   * Cleans up the remaining idle functions
   */

  // Cancelling the events is enough
  this.informTimer.cancel();
  this.disconnectTimer.cancel();

}

export { PlayerIdleHandler };
