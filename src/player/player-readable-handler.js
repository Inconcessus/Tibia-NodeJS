import { Readable } from "../items/readable.js";
import { Writable } from "../items/writable.js";

import {
  CloseTextPacket,
  ReadTextPacket
} from "../network/protocol.js";

const ReadableHandler = function(player) {

  /*
   * Class ReadableHandler
   * Handler for writeables like letters
   */

  this.player = player;

  // What readable/writable the player is focused on
  this.focus = null;

}

ReadableHandler.prototype.setFocus = function(readable) {

  /*
   * ReadableHandler.setFocus
   * Sets the focus on a single writeable
   */

  if(readable === null) {
    return this.resetFocus();
  }

  // Can only focus on readables (includes writables)
  if(!(readable instanceof Readable)) {
    return;
  }

  // Drop the reference to a previously focused readable
  if(this.focus !== null) {
    this.focus.removeSpectator(this.player);
  }

  readable.addSpectator(this.player);

  // Set readable and open it for the client
  this.focus = readable;
  this.player.write(new ReadTextPacket(readable));

}

ReadableHandler.prototype.cleanup = function() {

  /*
   * ReadableHandler.cleanup
   * Cleans up remaining references
   */

  this.resetFocus();

}

ReadableHandler.prototype.resetFocus = function() {

  /*
   * ReadableHandler.resetFocus
   * Resets the focus to null and informs the client
   */

  // Nothing is focused so there is nothing to close
  if(this.focus === null) {
    return;
  }

  this.focus.removeSpectator(this.player);
  this.focus = null;

  this.player.write(new CloseTextPacket());

}

ReadableHandler.prototype.checkFocus = function() {

  /*
   * ReadableHandler.checkFocus
   * Closes the focused readable when the player can no longer reach it
   */

  if(this.focus === null) {
    return;
  }

  // Carried readables resolve their position to the player itself and always remain in range
  if(!this.player.isBesidesThing(this.focus)) {
    this.resetFocus();
  }

}

ReadableHandler.prototype.writeContent = function(content) {

  /*
   * ReadableHandler.writeContent
   * Writes the specified content to the writeable
   */

  if(this.focus === null) {
    return;
  }

  // Only write if writable
  if(this.focus instanceof Writable) {
    this.focus.writeContent(content, this.player.getName());
  }

  // Always reset
  this.resetFocus();

}

export { ReadableHandler };
