const Friendlist = function(friends) {

  /*
   * Class Friendlist
   * Container for the player friend list
   */

  // Create a map to keep the information
  this.friends = new Map();

  // Default sorting by name
  this.sortFunction = this.sortByName;
  this.showOffline = true;

}

Friendlist.prototype.setFriends = function(friends) {

  /*
   * Friendlist.setFriends
   * Replaces the friendlist with the passed friends
   */

  this.friends = new Map();

  // Set all
  for(let friend of friends) {
    this.add(friend);
  }

  // Render
  this.render();

}

Friendlist.prototype.has = function(friend) {

  /*
   * Friendlist.has
   * Returns true if the friendlist has an entry
   */

  return this.friends.has(friend);

}

Friendlist.prototype.add = function({ name, online }) {

  /*
   * Friendlist.add
   * Adds a friend to the friendlsit
   */

  this.friends.set(name, online);

}

Friendlist.prototype.setOnlineStatus = function(name, online) {

  /*
   * Friendlist.setOnlineStatus
   * Sets the online status of a friend
   */

  // Update the online status
  this.add({ name, online });
  this.render();

}

Friendlist.prototype.isSortedByName = function() {

  /*
   * Friendlist.isSortedByName
   * Returns true if the friendlist is currently sorted by name
   */

  return this.sortFunction === this.sortByName;

}

Friendlist.prototype.setSortByName = function() {

  /*
   * Friendlist.setSortByName
   * Sorts the friendlist by name and renders it
   */

  this.sortFunction = this.sortByName;
  this.render();

}

Friendlist.prototype.setSortByNameReversed = function() {

  /*
   * Friendlist.setSortByNameReversed
   * Sorts the friendlist by name in reverse and renders it
   */

  this.sortFunction = this.sortByNameReversed;
  this.render();

}

Friendlist.prototype.remove = function(name) {

  /*
   * Friendlist.remove
   * Removes a friend from the friend list
   */

  // Update the online status
  if(!this.has(name)) {
    return;
  }

  this.friends.delete(name);
  this.render();

}

Friendlist.prototype.getFriends = function() {

  /*
   * Friendlist.getFriends
   * Returns the map of friends
   */

  return this.friends;

}

Friendlist.prototype.render = function() {

  /*
   * Friendlist.render
   * Delegates call to the window manager to update the friend list
   */

  let array = new Array();

  // Deconstruct data
  for(let [ name, onlineStatus ] of this.getFriends()) {
    if(onlineStatus || this.showOffline) {
      array.push({ name, onlineStatus });
    }
  }

  // Sort by the requested sort function
  if(array.length > 1) {
    array = array.sort(this.getSortFunction());
  }

  // Pass it to the interface
  gameClient.interface.windowManager.getWindow("friend-window").generateContent(array);

}

Friendlist.prototype.isShowOffline = function() {

  /*
   * Friendlist.isShowOffline
   * Returns true if the offline friends are shown
   */

  return this.showOffline;

}

Friendlist.prototype.toggleShowOffline = function() {

  /*
   * Friendlist.toggleShowOffline
   * Toggles the show offline filter
   */

  this.showOffline = !this.showOffline;
  this.render();

}

Friendlist.prototype.sortByNameReversed = function(a, b) {

  /*
   * Friendlist.sortByNameReversed
   * Sorts by online status and names reverse alphabetically second
   */

  return (Number(b.onlineStatus) - Number(a.onlineStatus))
    || b.name.toLowerCase().localeCompare(a.name.toLowerCase());

}

Friendlist.prototype.getSortFunction = function() {

  /*
   * Friendlist.getSortFunction
   * Returns the sort function that is currently applied
   */

  return this.sortFunction;

}

Friendlist.prototype.sortByName = function(a, b) {

  /*
   * Friendlist.sortByName
   * Sorts by online status and names alphabetically second
   */

  return (Number(b.onlineStatus) - Number(a.onlineStatus))
    || a.name.toLowerCase().localeCompare(b.name.toLowerCase());

}

export { Friendlist };
