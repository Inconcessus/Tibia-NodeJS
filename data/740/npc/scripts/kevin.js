import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";
import { BILL, BONES, MEASUREMENTS, MISSION, PASSAGE, POSTMAN, RANK, STAGE, UNIFORM } from "#data/player-storage/quests/postman.js";

const ITEM = Object.freeze({
  BONE: 2230,
  BILL: 2329,
  WALDO_POSTHORN: 2332,
  MARKWIN_LETTER: 2333,
  POST_HORN: 2078,
  POST_OFFICERS_HAT: 2665
});

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Kevin's lightweight conversation script.
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Greetings ${player.getName()}, what brings you here?`);
}

NPCScript.prototype.onDefocus = function() {
  this.say("Good bye.");
}

NPCScript.prototype.baseState = function*({ player }) {

  while(true) {
    let input = yield;

    if(this.matches(input, "name")) {
      this.say("My name is Kevin. Kevin Postner, that is.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I am the head of the Tibian Postmaster's Guild.");
      continue;
    }
    if(this.matches(input, "guild")) {
      this.say("We are a powerful organisation that is vital part of Tibian society. It's a honour and a privilege to be a member.");
      continue;
    }
    if(this.matches(input, "wally")) {
      this.say("Wally is my right hand, so to say. He is the head to our guilds office branch.");
      continue;
    }
    if(this.matches(input, "special", "operations")) {
      if(POSTMAN.getRank(player) < RANK.SPECIAL_OPERATIONS) {
        this.say("Sorry but I won't talk about this matter with someone of your rank.");
      } else {
        this.say("We have a secret branch, called 'the stamps of the gods'. They secretly supervise our members reliability and have an eye on certain groups of interest that want to gain influence over our guild.");
      }
      continue;
    }
    if(this.matches(input, "member")) {
      if(POSTMAN.getPassage(player) < PASSAGE.BLUEBEAR_TO_CARLIN) {
        this.say("We have high standards for our members. To rise in our guild is a difficult but rewarding task. Why do you ask? Are you interested in joining?");
        return this.joinState;
      }
      this.say(`You are already a member, ${player.getName()}.`);
      continue;
    }
    if(this.matches(input, "mission")) {
 {
      let nextState = this.handleMission(player);
      if(nextState !== null) {
        return nextState;
      }
      continue;
    }
    }
    if(this.matches(input, "advancement")) {
      if(POSTMAN.canAdvance(player)) {
        this.say("You are worthy indeed. Do you want to advance in our guild?");
        return this.advancementState;
      }
      this.say("Sorry, but you are not yet ready for advancement.");
      continue;
    }
    if(this.matches(input, "dress", "pattern")) {
      {
        let nextState = this.handleDressPattern(player);
        if(nextState !== null) {
          return nextState;
        }
      }
      continue;
    }
    if(this.matches(input, "postmaster")) {
      this.say("We are a powerful organisation that is vital part of Tibian society. It's a honour and a privilege to be a member.");
      continue;
    }
    if(this.matches(input, "academy")) {
      this.say("Ah, yes! One day I will found a postofficers academy. Perhaps with the help of our most able members. But rhats a task for another day.");
      continue;
    }
    if(this.matches(input, "branch")) {
      this.say("Well, thers the depot branch, the office brance, the delivery branch and some officers for special operations.");
      continue;
    }

  }

}

NPCScript.prototype.handleMission = function(player) {

  let passages = POSTMAN.getPassage(player);

  if(passages < 1) {
    this.say("You are not a member of our guild yet! We have high standards for our members. To rise in our guild is a difficult but rewarding task. Are you interested in joining?");
    return this.joinState;
  }

  let rank = POSTMAN.getRank(player);
  let availableRank = POSTMAN.getAvailableRank(player);
  let allMissions = POSTMAN.hasCompletedAllMissions(player);

  if(allMissions) {
    if(rank < availableRank) {
      this.say("Your eagerness is a virtue, young one, but first lets talk about advancement.");
    } else {
      this.say("You have mastered all our current missions. There's nothing left to be done ... for now.");
    }
    return null;
  }

  let markwin = POSTMAN.getMission(player, MISSION.MARKWIN_LETTER);
  if(markwin === STAGE.STARTED) {
    this.say("You are not done with your current mission. Deliver that letter to king Markwin. Please report back when you are ready.");
    return null;
  }
  if(markwin === STAGE.COMPLETE) {
    this.say("You have delivered that letter? You are a true postofficer. All over the land bards shall praise your name. There are no missions for you left right now.");
    POSTMAN.completeAllMissions(player);
    POSTMAN.setAvailableRank(player, RANK.ARCHPOSTMAN);
    return null;
  }

  let santa = POSTMAN.getMission(player, MISSION.SANTA_LETTERS);
  if(santa === STAGE.STARTED) {
    this.say("You are not done with your current mission. Deliver those letters to Santa. Please report back when you are ready.");
    return null;
  }
  if(santa === STAGE.COMPLETE) {
    this.say("You did it? I hope you did not catch a flu in the cold! However theres another mission for you. Are you interested?");
    return this.markwinMissionState;
  }

  if(POSTMAN.getMission(player, MISSION.SPECIAL_DELIVERY) === STAGE.STARTED && santa === STAGE.NOT_STARTED) {
    this.say("So are you ready for another Mission?");
    return this.specialMissionState;
  }

  let waldoSearch = POSTMAN.getMission(player, MISSION.WALDO_SEARCH);
  let waldoHorn = POSTMAN.getMission(player, MISSION.WALDO_HORN);
  if(waldoSearch === STAGE.STARTED && waldoHorn === STAGE.NOT_STARTED) {
    this.say("You are not done with your current mission. Search for the whereabout of Postofficer Waldo. Please report back when you are ready.");
    return null;
  }
  if(waldoHorn === STAGE.STARTED) {
    this.say("So Waldo is dead? This is grave news indeed. Did you recover his posthorn?");
    return this.waldoPosthornState;
  }

  let measurements = POSTMAN.getMeasurements(player);
  if(measurements > MEASUREMENTS.NOT_STARTED && measurements < MEASUREMENTS.COMPLETE) {
    this.say("You are not done with your current mission. We still need the measurements of several postofficers. Please report back when you are ready.");
    return null;
  }
  if(measurements === MEASUREMENTS.COMPLETE) {
    this.say("Once more you have impressed me! Are you willing to do another job?");
    return this.waldoMissionState;
  }

  let uniforms = POSTMAN.getMission(player, MISSION.UNIFORMS);
  if(uniforms > UNIFORM.NOT_STARTED && uniforms < UNIFORM.COMPLETE) {
    this.say("You are not done with your current mission. Make sure Hugo chief is tailoring our new uniforms. Please report back when you are ready.");
    return null;
  }
  if(uniforms === UNIFORM.COMPLETE) {
    this.say("Excellent! Another job well done! Would you accept another mission?");
    POSTMAN.setAvailableRank(player, RANK.GRAND_POSTMAN);
    return this.measurementsMissionState;
  }

  let present = POSTMAN.getMission(player, MISSION.DERMOT_PRESENT);
  if(present === STAGE.STARTED) {
    this.say("You are not done with your current mission. Deliver that present to Fibula. Please report back when you are ready.");
    return null;
  }
  if(present === STAGE.COMPLETE) {
    this.say("Splendid, I knew we could trust you. I would like to ask for your help in another matter. Are you interested?");
    return this.uniformMissionState;
  }

  let bones = POSTMAN.getMission(player, MISSION.BONES);
  if(bones >= BONES.COMPLETE) {
    this.say("You have made it! We have enough bones for the fund! You remind me of myself when I was young! Interested in another mission?");
    return this.presentMissionState;
  }
  if(bones > 0) {
    if(bones === BONES.STARTED) {
      this.say("Do you bring ONE bone for our officers' safety fund or ALL bones at once?");
      return this.firstBoneState;
    }
    this.say("Do you bring a bone for our officers' safety fund?");
    return this.boneState;
  }

  let bill = POSTMAN.getMission(player, MISSION.BRASSACRES_BILL);
  if(bill > BILL.NOT_STARTED && bill < BILL.BILLED) {
    this.say("You are not done with your current mission. Find David Brassacres and hand him that bill. Report when you are ready.");
    return null;
  }
  if(bill === BILL.BILLED) {
    this.say("You truly got him? Quite impressive. You are a very prommising candidate! I think I have another mission for you. Are you interested?");
    return this.boneMissionState;
  }

  let mailbox = POSTMAN.getMission(player, MISSION.FOLDA_MAILBOX);
  if(mailbox === STAGE.STARTED) {
    this.say("You are not done with your current mission. The mailbox is still not fixed. Report if you are ready.");
    return null;
  }
  if(mailbox === STAGE.COMPLETE) {
    this.say("Excellent, you got it fixed! This will teach this mailbox a lesson indeed! Are you interested in another assignment?");
    return this.foldaCompletionState;
  }

  if(passages < PASSAGE.COMPLETE) {
    this.say("You are not done with your current mission. Make sure all the passages are secure. Report if you are ready.");
    return null;
  }

  this.say("So you have finally made it! I did not think that you would have it in you ... However: are you ready for another assignment?");
  return this.mailboxMissionState;

}

NPCScript.prototype.joinState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("Hm, I might consider your proposal, but first you will have to prove your worth by doing some tasks for us. Are you willing to do that?");
  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("Excellent! Your first task will be quite simple. But you should better write my instructions down anyways. You can read and write?");
  if(!this.isConfirmation(yield)) {
    this.say("I am sorry, but being illiterate disqualifies you from joining.");
    return this.baseState;
  }

  this.say("So listen, you will check certain tours our members have to take to see if there is some trouble. First travel with Captain Bluebear's ship from Thais to Carlin, understood?");
  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("Excellent! Once you have done that you will travel with Uzon to Edron. You will find him in the Femor Hills. Understood?");
  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("Fine, fine! Next, travel with Captain Seahorse to the city of Venore. Understood?");
  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("Good! Finally, find the technomancer Brodrosch and travel with him to the Isle of Cormaya. After this passage report back to me here. Understood?");
  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyyone.");
    return this.baseState;
  }

  this.say("Ok, remember: the Tibian mail service puts trust in you! Don't fail and report back soon. Just tell me about your MISSION.");
  POSTMAN.startPassages(player);

  return this.baseState;

}

NPCScript.prototype.mailboxMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("I thought so. The mail service is not for just anyone.");
    return this.baseState;
  }

  this.say("I am glad to hear that. One of our mailboxes was reported to be jammed. It is located on the so called 'mountain' on the isle Folda. Get a crowbar and fix the mailbox. Report about your mission when you have done so.");
  POSTMAN.startMission(player, MISSION.FOLDA_MAILBOX);

  return this.baseState;

}

NPCScript.prototype.foldaCompletionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  this.say("For your noble deeds I grant you the title Assistant Postofficer. All Postofficers will charge you less money from now on. After every second mission ask me for an ADVANCEMENT. Your next task will be a bit more challenging. Do you feel ready for it?");
  POSTMAN.enroll(player, RANK.ASSISTANT);
  POSTMAN.setAvailableRank(player, RANK.ASSISTANT);

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  this.say("I need you to deliver a bill to the stage magician David Brassacres. He's hiding from his creditors somewhere in Venore. It's likely you will have to trick him somehow to reveal his identity. Report back when you delivered this bill.");
  gameServer.world.exchangeSystem.giveItems(player, ITEM.BILL, 1);
  POSTMAN.setMission(player, MISSION.BRASSACRES_BILL, BILL.ASKED);

  return this.baseState;

}

NPCScript.prototype.boneMissionState = function*({ player }) {

  if(this.isConfirmation(yield)) {
    this.say("Ok, listen: we have some serious trouble with agressive dogs lately. We have accumulated some bones as a sort of pacifier but we need more. Collect 20 Bones like the one in my room to the left and report here.");
    POSTMAN.setMission(player, MISSION.BONES, BONES.STARTED);
  } else {
    this.say("Too bad, perhaps another time then.");
  }

  return this.baseState;

}

NPCScript.prototype.firstBoneState = function*({ player }) {

  let input = yield;

  if(this.matches(input, "one")) {
    return yield* this.takeOneBone(player);
  }

  if(input !== "all") {
    this.say("You have no suitable bone with you. Too bad, but you surely will find some more.");
    return this.baseState;
  }

  this.say("Are you sure you have collected all the 20 bones needed?");

  if(!this.isConfirmation(yield) || !gameServer.world.exchangeSystem.takeItems(player, ITEM.BONE, 20)) {
    this.say("You have not enough bones with you. Too bad, but you surely will find some more.");
    return this.baseState;
  }

  this.say("You have collected all the 20 bones needed. Excellent! Now let's talk about further missions if you are interested.");
  POSTMAN.setMission(player, MISSION.BONES, BONES.COMPLETE);
  POSTMAN.setAvailableRank(player, RANK.POSTMAN);

  return this.baseState;

}

NPCScript.prototype.boneState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("You have no suitable bone with you. Too bad, but you surely will find some more.");
    return this.baseState;
  }

  return yield* this.takeOneBone(player);

}

NPCScript.prototype.takeOneBone = function*(player) {

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM.BONE, 1)) {
    this.say("You have no suitable bone with you. Too bad, but you surely will find some more.");
    return this.baseState;
  }

  let collected = POSTMAN.getMission(player, MISSION.BONES);
  POSTMAN.setMission(player, MISSION.BONES, collected + 1);

  if(collected === 20) {
    this.say("You have collected all the 20 bones needed. Excellent! Now let's talk about further missions if you are interested.");
    POSTMAN.setAvailableRank(player, RANK.POSTMAN);
  } else {
    this.say(`Excellent! You have collected ${collected} bones. Just report about your mission again if you find more.`);
  }

  return this.baseState;

}

NPCScript.prototype.presentMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  if(POSTMAN.canAdvance(player)) {
    this.say("Your eagerness is a virtue, young one, but first lets talk about advancement.");
    return this.baseState;
  }

  this.say("Since I am convinced I can trust you, this time you must deliver a valuable present to Dermot on Fibula. Do NOT open it!!! You will find the present behind the door here on the lower right side of this room.");
  POSTMAN.startMission(player, MISSION.DERMOT_PRESENT);

  return this.baseState;

}

NPCScript.prototype.uniformMissionState = function*({ player }) {

  if(this.isConfirmation(yield)) {
    this.say("Ok. We need a new set of uniforms, and only the best will do for us. Please travel to Venore and negotiate with Hugo Chief a contract for new uniforms.");
    POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.ASK_HUGO);
  } else {
    this.say("Too bad, perhaps another time then.");
  }

  return this.baseState;

}

NPCScript.prototype.handleDressPattern = function(player) {

  let uniforms = POSTMAN.getMission(player, MISSION.UNIFORMS);

  if(uniforms === UNIFORM.ASK_KEVIN_ABOUT_PATTERN) {
    this.say("Oh yes, where did we get that from ...? Let's see, first ask the great technomancer in Kazordoon for the technical details. Return here afterwards.");
    POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.ASK_TALPHION);
  } else if(uniforms === UNIFORM.REPORT_TALPHION) {
    this.say("The mail with Talphion's instructions just arrived. I remember we asked Queen Eloise of Carlin for the perfect colours. Go there, ask her about the UNIFORMS and report back here.");
    POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.ASK_ELOISE);
  } else if(uniforms === UNIFORM.REPORT_ELOISE) {
    this.say("The queen has sent me the samples we needed. The next part is tricky. We need the uniforms to emanate some odor that dogs hate.The dog with the best 'taste' in that field is Noodles, the dog of King Tibianus. Do you understand so far?");
    return this.noodlesMissionState;
  } else if(uniforms === UNIFORM.REPORT_NOODLES) {
    this.say("Fine, fine. I think that should do it. Tell Hugo that we order those uniforms. The completed dress pattern will soon arrive in Venore. Report to me when you have talked to him.");
    POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.ORDER_FROM_HUGO);
  }

  return null;

}

NPCScript.prototype.noodlesMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps you can try doing it some other time then.");
    return this.baseState;
  }

  this.say("Good. Go there and find out what taste he dislikes most: moldy cheese, a piece of fur or a bananaskin. Tell him to SNIFF, then the object. Show him the object and ask 'Do you like that?'. DONT let the guards know what you are doing.");
  POSTMAN.setMission(player, MISSION.UNIFORMS, UNIFORM.TEST_NOODLES);
  POSTMAN.setNoodlesDislike(player, Math.floor(Math.random() * 3) + 1);

  return this.baseState;

}

NPCScript.prototype.measurementsMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  if(POSTMAN.canAdvance(player)) {
    this.say("Your eagerness is a virtue, young one, but first let's talk about advancement.");
    return this.baseState;
  }

  this.say("Good, so listen. Hugo Chief informed me that he needs the measurements of our postofficers. Go and bring me the measurements of Ben, Lokur, Dove, Liane, Chrystal and Olrik.");
  POSTMAN.startMeasurements(player);

  return this.baseState;

}

NPCScript.prototype.waldoMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  this.say("Ok but your next assignment might be dangerous. Our Courier Waldo has been missing for a while. I must assume he is dead. Can you follow me so far?");

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps you will try some other time then.");
    return this.baseState;
  }

  this.say("Find out about his whereabouts and retrieve him or at least his posthorn. He was looking for a new underground passage that is rumoured to be found underneath the troll-infested Mountain east of Thais.");
  POSTMAN.startMission(player, MISSION.WALDO_SEARCH);

  return this.baseState;

}

NPCScript.prototype.waldoPosthornState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, go and look for it.");
    return this.baseState;
  }

  if(!gameServer.world.exchangeSystem.takeItems(player, ITEM.WALDO_POSTHORN, 1)) {
    this.say("Hm, no, you don't have it. Too bad, go and look for it.");
    return this.baseState;
  }

  this.say("Thank you. We will honour this. Your next mission will be a very special one. Good thing you are a special person as well. Are you ready?");
  POSTMAN.startMission(player, MISSION.SPECIAL_DELIVERY);
  POSTMAN.setAvailableRank(player, RANK.SPECIAL_OPERATIONS);

  return this.specialMissionState;

}

NPCScript.prototype.specialMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  if(POSTMAN.canAdvance(player)) {
    this.say("Your eagerness is a virtue, young one, but first lets talk about advancement.");
    return this.baseState;
  }

  this.say("So listen well. Behind the lower left door you will find a bag. The letters in the bag are for none other than Santa Claus! Deliver them to his house on the isle of Vega, USE the bag on his mailbox and report back here.");
  POSTMAN.startMission(player, MISSION.SANTA_LETTERS);

  return this.baseState;

}

NPCScript.prototype.markwinMissionState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    this.say("Too bad, perhaps another time then.");
    return this.baseState;
  }

  this.say("Excellent. Here is a letter for you to deliver. Well, to be honest, no one else volunteered. It's a letter from the mother of Markwin, the king of Mintwallin. Deliver that letter to him, but note that you will not be welcome there.");
  gameServer.world.exchangeSystem.giveItems(player, ITEM.MARKWIN_LETTER, 1);
  POSTMAN.startMission(player, MISSION.MARKWIN_LETTER);

  return this.baseState;

}

NPCScript.prototype.advancementState = function*({ player }) {

  if(!this.isConfirmation(yield)) {
    return this.baseState;
  }

  let rank = POSTMAN.getAvailableRank(player);

  switch(rank) {
    case RANK.POSTMAN:
      this.say("I grant you the title of postman. You are now a full member of our guild. Here have your own officers hat and wear it with pride.");
      POSTMAN.enroll(player, rank);
      gameServer.world.exchangeSystem.giveItems(player, ITEM.POST_OFFICERS_HAT, 1);
      break;
    case RANK.GRAND_POSTMAN:
      this.say("From now on it shall be known that you are a grand postman. You are now a privileged member until the end of days. Most captains around the world have an agreement with our guild to transport our privileged members, like you, for less gold.");
      POSTMAN.enroll(player, rank);
      break;
    case RANK.SPECIAL_OPERATIONS:
      this.say("From now on you are a grand postman for special operations. You are an honoured member of our guild and earned the privilege of your own post horn. Here, take it.");
      POSTMAN.enroll(player, rank);
      gameServer.world.exchangeSystem.giveItems(player, ITEM.POST_HORN, 1);
      break;
    case RANK.ARCHPOSTMAN:
      this.say("I grant you the title of archpostman. You are a legend in our guild. As privilege of your newly aquired status you are allowed to make use of certain mailboxes in dangerous areas. Just look out for them and you'll see.");
      POSTMAN.enroll(player, rank);
      break;
  }

  return this.baseState;

}

NPCScript.prototype.onBusy = function() {
  this.say("Please wait a moment.");
}

NPCScript.prototype.onIdle = function() {
  this.say("How rude!");
}

NPCScript.prototype.onAbandon = NPCScript.prototype.onIdle;

export { NPCScript };
