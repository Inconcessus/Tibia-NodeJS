// Protocol and enum constants bundled at build; the server reads the same file via #const
import CONST from "../../data/740/constants.json";

const Database = function() {

  /*
   * Class Database
   * Owns the IndexedDB connection and stores the client game files
   */

  // State variable to keep the database
  this.database = null;

  document.getElementById("clear-database").addEventListener("click", this.clear.bind(this));

}

Database.VERSION = 1;

Database.prototype.getConnection = function() {

  /*
   * Database.getConnection
   * Returns the active IndexedDB connection
   */

  return this.database;

}

Database.prototype.init = async function() {

  /*
   * Database.init
   * Initializes the database and assigns callbacks
   */

  // Notify user we are currently loading assets..
  gameClient.interface.showInformation("Loading game assets from local storage.");

  try {

    // Expose the bundled constants before opening the database
    this.loadConstants();

    // Database version (increment will run an upgrade script)
    let openRequest = indexedDB.open("game", Database.VERSION);
    let event = await new Promise(function(resolve, reject) {

      openRequest.onerror = () => reject(openRequest.error);
      openRequest.onsuccess = resolve;
      openRequest.onupgradeneeded = this.handleUpgrade.bind(this);

    }.bind(this));

    await this.handleOpenSuccess(event);

  } catch(error) {
    this.handleOpenError(error);
  }

}

Database.prototype.clear = function() {

  /*
   * Database.clear
   * Drops the game database completely
   */

  // Ask for confirmation
  if(!confirm("Are you sure you want to reset the client?")) {
    return;
  }

  // Clear localstorage and the indexDB
  indexedDB.deleteDatabase("game");

  // Reload the window
  window.location.reload();
  
}

Database.prototype.storeFile = function(filename, data, version) {

  /*
   * Database.storeFile
   * Async writes a files to indexedDB
   */

  let request = this.database.transaction("files", "readwrite").objectStore("files").put({ filename, data, version });

  request.onsuccess = function(event) {
    console.debug(`Stored file ${filename} to indexDB.`);
  }

  request.onerror = function(event) {
    console.error(`Could not store ${filename} in indexDB: ${event.target.error}.`);
  }

}

Database.prototype.loadConstants = function() {

  /*
   * Database.loadConstants
   * Exposes the bundled constants globally for the rest of the client
   */

  window.CONST = CONST;

}

Database.prototype.handleUpgrade = function(event) {

  /*
   * Database.handleUpgrade
   * Handles upgrading of the database when the version no longer matches
   */

  console.debug(`Initializing IndexedDB with version ${Database.VERSION}.`);

  let version = event.oldVersion;
  let database = event.target.result;

  while(version < Database.VERSION) {
    switch(version) {
      case 0:
        // Create initial store for minimap files
        database.createObjectStore("minimap", { "keyPath": "id" });
        // Create initial store for data files
        database.createObjectStore("files", { "keyPath": "filename" });
        break;
      case 1:
        break;
      default:
        throw new Error(`Unknown database version: ${version}`);
    }

    version++;

  }

}

Database.prototype.handleOpenError = function(error) {

  /*
   * Database.handleOpenError
   * Wrapper around error function
   */

  console.error(`Could not initialize the client database: ${error}`);
  gameClient.interface.showInformation("Could not load the game assets.");

}

Database.prototype.handleOpenSuccess = async function(event) {

  /*
   * Database.handleOpenSuccess
   * Stores the active IndexedDB connection and loads the game assets
   */

  // Set the database
  this.database = event.target.result;

  // Attempt to load stored game assets
  await this.loadGameAssets();

  // Game can be enabled
  gameClient.interface.handleClientReady();

}

Database.prototype.loadGameAssets = async function() {

  /*
   * Database.loadGameAssets
   * Internal call to load the data from IndexDB
   */

  let request = this.database.transaction("files", "readonly").objectStore("files").getAll();

  return new Promise(function(resolve, reject) {

    request.onsuccess = async function(event) {

      try {

        let files = new Map(event.target.result.map(file => [ file.filename, file ]));
        let expectedVersion = Number(DATA_VERSION);
        let filenames = new Array("Tibia.spr", "Tibia.dat");

        // Both files must exist and belong to the configured data version
        let valid = filenames.every(function(filename) {
          return files.has(filename) && files.get(filename).version === expectedVersion;
        });

        if(!valid) {
          await gameClient.networkManager.loadGameFilesServer();
          return resolve();
        }

        // Load both cached files only after their records were validated
        try {
          let sprites = files.get("Tibia.spr");
          let objects = files.get("Tibia.dat");

          gameClient.spriteDirectory.load(sprites.filename, sprites.data);
          gameClient.dataObjects.load(objects.filename, objects.data);
        } catch(error) {
          console.warn("Cached game assets are invalid. Reloading them from the server.");
          await gameClient.networkManager.loadGameFilesServer();
        }

        return resolve();

      } catch(error) {
        reject(error);
      }

    }

    request.onerror = () => reject(request.error);

  });

}

export { Database };
