const VOICE_MODE = Object.freeze({
  SAY: "say",
  YELL: "yell",
  WHISPER: "whisper"
});

const MonsterVoice = function(data) {

  /*
   * Class MonsterVoice
   * Wrapper for monster sayings
   */

  this.interval = data.interval;
  this.chance = data.chance;
  this.lines = [
    ...(data.texts ?? []).map(text => ({ text, mode: VOICE_MODE.SAY })),
    ...(data.yells ?? []).map(text => ({ text, mode: VOICE_MODE.YELL })),
    ...(data.whispers ?? []).map(text => ({ text, mode: VOICE_MODE.WHISPER }))
  ];

}

MonsterVoice.prototype.getInterval = function() {

  /*
   * MonsterVoice.getInterval
   * Returns the interval between two sayings of the monster
   */

  return this.interval;

}

MonsterVoice.prototype.roll = function() {

  /*
   * MonsterVoice.roll
   * Rolls chance to check if monster should speak
   */

  return this.chance.roll();

}

MonsterVoice.prototype.getRandomLine = function() {

  /*
   * MonsterVoice.getRandomLine
   * Returns a random configured line with its speech mode
   */

  return this.lines.random();

}

export { MonsterVoice, VOICE_MODE };
