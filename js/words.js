/* Word lists and the random word generator. Add a category by adding an entry here. */
(function (root) {
  const split = s => s.trim().split(/\s+/);

  const GLUE = split(`the and of to in a with for on from into your under over through at by then when while after before all one two last first next every no my our his her their`);

  const CATEGORIES = {
    gaming: {
      label: 'gaming',
      glue: 0.2,
      words: split(`
        player level boss loot quest score combo health mana armor shield sword spawn respawn checkpoint
        inventory dungeon raid guild party tank healer rogue mage ranger warrior critical damage buff nerf
        cooldown stamina experience grind farm craft potion scroll chest key door secret bonus stage world
        castle tower maze puzzle platform jump dash dodge block parry strike punch kick aim reload sniper
        ammo grenade squad lobby queue match ranked casual ladder season trophy medal unlock achievement
        speedrun glitch patch update server lag ping frame pixel sprite tile arcade console cartridge
        controller joystick trigger button pause start select save load continue retry victory defeat
        survive explore build mine hunt stealth sneak ambush flank capture flag base turret minion lane
        jungle gank crystal portal warp teleport summon spell fireball frost lightning poison ghost zombie
        dragon slime goblin skeleton knight wizard hero villain rival champion legend rookie veteran
        tournament bracket stream clip coins gems tokens shop upgrade skin emote avatar class perk
        skill tree build meta strategy reflex timing rhythm racer drift turbo lap finish power life extra
        cheat code easter egg credits remake sequel indie retro handheld battery link cable trade battle`)
    },
    fiction: {
      label: 'fiction',
      glue: 0.3,
      words: split(`
        dragon kingdom castle forest whisper shadow lantern raven crown throne prophecy oath exile
        wanderer stranger village tavern innkeeper blacksmith merchant sailor captain pirate harbor
        island tempest compass map treasure curse charm spell witch wizard oracle spirit phantom haunted
        manor corridor candle mirror portrait letter secret diary detective clue murder alibi motive
        suspect midnight fog carriage cobblestone lamplight violin masquerade duel dagger poison antidote
        betrayal revenge mercy courage sorrow longing memory dream nightmare destiny fate chosen orphan
        heir queen king prince princess knight squire bard minstrel ballad legend myth giant troll
        fairy elf dwarf goblin griffin unicorn phoenix serpent wolf moonlight starlight winter ember ash
        ruin temple tomb relic amulet talisman rune scroll library chapter story narrator villain hero
        journey crossing mountain valley river bridge gate tower dungeon escape chase storm silence
        promise stolen forgotten hidden ancient wicked gentle brave restless crimson silver golden
        velvet hollow broken enchanted vanished wandered whispered trembled remembered followed awakened
        beneath beyond tomorrow yesterday once upon forever ending beginning`)
    },
    everyday: {
      label: 'everyday',
      glue: 0,
      words: split(`
        the be of and a to in he have it that for they with as not on she at by this we you do but from
        or which one would all will there say who make when can more if no man out other so what time up
        go about than into could state only new year some take come these know see use get like then
        first any work now may such give over think most even find day also after way many must look
        before great back through long where much should well people down own just because good each
        those feel seem how high too place little world very still nation hand old life tell write
        become here show house both between need mean call develop under last right move thing general
        school never same another begin while number part turn real leave might want point form off child
        few small since against ask late home interest large person end open public follow during present
        without again hold govern around possible head consider word program problem however lead system
        set order eye plan run keep face fact group play stand increase early course change help line`)
    },
    space: {
      label: 'space',
      glue: 0.2,
      words: split(`
        planet orbit rocket launch gravity comet asteroid meteor galaxy nebula cosmos universe star sun
        moon crater eclipse solar lunar satellite probe rover lander capsule module station airlock
        astronaut cosmonaut mission control countdown ignition booster thrust engine fuel oxygen hydrogen
        helium plasma vacuum pressure helmet visor suit tether spacewalk docking hatch signal antenna
        telescope lens mirror spectrum light infrared radio wave pulse quasar pulsar supernova dwarf giant
        horizon singularity black hole dark matter energy photon particle neutron fusion core mantle
        crust surface dust ring belt storm aurora magnetic field radiation shield atmosphere altitude
        velocity escape trajectory descent landing touchdown horizon distance parsec lightyear expansion
        ancient silent frozen distant drifting glowing burning spinning floating infinite unknown
        discover explore observe measure navigate transmit return voyage journey expedition crew captain
        pilot engineer scientist colony habitat greenhouse dome base outpost mars venus mercury jupiter
        saturn uranus neptune pluto titan europa earth sky night dawn constellation zodiac polar cluster`)
    }
  };

  /* Returns next(): one random word, never repeating either of the previous two. */
  function generator(category, opts, rng) {
    opts = opts || {};
    rng = rng || Math.random;
    const cat = CATEGORIES[category];
    const pick = list => list[Math.floor(rng() * list.length)];
    let recent = [], sentence = true;

    return function next() {
      let word;
      do word = rng() < cat.glue ? pick(GLUE) : pick(cat.words); while (recent.includes(word));
      recent = [word, recent[0]];

      if (opts.numbers && rng() < 0.1) {
        word = String(Math.floor(rng() * Math.pow(10, 1 + Math.floor(rng() * 4))));
      }
      if (opts.punctuation) {
        if (sentence) word = word[0].toUpperCase() + word.slice(1);
        const r = rng();
        const wasStart = sentence;
        sentence = false;
        if (r < 0.1 && !wasStart) { word += '.'; sentence = true; }
        else if (r < 0.12 && !wasStart) { word += '?'; sentence = true; }
        else if (r < 0.14 && !wasStart) { word += '!'; sentence = true; }
        else if (r < 0.22) word += ',';
        else if (r < 0.24) word += ';';
        else if (r < 0.27) word = '"' + word + '"';
        else if (r < 0.29) word = '(' + word + ')';
      }
      return word;
    };
  }

  const api = { CATEGORIES, generator };
  if (typeof module !== 'undefined') module.exports = api; else root.Words = api;
})(this);
