import { MinimapChunk } from "./minimap-chunk.js";

const MinimapStorage = function(database) {

  /*
   * Class MinimapStorage
   * Persists minimap chunks and keeps the current view in memory
   */

  this.database = database;

  // Async behaviour: loaded and still loading
  this.loadedChunks = new Map();
  this.loadingChunks = new Map();

  // Atomic counter
  this.requestIdentifier = 0;

  document.getElementById("minimap-export").addEventListener("click", this.exportMinimap.bind(this));
  document.getElementById("minimap-import").addEventListener("change", this.importMinimap.bind(this));

}

MinimapStorage.prototype.getDatabase = function() {

  /*
   * MinimapStorage.getDatabase
   * Returns the active IndexedDB connection
   */

  return this.database.getConnection();

}

MinimapStorage.prototype.abort = function() {

  /*
   * MinimapStorage.abort
   * Invalidates an active asynchronous minimap request
   */

  this.requestIdentifier++;

}

MinimapStorage.prototype.exportMinimap = async function() {

  /*
   * MinimapStorage.exportMinimap
   * Exports the minimap to a compressed file
   */

  let database = this.getDatabase();

  // Read all records
  let records = await new Promise(function(resolve, reject) {

    let request = database.transaction("minimap", "readonly").objectStore("minimap").getAll();

    request.onsuccess = function() {
      resolve(request.result);
    }

    request.onerror = function() {
      reject(request.error);
    }

  });

  let json = JSON.stringify(records)

  // Download as compressed
  let blob = new Blob([ json ]);
  let zip = await new Response(blob.stream().pipeThrough(new CompressionStream("gzip"))).blob();
  let url = URL.createObjectURL(zip);

  let a = document.createElement("a");
  a.href = url;
  a.download = `minimap-export-${Date.now()}.mmap`;
  a.click();

  URL.revokeObjectURL(url);

}

MinimapStorage.prototype.importMinimap = async function(event) {

  /*
   * MinimapStorage.importMinimap
   * Imports a compressed minimap file while disconnected
   */

  let input = event.target;

  try {
    await this.internalImportMinimap(input);
  } catch(error) {
   gameClient.interface.showInformation("This file does not contain valid minimap data.");
  } finally {
    input.value = "";
  }

}

MinimapStorage.prototype.internalImportMinimap = async function(input) {

  /*
   * MinimapStorage.importMinimap
   * Imports a compressed minimap file while disconnected
   */

  let files = Array.from(input.files);

  if(files.length === 0) {
    return;
  }

  // Read the file as text
  let buffer = await files.pop().arrayBuffer();
  let json = await new Response(new Blob([ buffer ]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  let records = JSON.parse(json);

  // Recreate the image data
  for(let record of records) {

    let pixels = new Uint32Array(record.data.data);
  
    record.data = new ImageData(
      new Uint8ClampedArray(pixels.buffer),
      record.data.width,
      record.data.height
    );

    record.costs = new Uint8Array(record.costs);

  }

  let database = this.getDatabase();

  await new Promise(function(resolve, reject) {

    let transaction = database.transaction("minimap", "readwrite");
    let store = transaction.objectStore("minimap");

    // Replace the current minimap store
    let clearRequest = store.clear();

    clearRequest.onerror = function() {
      reject(clearRequest.error);
    }

    clearRequest.onsuccess = function() {
      for(let { id, data, costs } of records) {
        store.put({ id, data, costs });
      }
    }

    transaction.onerror = function() {
      reject(transaction.error);
    }

    transaction.oncomplete = resolve;

  });

  // A later login must load the newly imported chunks
  this.loadedChunks.clear();

  gameClient.interface.showInformation(`A total of ${records.length} minimap chunks have been imported.`);

}

MinimapStorage.prototype.loadChunkFromDatabase = function(store, id) {

  /*
   * MinimapStorage.loadChunkFromDatabase
   * Wraps a promise around an IndexedDB minimap query
   */

  return new Promise(function(resolve, reject) {

    let request = store.get(id);

    request.onsuccess = function(event) {

      try {

        // Does not exist yet: create a new chunk
        if(event.target.result === undefined) {
          return resolve([ id, MinimapChunk.createEmpty(id) ]);
        }

        return resolve([ id, new MinimapChunk(id, request.result.data, request.result.costs) ]);

      } catch(error) {
        reject(error);
      }

    }.bind(this);

    request.onerror = function() {
      reject(request.error);
    }

  }.bind(this));

}

MinimapStorage.prototype.loadChunk = async function(store, id) {

  /*
   * MinimapStorage.loadChunk
   * Returns a cached chunk or shares one active IndexedDB request per identifier
   */

  // Return the in-memory chunk
  if(this.loadedChunks.has(id)) {
    return [ id, this.loadedChunks.get(id) ];
  }

  // Return the promise
  if(this.loadingChunks.has(id)) {
    return this.loadingChunks.get(id);
  }

  // Create a new promise and keep a record
  let promise = this.loadChunkFromDatabase(store, id);

  this.loadingChunks.set(id, promise);

  // Always delete from loading when settled
  try {
    return await promise;
  } finally {
    this.loadingChunks.delete(id);
  }

}

MinimapStorage.prototype.readChunks = async function(identifiers) {

  /*
   * MinimapStorage.readChunks
   * Reads chunks from storage without replacing the chunks that are kept for the current view
   */

  let store = this.getDatabase().transaction("minimap", "readonly").objectStore("minimap");
  let promises = new Array();

  for(let id of identifiers) {
    promises.push(this.loadChunk(store, id));
  }

  return new Map(await Promise.all(promises));

}

MinimapStorage.prototype.getMinimapChunks = async function(identifiers) {

  /*
   * MinimapStorage.getMinimapChunks
   * Loads and caches the latest complete minimap view
   */

  let requestIdentifier = ++this.requestIdentifier;
  let minimapChunks = await this.readChunks(identifiers);

  // A newer request superseded this one while IndexedDB was loading
  if(requestIdentifier !== this.requestIdentifier) {
    return null;
  }

  this.loadedChunks = minimapChunks;

  return minimapChunks;

}

MinimapStorage.prototype.saveMinimap = async function(minimapChunks, identifiers) {

  /*
   * MinimapStorage.saveMinimap
   * Saves changed minimap chunks to IndexedDB
   */

  let promises = new Array();

  for(let id of identifiers) {
    promises.push(this.saveMinimapChunk(minimapChunks.get(id)));
  }

  await Promise.all(promises);

}

MinimapStorage.prototype.saveMinimapChunk = async function(minimapChunk) {

  /*
   * MinimapStorage.saveMinimapChunk
   * Saves one chunk without relying on its cache residency
   */

  let store = this.getDatabase().transaction("minimap", "readwrite").objectStore("minimap");
  let record = minimapChunk.getRecord();

  return new Promise(function(resolve, reject) {

    // Add it to the database
    let request = store.put(record);

    request.onsuccess = resolve;
    request.onerror = resolve;

  });

}

export { MinimapStorage };
