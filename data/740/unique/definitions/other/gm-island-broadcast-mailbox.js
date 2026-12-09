export default function postBroadcast(player, mailbox, item, source, sourceIndex) {

  /*
   * postBroadcast
   * Delivers a parcel or letter posted by staff to every character, the sender included
   */

  gameServer.world.mailSystem.broadcast(player, item, source, sourceIndex);

}
