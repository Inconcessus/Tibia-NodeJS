import { GameClient } from "./game-client.js";

import "../core/__proto__.js";

window.DATA_VERSION = "740";
window.CLIENT_VERSION = "0.0.1";
window.SPRITE_SIZE = 32;

window.addEventListener("error", function reportError(event) {

  /*
   * window.error
   * Surfaces an uncaught runtime error in an on-screen modal
   */

  if(window.gameClient === undefined) {
    return;
  }

  gameClient.interface.showError(event.error, event.message);

});

window.addEventListener("unhandledrejection", function reportRejection(event) {

  /*
   * window.unhandledrejection
   * Surfaces a promise rejection that nothing handled
   */

  if(window.gameClient === undefined) {
    return;
  }

  gameClient.interface.showError(event.reason, "Unhandled promise rejection.");

});

window.onload = function windowOnLoad() {

  /*
   * window.windowOnLoad
   * Callback fired when the full window is ready
   */
  
  // Create the game client class and attach it to the window
  window.gameClient = new GameClient();
  window.gameClient.interface.setClientVersion(`${CLIENT_VERSION} (${PROTOCOL_VERSION})`);
  window.gameClient.init();

}
