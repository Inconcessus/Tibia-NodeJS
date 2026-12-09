import CONST from "#const/constants.json" with { "type": "json" };
import { PLAYER_STORAGE } from "#data/player-storage/identifiers.js";
import { Player } from "#player/player.js";

// The action ids of the five instruments, in the order they must be played; they share one unique id
// that routes them here, and any other action id under that uid is an off-melody instrument
const SEQUENCE = [ 5301, 5302, 5303, 5304, 5305 ];

// Each instrument always sounds its own colour: yellow, red, blue, purple, white in playing order
const NOTES = [
  CONST.EFFECT.MAGIC.SOUND_YELLOW,
  CONST.EFFECT.MAGIC.SOUND_RED,
  CONST.EFFECT.MAGIC.SOUND_BLUE,
  CONST.EFFECT.MAGIC.SOUND_PURPLE,
  CONST.EFFECT.MAGIC.SOUND_WHITE
];

// Every other instrument sounds green
const OTHER_NOTE = CONST.EFFECT.MAGIC.SOUND_GREEN;

// How far each player has played into the melody, forgotten when they leave or play out of order
const progress = new WeakMap();

export function play(player, item) {

  /*
   * play
   * Plays one instrument. It always sounds its own colour; playing all five in order opens the door,
   * and playing anything out of order silently starts the melody over
   */

  if(!(player instanceof Player)) {
    return false;
  }

  let actionId = item.getActionId();
  let index = SEQUENCE.indexOf(actionId);

  // Sound the instrument's own colour whatever the order, and whether or not the door is already open
  let note = OTHER_NOTE;

  if(index !== -1) {
    note = NOTES[index];
  }

  gameServer.world.sendMagicEffect(item.getPosition(), note);

  // Any note played after the melody rang true seals the door again and starts from nothing
  if(player.storage.getStorage(PLAYER_STORAGE.ANKRAHMUN_TOMBS_MUSIC) !== null) {
    player.removeStorage(PLAYER_STORAGE.ANKRAHMUN_TOMBS_MUSIC);
    return true;
  }

  let step = 0;

  if(progress.has(player)) {
    step = progress.get(player);
  }

  // The awaited note advances the melody; anything else sends it right back to the beginning, so the
  // opening note only counts from a clean start (as in the source's unconditional reset rules)
  if(actionId !== SEQUENCE[step]) {
    progress.delete(player);
    return true;
  }

  step++;

  // Still more of the melody to play
  if(step < SEQUENCE.length) {
    progress.set(player, step);
    return true;
  }

  // The whole melody has rung true: the door opens until the melody is forgotten again
  progress.delete(player);
  player.setStorage(PLAYER_STORAGE.ANKRAHMUN_TOMBS_MUSIC, 1);

  return true;

}

export function leave(trigger, creature) {

  /*
   * leave
   * Leaving the chamber through its forcefield forgets the melody, sealing the door again
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  let destination = trigger.getDestination();

  if(destination === null) {
    return false;
  }

  progress.delete(creature);
  creature.removeStorage(PLAYER_STORAGE.ANKRAHMUN_TOMBS_MUSIC);

  return gameServer.world.creatureHandler.teleportCreatureEffect(creature, destination);

}
