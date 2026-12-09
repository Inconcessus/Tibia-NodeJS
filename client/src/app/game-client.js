import { SpriteDirectory } from "../rendering/sprite-directory.js";
import { ObjectBuffer } from "../entities/object-buffer.js";
import { SpriteBuffer } from "../rendering/sprite-buffer.js";
import { Renderer } from "../rendering/renderer.js";
import { Keyboard } from "../interface/keyboard.js";
import { Interaction } from "../interface/interaction.js";
import { PointerRouter } from "../interface/pointer-router.js";
import { GameControls } from "../interface/game-controls.js";
import { Minimap } from "../world/minimap.js";
import { NetworkManager } from "../network/network-manager.js";
import { Interface } from "../interface/interface.js";
import { EventQueue } from "../core/event-queue.js";
import { GameLoop } from "./game-loop.js";
import { Database } from "./database.js";
import { MinimapStorage } from "../world/minimap-storage.js";
import { Debugger } from "./debugger.js";
import { Chunk } from "../world/chunk.js";
import { World } from "../world/world.js";
import { Player } from "../entities/player.js";

const GameClient = function() {

  /*
   * Class GameClient
   * Main container for the HTML5 Game Client
   */

  // A reference to the player itself: null before login
  this.player = null;
  this.serverVersion = null;
  this.dataVersion = null;
  this.deathScreenActive = false;

  // Loading the SPR
  this.spriteDirectory = new SpriteDirectory();

  // Loading the DAT
  this.dataObjects = new ObjectBuffer();

  // Cache canvas buffer to read/write sprites to
  this.spriteBuffer = new SpriteBuffer(32);

  // Create the renderer responsible for drawing the game screen
  this.renderer = new Renderer();

  // Input handlers
  this.keyboard = new Keyboard();

  // The semantic game-interaction API and the single pointer pipeline (mouse,
  // pen, touch) that drives it
  this.interaction = new Interaction();
  this.pointerRouter = new PointerRouter(this.interaction);

  // On-screen touch controls (a held button plus a pointed direction) that the
  // pointer pipeline feeds and the loop steps
  this.gameControls = new GameControls();

  // The minimap 
  this.minimap = new Minimap();

  // Networking interface for communication with the server
  this.networkManager = new NetworkManager();

  // Class for the graphical user interface
  this.interface = new Interface();

  // Event scheduler that handles all scheduled events
  this.eventQueue = new EventQueue();

  // Game loop with function that is executed every frame
  this.gameLoop = new GameLoop(this.loop.bind(this));

  // The database that stores client files
  this.database = new Database();

  // Storage and in-memory cache for minimap chunks
  this.minimapStorage = new MinimapStorage(this.database);

  // Debugger for internal statistics
  this.debugger = new Debugger();

}

GameClient.prototype.init = function() {

  /*
   * GameClient.init
   * Initializes the client by opening the database
   */

  return this.database.init();

}

GameClient.prototype.setServerData = function(packet) {

  /*
   * GameClient.setServerData
   * Handles event when connected to the gameserver
   */

  let serverData = packet.readServerData();

  // The server suggested client version must match the local version
  if(serverData.clientVersion !== this.spriteDirectory.getVersion() || serverData.clientVersion !== this.dataObjects.getVersion()) {
    gameClient.disconnect();
    packet.discard();
    return gameClient.interface.modalManager.open("floater-connecting", "Client version mismatch.");
  }

  // Update the server version and the data version it expects the client to run
  this.setServerVersion(serverData.version);
  this.setDataVersion(serverData.clientVersion);

  // Update the chunk properties
  Chunk.prototype.WIDTH = serverData.chunk.width;
  Chunk.prototype.HEIGHT = serverData.chunk.height;
  Chunk.prototype.DEPTH = serverData.chunk.depth;

  // Show the game interface instead of the login box and close remaining modals
  this.interface.showGameInterface();
  this.interface.modalManager.closeCurrentModal();

  // Create the game world based on the passed properties
  this.world = new World(serverData.width, serverData.height, serverData.depth);

  // Set the number of miliseconds tick for the gameserver
  this.eventQueue.setTickInterval(serverData.tick);

}

