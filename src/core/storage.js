const Storage = function(storage) {

  /*
   * Class Storage
   * Simple map storage for world / player quest storage etc 
   */

  this.storage = new Map(storage);

}

Storage.prototype.getStorage = function(key) {

  /*
   * Storage.getStorage
   * Serializes the map
   */

  if(!this.storage.has(key)) {
    return null;
  }

  return this.storage.get(key);

}

Storage.prototype.setStorage = function(key, value) {

  /*
   * Storage.setStorage
   * Sets a value in the storage map
   */

  return this.storage.set(key, value);

}

Storage.prototype.removeStorage = function(key) {

  /*
   * Storage.removeStorage
   * Deletes a key from the storage map so it reads back as unset
   */

  return this.storage.delete(key);

}

Storage.prototype.toJSON = function() {

  /*
   * Storage.toJSON
   * Serializes the map by returning a [ [ key , value ] ] array
   */

  return Array.from(this.storage);

}

export { Storage };
