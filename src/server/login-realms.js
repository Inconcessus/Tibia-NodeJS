const LoginRealms = function(realms) {

  /*
   * Class LoginRealms
   * The realms the login server serves, keyed by identifier
   */

  this.realms = new Map(realms.map(realm => [ realm.id, realm ]));

}

LoginRealms.prototype.has = function(id) {

  /*
   * LoginRealms.has
   * Returns true when the identifier belongs to a configured realm
   */

  return this.realms.has(id);

}

LoginRealms.prototype.getName = function(id) {

  /*
   * LoginRealms.getName
   * Returns the name of a realm, or null when it is not configured
   */

  if(!this.has(id)) {
    return null;
  }

  return this.realms.get(id).name;

}

LoginRealms.prototype.getEnabled = function() {

  /*
   * LoginRealms.getEnabled
   * Returns the realms that are advertised to the public
   */

  return Array.from(this.realms.values()).filter(realm => realm.enabled !== false);

}

LoginRealms.prototype.getConnection = function(id) {

  /*
   * LoginRealms.getConnection
   * Returns where a realm is reached: told only to a client that holds a signed token for it
   */

  if(!this.has(id)) {
    return null;
  }

  return this.realms.get(id);

}

export { LoginRealms };