GameClient.prototype.reset = function() {

  /*
   * GameClient.reset
   * Reset the game client
   */

  // Abort the gameloop
  this.gameLoop.abort();
  this.minimapStorage.abort();
  this.eventQueue.reset();
  this.deathScreenActive = false;

  // Reset input and rendered state
  this.keyboard.setInactive();
  this.renderer.screen.clear();

  if(this.player !== null) {
    this.player.containerSystem.closeAllContainers();
  }

  this.interface.reset();

  // Drop all state belonging to the previous connection
  this.player = null;
  this.world = null;
  this.serverVersion = null;
  this.dataVersion = null;

}

GameClient.prototype.showDeathScreen = async function() {

  /*
   * GameClient.showDeathScreen
   * Keeps rendering the final world and its pending animations until the player acknowledges death
   */

  this.deathScreenActive = true;

  // Drop the standing body so only the corpse remains on the final frame
  this.world.removeCreature(this.player);

  // Preserve the world and running render loop, but stop background persistence and interaction
  this.minimapStorage.abort();
  this.keyboard.setInactive();

  let acknowledged = await this.interface.modalManager.open("death-modal");

  // Cancel only clears the dialog for screenshots; confirmation starts a completely clean client
  if(!acknowledged) {
    return;
  }

  window.location.reload();

}

GameClient.prototype.connect = function(body) {

  /*
   * GameClient.connect
   * Delegates to the network manager to connect to the gameserver at host & port
   */

  // Already connected
  if(this.networkManager.isConnected()) {
    return;
  }

  // Delegate to the login system
  this.networkManager.loginSystem.connect(body);

}

GameClient.prototype.disconnect = function() {

  /*
   * GameClient.disconnect
   * Delegates to the network manager to disconnect the gameclient from the gameserver
   */

  this.networkManager.close();
  
}

GameClient.prototype.send = function(buffer) {

  /*
   * GameClient.send
   * Wrapping function to write a buffer to the network interface
   */

  this.networkManager.send(buffer);

}

GameClient.prototype.handleAcceptLogin = function(packet) {

  /*
   * GameClient.handleAcceptLogin
   * Handles incoming login registration: start the game client
   */

  // Create a new player with the server data
  this.player = new Player(packet);

  // Make sure DOM bars are updated
  this.player.setHealth(packet.health);
  this.player.setMana(packet.mana);
  this.player.setCapacity(packet.capacity);

  // Reflect the combat stance persisted on the server
  this.interface.combatStance.setStance(packet.stance);

  // Show the assigned hotkeys now the player carrying their items exists
  this.interface.hotkeyBar.render();

  // Add the player to the game world
  this.world.addCreature(this.player);

  // Update the viewport and minimap
  this.world.lattice.updateViewport();
  this.minimap.reset();

  // Start the game loop
  this.gameLoop.init();

}

GameClient.prototype.setServerVersion = function(version) {


  /*
   * GameClient.setServerVersion
   * Sets the server version to the passed value
   */

  this.serverVersion = version;

}

GameClient.prototype.setDataVersion = function(version) {


  /*
   * GameClient.setDataVersion
   * Sets the data (sprite and object) version the server expects
   */

  this.dataVersion = version;

}

GameClient.prototype.loop = function(time) {

  /*
   * GameClient.loop
   * Main body of the internal game loop executed as fast as possible
   */

  // Increment the frame counter and execute all scheduled events
  this.eventQueue.tick(time);

  // Read gameplay input only while alive
  if(!this.deathScreenActive) {
    this.keyboard.handleInput();
    this.gameControls.handleInput();
  }

  // Request to render the frame
  this.renderer.render();

  // While the death dialog is open, keep only visual events and rendering alive
  if(this.deathScreenActive) {
    return;
  }

  // Refresh the battle list with the creatures currently on screen (throttled internally)
  this.interface.windowManager.getWindow("battle-window").update();

  // Update the statistics for the debugger
  if(this.renderer.renderStatistics.frame % 60 === 0) {
    this.debugger.renderStatistics();
  }

}

export { GameClient };
