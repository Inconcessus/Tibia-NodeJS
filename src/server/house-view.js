const HouseView = function(definition, lease, ownerName) {

  /*
   * Class HouseView
   * The public view of one house: its static catalog facts joined to the lease that owns it. A
   * house with no lease is simply available, and the heavy tile contents of a lease never leave here
   */

  this.definition = definition;

  // The stored lease of the current tenant, or null when the house is available
  this.lease = lease;

  // The owner resolved to a name by the server, or null when the house is available
  this.ownerName = ownerName;

}

HouseView.prototype.isOwned = function() {

  /*
   * HouseView.isOwned
   * Returns whether the house currently has a tenant
   */

  return this.lease !== null;

}

HouseView.prototype.getPaidUntil = function() {

  /*
   * HouseView.getPaidUntil
   * Returns the timestamp the rent is paid until, or null when the house is available
   */

  if(this.lease === null) {
    return null;
  }

  return this.lease.rentPaidUntil;

}

HouseView.prototype.getRentedSince = function() {

  /*
   * HouseView.getRentedSince
   * Returns the timestamp the current lease began, or null when the house is available
   */

  if(this.lease === null) {
    return null;
  }

  return this.lease.rentedSince;

}

HouseView.prototype.toJSON = function() {

  /*
   * HouseView.toJSON
   * Returns the public view a house listing shows for one house
   */

  return new Object({
    "id": this.definition.id,
    "name": this.definition.name,
    "description": this.definition.description,
    "rent": this.definition.rent,
    "size": this.definition.size,
    "beds": this.definition.beds,
    "rooms": this.definition.rooms,
    "floors": this.definition.floors,
    "area": this.definition.area,
    "city": this.definition.city,
    "guildhall": this.definition.guildhall,
    "premium": this.definition.premium,
    "shop": this.definition.shop,
    "entry": this.definition.entry,
    "owned": this.isOwned(),
    "owner": this.ownerName,
    "paidUntil": this.getPaidUntil(),
    "rentedSince": this.getRentedSince()
  });

}

export { HouseView };
