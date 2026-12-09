import CONST from "#const/constants.json" with { "type": "json" };
import { Player } from "#player/player.js";
import { Position } from "#core/position.js";

const FIRE = 1487;

// The ring of fires around the spike sword
const FIRE_POSITIONS = new Array(
  new Position(32100, 32084, 8),
  new Position(32101, 32084, 8),
  new Position(32102, 32084, 8),
  new Position(32100, 32085, 8),
  new Position(32102, 32085, 8),
  new Position(32100, 32086, 8),
  new Position(32101, 32086, 8),
  new Position(32102, 32086, 8)
);

// Primed by the first hidden trigger and kept until the server restarts
let primed = false;

export function enterPrime(trigger, creature) {

  /*
   * enterPrime
   * A player stepping on the first hidden trigger primes the spike sword chamber
   */

  if(!(creature instanceof Player)) {
    return false;
  }

  primed = true;

  return true;

}

export function enterClear(trigger, creature) {

  /*
   * enterClear
   * Once primed, a player stepping on the second hidden trigger takes the spike sword and dims its fires
   */

  if(!(creature instanceof Player) || !primed) {
    return false;
  }

  if(!gameServer.world.getTileFromWorldPosition(new Position(32102, 32084, 8)).hasItem(FIRE)) {
    return false;
  }

  let swordPosition = new Position(32101, 32085, 8);

  gameServer.world.getTileFromWorldPosition(swordPosition).removeItem(2383);
  gameServer.world.sendMagicEffect(swordPosition, CONST.EFFECT.MAGIC.MAGIC_RED);

  // Every fire dies down to a small fire (1489)
  for(let position of FIRE_POSITIONS) {

    let fire = gameServer.world.getTileFromWorldPosition(position).getItem(FIRE);

    if(fire !== null) {
      fire.transform(1489);
    }

  }

  return true;

}
