import { NPCScript as BaseNPCScript } from "#npc/npc-script.js";

const NPCScript = function(npc) {

  /*
   * NPCScript
   * Initializes Edowir, the astrologer of the white flower temple
   */

  BaseNPCScript.call(this, npc);

}

NPCScript.prototype = Object.create(BaseNPCScript.prototype);
NPCScript.prototype.constructor = NPCScript;

NPCScript.prototype.onFocus = function(player) {
  this.say(`Oh, hello ${player.getName()}! How nice of you to visit an old man like me.`);
}

NPCScript.prototype.onBusy = function(player) {
  this.say(`Be patient ${player.getName()}. Learn to listen, listen to learn.`);
}

NPCScript.prototype.onDefocus = function(player) {
  this.say("Come back whenever you're in need of wisdom.");
}

NPCScript.prototype.onIdle = NPCScript.prototype.onDefocus;

NPCScript.prototype.onAbandon = function(player) {
  this.say("Come back whenever you're in need of wisdom.");
}

NPCScript.prototype.baseState = function*() {

  /*
   * NPCScript.baseState
   * The one subject on which the old astrologer runs out of wisdom
   */

  while(true) {

    let input = yield;

    if(this.matches(input, "how", "are", "you")) {
      this.say("I am fine, thank you.");
      continue;
    }
    if(this.matches(input, "sell")) {
      this.say("I sell nothing, but I share my wisdom now and then.");
      continue;
    }
    if(this.matches(input, "job")) {
      this.say("I gather wisdom and knowledge. I am also an astrologer.");
      continue;
    }
    if(this.matches(input, "name")) {
      this.say("I am Edowir, but don't worry about remembering my name. I will forget your name as well.");
      continue;
    }
    if(this.matches(input, "edowir")) {
      this.say("That's me, but don't worry about remembering my name. I will forget your name as well.");
      continue;
    }
    if(this.matches(input, "time")) {
      this.say("Time is a pillar and our lives wind around it like vine.");
      continue;
    }
    if(this.matches(input, "help")) {
      this.say("I would like to help you. What is your problem?");
      continue;
    }
    if(this.matches(input, "monster")) {
      this.say("Man or monster, the difference is often just a matter of hides and scales.");
      continue;
    }
    if(this.matches(input, "dungeon")) {
      this.say("Dungeons are a place of danger, not of joy. Keep that in mind on your travels.");
      continue;
    }
    if(this.matches(input, "sewer")) {
      this.say("Sewers are sometimes the safer ways to get where you want to.");
      continue;
    }
    if(this.matches(input, "god")) {
      this.say("Learn about the gods to learn from the gods.");
      continue;
    }
    if(this.matches(input, "king")) {
      this.say("Kings are children adorned with crowns.");
      continue;
    }
    if(this.matches(input, "bozo") || this.matches(input, "joke") || this.matches(input, "jester")) {
      this.say("Who laughs last, thinks slowest.");
      continue;
    }
    if(this.matches(input, "rumour") || this.matches(input, "gossip")) {
      this.say("Rumours are an unsafe path to follow.");
      continue;
    }
    if(this.matches(input, "weapon")) {
      this.say("Those who live by the sword get shot by those who don't.");
      continue;
    }
    if(this.matches(input, "magic", "metal")) {
      this.say("There are sevral kinds of magic metals in our world, the best known are called Mesh Kaha Rogh, Za'Kalortith, Uth'Byth, Uth'Morc, Uth'Amon, Uth'Maer, Uth'Doon, and Zatragil.");
      continue;
    }
    if(this.matches(input, "magic", "items")) {
      this.say("Magic items are numerous. If you would like some details, please ask me about a specific item.");
      continue;
    }
    if(this.matches(input, "magic")) {
      this.say("I believe that true love is stronger than all magic, don't you agree?");
      continue;
    }
    if(this.matches(input, "old", "temple")) {
      this.say("In the old days the underground temple was built for the glory of Banor after a victory over the orcish hordes. It is now an abandoned and dreary place overrun by rotworms.");
      continue;
    }
    if(this.matches(input, "old") || this.matches(input, "age")) {
      this.say("Growing old is mandatory, growing up is optional.");
      continue;
    }
    if(this.matches(input, "tibia")) {
      this.say("If Tibia is a fallen god, does that makes us the maggots crawling on it?");
      continue;
    }
    if(this.matches(input, "castle")) {
      this.say("A strong wall may protect from an assault, but what will protect you from the enemy within?");
      continue;
    }
    if(this.matches(input, "muriel") || this.matches(input, "sorcerer")) {
      this.say("Mages claim to be be wise, but how wise can it be to sacrifice your life to books and scrolls and not for the people?");
      continue;
    }
    if(this.matches(input, "elane") || this.matches(input, "paladin")) {
      this.say("A paladin is more than just a knight armed with a bow and some spells, though most seem to be unaware of that fact.");
      continue;
    }
    if(this.matches(input, "marvik") || this.matches(input, "druid")) {
      this.say("Druids seek enlightenment in nature, but they often just find what they brought with them.");
      continue;
    }
    if(this.matches(input, "nightmare", "knight")) {
      this.say("The Nightmare Knights were an ancient order dedicated to fight evil. They were  guided by prophetic dreams. The order ceased to exist after their war against the Brotherhood of Bones.");
      continue;
    }
    if(this.matches(input, "gregor") || this.matches(input, "knight")) {
      this.say("Knights could be artists, but tend to become sellswords.");
      continue;
    }
    if(this.matches(input, "necromant", "nectar")) {
      this.say("There is no such thing, believe me. The dead don't care for taste.");
      continue;
    }
    if(this.matches(input, "goshnar")) {
      this.say("The Necromant King. He is dead forever, and that is the nicest thing I can say about him. May he rot in his tomb.");
      continue;
    }
    if(this.matches(input, "necromant")) {
      this.say("How could they try to understand death, if they don't care to understand life?");
      continue;
    }
    if(this.matches(input, "brotherhood", "bone")) {
      this.say("This brotherhood was an secret society of necromancers and followers of purest evil. They were vanquished long ago by their arch-enemies, the Nightmare Knights.");
      continue;
    }
    if(this.matches(input, "pits", "inferno")) {
      this.say("An infernal place in which the nightmare knights created a base to fight the minions of evil. It was lost when the Ruthless Seven conquered it.");
      continue;
    }
    if(this.matches(input, "ruthless", "seven")) {
      this.say("They are more than a myth, they are a horrible reality. It is possible that they still reside in the pits of inferno.");
      continue;
    }
    if(this.matches(input, "sternum")) {
      this.say("Behind the mountain lies a land of great danger.");
      continue;
    }
    if(this.matches(input, "mintwallin")) {
      this.say("The underground city of the minotaurs can be reached through a dangerous passage from the old temple.");
      continue;
    }
    if(this.matches(input, "carlin")) {
      this.say("A city in the far north. It separated from the Thaian kingdom about 100 years ago. Now it is ruled by a dynasty of queens.");
      continue;
    }
    if(this.matches(input, "thais")) {
      this.say("Thais is the capital of an ancient human kingdom. Once its rule was more or less undisputed. In the years the strength of the thaian kingdom eroded by different events.");
      continue;
    }
    if(this.matches(input, "ab", "dendriel")) {
      this.say("Although lovely, the city of the elves lacks the grace and the vibrance of the elven cities of old. The elves are still working on improvement of their settlement.");
      continue;
    }
    if(this.matches(input, "shadowthorn")) {
      this.say("The elves of shadowthorn are hosile to intruders. Their Kuridai leaders practise some sinister cults and the other castes are more their minions then their equals.");
      continue;
    }
    if(this.matches(input, "castes")) {
      this.say("The elven society is divdided into certain cates, the cenath, the kuridai, the deaisim, the abdaisim and the legendary theshial.");
      continue;
    }
    if(this.matches(input, "cenath")) {
      this.say("The cenath favour magic above all other. They are the keeper of elven lore and wisdom. They are resposible for the astounding feats of druidic magic the elves are capable of.");
      continue;
    }
    if(this.matches(input, "kuridai")) {
      this.say("The Kuridai are the craftsmen and warriors of elvenkind. They are allways moving, allways sheming. They are the most agressive elves and distrust outsiders. An utsider might be each non-Kuridai to them.");
      continue;
    }
    if(this.matches(input, "deraisim")) {
      this.say("One could call the Deraisim the scouts and rangers of elvenkind. Although all elves are formidable in that area, the Deraisim excell them all.");
      continue;
    }
    if(this.matches(input, "abdaisim")) {
      this.say("The Abdaisim are what humans would call 'independent elves'. They take shelter wherever they might find it, are wanderers and explorers. They only keep loose contact with the elven society.");
      continue;
    }
    if(this.matches(input, "teshial")) {
      this.say("Its said that those elves were the masters of the dreams. Which many consider as a special brand of magic. However they seem to have vanished from the face of tibia ages ago and their fate is unknown.");
      continue;
    }
    if(this.matches(input, "kazordoon")) {
      this.say("The ancient fortrescity of the dwarf was carved into the mountain known as 'the big old one'. Its quite hidden and heavily guarded to withstand any assault.");
      continue;
    }
    if(this.matches(input, "dwarf") || this.matches(input, "dwarv")) {
      this.say("The small but strong dwarves are tireless workers and fierce warriors. They are familiar with several crafts and mastered most of them. In our days their smithing skills are rivaled only by those of the cyclopses.");
      continue;
    }
    if(this.matches(input, "cyclops")) {
      this.say("Cyclopses are seen as the smithes of blog, whom they call 'the ragehammer' or 'ragehammerer'. Indeed their skills create mostly crude and nasty looking weapons and armor which are incredicle effective nontheles.");
      continue;
    }
    if(this.matches(input, "blog")) {
      this.say("Blog is the god of rage and fierce battle. Hes also the patron of power, although a power to opress and bully others around. He is the son of Zathroth and one of the tibian suns.");
      continue;
    }
    if(this.matches(input, "zathroth")) {
      this.say("Zathroth is the dark twin of Uman. They are one and they are two seperate entities. We mortals can't realy grasp this concept. He is the patron of dark magic and even darker secrets, the lust for dominance through cunning, and manipulation.");
      continue;
    }
    if(this.matches(input, "venore")) {
      this.say("Venore is a center of commerce and trade. Its ambitous trade-barons are nominaly subjects of the thaian kingdom.");
      continue;
    }
    if(this.matches(input, "paradox", "tower")) {
      this.say("The paradox Tower was home of a mighty but mad wizard. Its said that only the cunning and mad can brave the tests of that tower to gain its treasures.");
      continue;
    }
    if(this.matches(input, "ridler")) {
      this.say("As far as I can tell this creature is not fond of cheaters and wont allow them to pass his tests.");
      continue;
    }
    if(this.matches(input, "mesh", "kaha", "rogh")) {
      this.say("The so called singing steel causes a constant humming while its forged. It's said its a sign that it absorbs magic powers in the process and its probably easy to enchant it. However the secret where to mine or how to creat this ore is lost in time.");
      continue;
    }
    if(this.matches(input, "za", "kalortith")) {
      this.say("This is the metal of 'evil'. The hell forged iron no ordinary flames can melt. Its rumored to be harvestet in hell from iron rocks in which damned souls were imprisoned.");
      continue;
    }
    if(this.matches(input, "uth", "byth")) {
      this.say("This steel absorbs magic, its of inferior quality compared to ordinary steel but its absorbing qualities make it important though.");
      continue;
    }
    if(this.matches(input, "uth", "morc")) {
      this.say("What makes this black steel special is its lightness and special property of lacking the common steel 'noise'. Its also called silent steel or thiefs steel for that reason.");
      continue;
    }
    if(this.matches(input, "uth", "amon")) {
      this.say("The luminescent brightsteel is used for artwork mainly. In ancient times items of great magic power were created using the brightsteel. Those secrets were lost with the races which hold them as their secrets.");
      continue;
    }
    if(this.matches(input, "uth", "maer")) {
      this.say("The dwarfs call it heartiron and claim its part of the heart of the big old one. Therefore is sacred and its use is limited and regulated.");
      continue;
    }
    if(this.matches(input, "uth", "doon")) {
      this.say("The dwarfen high steel is relatively common but expensive and still hard to come by. The elite dwarfen weaponary and armors are made of Uth'Doon.");
      continue;
    }
    if(this.matches(input, "zatragil")) {
      this.say("The so called dreamsilver is a legendary metal. Almost everything we know about it are rumours only.");
      continue;
    }
    if(this.matches(input, "plains", "havoc")) {
      this.say("Somewhere in the Plains of Havoc, where the Necromant King was defeated lies the secret entrance to the pits of inferno.");
      continue;
    }
    if(this.matches(input, "excalibug")) {
      this.say("The ancient dwarfen kings forged it using magic metal , which they took from cyclopses who found it in the heart of a fallen star.");
      continue;
    }
    if(this.matches(input, "rookgaard")) {
      this.say("It was on rookgaard where the soul vortex appeared. The Thaian kingdom holds an outpost there to protect the vortex and to guide the newly arrived souls.");
      continue;
    }
    if(this.matches(input, "soul", "vortex")) {
      this.say("The gods created the vortex to guide powerful souls to our world so they might join the battle for creation.");
      continue;
    }
    if(this.matches(input, "bronze", "amulet")) {
      this.say("Some creatures are able to attack your magic power rather than your lifeforce. This amulet bestows some protection on you against those attacks.");
      continue;
    }
    if(this.matches(input, "silver", "amulet")) {
      this.say("This amulet purifies your blood. It will reduce the damage caused by poison.");
      continue;
    }
    if(this.matches(input, "platinum", "amulet")) {
      this.say("These powerful amulets are usually blessed by some god. They offer additional armour and protection.");
      continue;
    }
    if(this.matches(input, "strange", "talisman")) {
      this.say("These amulets protect you from harm taken by energy attacks and magic fields.");
      continue;
    }
    if(this.matches(input, "amulet", "life")) {
      this.say("These amulets were created and enchanted by powerful magicians and priests. They protect both body and soul from the losses caused by the trauma of death.");
      continue;
    }
    if(this.matches(input, "stone", "skin", "amulet")) {
      this.say("Though they possess only a few charges, stone skin amulets are sought after because they offer complete protection from physical damage.");
      continue;
    }
    if(this.matches(input, "dragon", "necklace")) {
      this.say("The core piece of these amulets is a little dragon scale. It protects against fire damage to some extent.");
      continue;
    }
    if(this.matches(input, "garlic", "necklace")) {
      this.say("This charm, feared and despised by the undead, protects your lifeforce from lifedraining powers.");
      continue;
    }
    if(this.matches(input, "elven", "amulet")) {
      this.say("These ancient elven artifacts are highly enchanted and grant some protection against any each form of damage.");
      continue;
    }
    if(this.matches(input, "shielding", "amulet")) {
      this.say("These amulets are a more powerful version of the elven amulets. They were created by a race long gone from this plane and offer significant protection against every kind of damage.");
      continue;
    }
    if(this.matches(input, "mightring")) {
      this.say("This ring will give you limited protection against any kind of damage.");
      continue;
    }
    if(this.matches(input, "swordring")) {
      this.say("This ring will increase your skill when wielding swords.");
      continue;
    }
    if(this.matches(input, "axering")) {
      this.say("This ring will increase your skill when wielding any kind of axe.");
      continue;
    }
    if(this.matches(input, "clubring")) {
      this.say("This ring will increase your skill when wielding a club weapon.");
      continue;
    }
    if(this.matches(input, "powerring")) {
      this.say("This kind of ring will increase your skill when fighting with bare hands.");
      continue;
    }
    if(this.matches(input, "timering")) {
      this.say("These rings warp the fabric of time, greatly enhancing your running speed.");
      continue;
    }
    if(this.matches(input, "lifering")) {
      this.say("These rings improve your regenerative powers, accelerating the recovery of both your mana and your lifeforce.");
      continue;
    }
    if(this.matches(input, "ring", "healing")) {
      this.say("This ring increases the rate with which you heal your physical wounds.");
      continue;
    }
    if(this.matches(input, "stealthring")) {
      this.say("These rings were created by an ancient, long forgotten race. It is said they valued secrecy above all. They used these magic rings to make themselves invisible.");
      continue;
    }
    if(this.matches(input, "dwarvenring")) {
      this.say("Actually rings of this kind are not created by dwarves. However, if you wear one you can drink as though you were a dwarf. They give you partial immunity against drunkenness.");
      continue;
    }
    if(this.matches(input, "energyring")) {
      this.say("These rings were created by the sorcerers' guilds of old. They temporarily provide their wielders with a shield of magic.");
      continue;
    }
    if(this.matches(input, "ghostlands")) {
      this.say("The ancient structures that were found deep beneath the ghostlands were built by an unkown race for an unknown purpose. Its quite certain that, whatever they were once used for, they now cause madness and ghost sightings in the sourounding area.");
      continue;
    }
    if(this.matches(input, "banshee", "queen") || this.matches(input, "queen", "banshee")) {
      this.say("The legendary banshee queen is incerdibly old and likely next to invincible. Shes rumored to have her lair in the deepest caverns of the ghotlands. She seems to be more likely to talk then her sisters but is for sure even more evil then them.");
      continue;
    }
    if(this.matches(input, "banshee")) {
      this.say("The banshees were creatures that grief and despair turned into vengefull spirits after their deaths. Their wail is deadly and they draw new strength from the pain and fear of others.");
      continue;
    }
    if(this.matches(input, "hugo")) {
      this.say("I think you are referring to the beast Hugo that is said to still haunt the Plains of Havoc. The legends which tell of this creature are ancient and almost forgotten.");
      continue;
    }
    if(this.matches(input, "legend")) {
      this.say("As far as we know, once a terrible beast roamed the lands we now call the Plains of Havoc. It was so fierce that no one dared to even dream about killing it. Finally it was tricked by the knight Endulos.");
      continue;
    }
    if(this.matches(input, "endulos")) {
      this.say("Endulos was not a great warrior, but a man of wit and genius. After many of his brethren of the Nightmare Knights had fallen prey to the beast, he came up with a cunning plan to end that threat.");
      continue;
    }
    if(this.matches(input, "plan")) {
      this.say("He lured Hugo into a trap. Bound by roots and stones charged with powerful magic he could not move anymore. Now, the beast lies trapped in a hidden cave for eternity.");
      continue;
    }
    if(this.matches(input, "cave")) {
      this.say("The legends tell us that the Nightmare Knights trapped it beneath one of their fortresses, or rather that they built a fortress on top of his eternal prison.");
      continue;
    }
    if(this.matches(input, "ghostland")) {
      this.say("The Ghostlands are haunted by their past. In bygone days some ancient race lived there. Deep beneath the earth some of their structures are still intact and defile the surrounding lands.");
      continue;
    }
    if(this.matches(input, "defile")) {
      this.say("Whatever the original meaning of that underground complex was, it is now like an open wound in the nearby lands, spreading madness and attracting all kinds of ghosts and apparitions.");
      continue;
    }
    if(this.matches(input, "edron")) {
      this.say("Edron is the latest colony of the Thaian kingdom. However, structures of an earlier colonisation have been found. We cannot tell if those inhabitants were human or of any other known race.");
      continue;
    }
    if(this.matches(input, "daraman")) {
      this.say("Daraman was a sage with ambition, that is for sure. His philosophy centered around the idea that by controlling yourself you could improve yourself. The closer you are coming to perfection, the closer you are to ascension to divinity.");
      continue;
    }
    if(this.matches(input, "darama")) {
      this.say("The desert lands of Darama are harsh and unforgiving. Therefore Daraman led his people there to found a new community based upon his teachings.");
      continue;
    }
    if(this.matches(input, "darashia")) {
      this.say("The town of Darashia is built around one of the few sweet water supplies of Darama. It is famous for its sand wasp honey and its sandworm stew.");
      continue;
    }
    if(this.matches(input, "drefia")) {
      this.say("The dreaded town of Drefia was once a haven for heretics, necromancers and demon worshipper. Its was destroyed in the war of the Djinn.");
      continue;
    }
    if(this.matches(input, "war", "djinn")) {
      this.say("Although some priests claim that war was fought on behalf of the gods, it seems more likely that this was kind of a civil war between the Djinn of good and the Djinn of evil.");
      continue;
    }
    if(this.matches(input, "djinn")) {
      this.say("Legend has it that the Djinn were created by Zathroth by using the stolen chalice of life. They roamed the world for Aeons causing strife and despair until Gabel, one of their lords met a very special human.");
      continue;
    }
    if(this.matches(input, "gabel")) {
      this.say("Gabel was the most powerful among the Djinn lords. He was cruel and merciless, until one day his minions brought a certain human to him whom they had captured and tortured.");
      continue;
    }
    if(this.matches(input, "certain", "human")) {
      this.say("This human showed no fear and did not yield under torture. They could bend him, but they never managed to break him. Impressed by this mortal,  Gabel talked to him and learned about his philosophy.");
      continue;
    }
    if(this.matches(input, "philosophy")) {
      this.say("The human whom the Djinn had caught was none other but Daraman. The mighty Gabel was intrigued by his philosophy an changed his ways according to Daramans teachings.");
      continue;
    }
    if(this.matches(input, "teachings")) {
      this.say("The teachings of asceticism, inner peace and ascension appealed to the Djinn, although in the beginning this was probably only because of his vanity and his greed for divinity. However, Malor and his followers opposed him.");
      continue;
    }
    if(this.matches(input, "malor")) {
      this.say("Malor was second in power only to Gabel and his followers among the Djinn were many. It was not easy for the evil Djinn to change their ways, and many preferred to follow Malor instead of Gabel. In the end a civil war erupted.");
      continue;
    }
    if(this.matches(input, "civil", "war")) {
      this.say("In the war of the Djinn citys were levelled, lands were cursed and islands sunk. Finally, Malor was caught and imprisoned in an enchanted bottle. His followers fled this plane, while the good djinn laid to rest to recover their strength.");
      continue;
    }
    if(this.matches(input, "chalice", "life")) {
      this.say("This chalice was a tool of the gods which they created to make their task to create life easier. Zathroth who lacked the knowledge of creation stole that chalice and used it to spawn his evil minions.");
      continue;
    }
    if(this.matches(input, "minion", "evil")) {
      this.say("The Djinn were the result of his first attempts. They were powerful and quite evil, but not as evil as Zathroth wished and quite independent in their thinking. Finally he discarded them and decided his second try would become his masterpiece.");
      continue;
    }
    if(this.matches(input, "masterpiece")) {
      this.say("Zathroth channeled all the hatred and foulness he could muster. He added the burning rage of his son Blog and mixed it with fire. The energy that was released destroyed the chalice, but Zathroth had succeeded in creating the first demon.");
      continue;
    }
    if(this.matches(input, "demon", "overlords")) {
      this.say("The overlords of the demonkind are more powerful than even demonlords are. They are nearly indestructible. Armoured with layers of impenetrable hide and endowed with awesome magical power, demon overlords are true incarnation of death.");
      continue;
    }
    if(this.matches(input, "demon")) {
      this.say("Demons are the servants of evil. More or less devoted servers of Zathroth they cause strife and havoc wherever they appear. Their masters are known as Demonlords, Demon Overlords and Archdemons.");
      continue;
    }
    if(this.matches(input, "demonlords")) {
      this.say("Demonlords are the generals of their kind. They are more cunning than ordinary demons, and they can channel their hatred more effectively than their lesser brethren, making them even more formidable opponents.");
      continue;
    }
    if(this.matches(input, "archdemons")) {
      this.say("The archdemons are few, and they are extremely rare. And a good thing, too, for they are the rulers of the demonrace. They are vain and powerhungry creatures who tend to form only small cabals and fight each other instead of allying up against creation.");
      continue;
    }
    if(this.matches(input, "cabals")) {
      this.say("There are at least five demonic cabals of archdemons. The ruthless seven are the most prominent and powerful.");
      continue;
    }

    if(input !== "fuck") {
      continue;
    }

    this.say("If that's all you can think about...");

    return null;

  }

}

export { NPCScript };
