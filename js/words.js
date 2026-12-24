/* Word lists and the random word generator. Add a category by adding an entry here. */
(function (root) {
  const split = s => [...new Set(s.trim().split(/\s+/))];

  // Small connecting words mixed into the themed lists, so they read more like real typing.
  const GLUE = split(`
    the and of to in a with for on from into your under over through at by then when while after before all one two
    last first next every no my our his her their this that these those is was are were has had will can could would
    should must may might not but or if so as than just only even still again once very more most less many few some
    any each both between around along across against behind below above near off up down out back away here there
    where how why what who which its we you they he she it them us me`);

  const CATEGORIES = {
    gaming: {
      label: 'gaming',
      glue: 0.2,
      // Words that fit any game; they stay in the mix whichever genres are picked.
      core: split(`
        player level score health power life extra start select save load continue retry pause menu options settings
        victory defeat world stage round match queue lobby server ping lag patch update glitch frame controller
        joystick trigger button bumper rumble vibration keyboard mouse headset monitor refresh resolution console
        handheld battery charger adapter dock download install launch release beta alpha demo developer publisher
        studio engine modding community forum wiki guide walkthrough streamer stream clip replay highlight spectator
        commentary caster broadcast esports tournament bracket champion legend rookie veteran rival opponent teammate
        multiplayer solo duo trio versus cooperative crossplay difficulty normal hardcore casual nightmare achievement
        trophy medal unlock season tutorial sensitivity keybind macro input buffer texture shader polygon render
        lighting shadow physics animation soundtrack volume speaker screen backlight port gamer gameplay noob clutch
        sequel remake remaster indie franchise simulator sandbox shop skin emote avatar cosmetic toolbar hotbar cursor
        particle ragdoll circle zone marker completionist prize`),
      genres: {
        fps: split(`
          aim reload sniper rifle pistol shotgun musket carbine revolver submachine machinegun railgun launcher cannon
          rocket grenade explosive landmine tripwire decoy smoke flash flashbang silencer suppressor scope barrel
          magazine holster ammo bullet tracer casing recoil spread spray burst automatic crosshair reticle hipfire
          headshot bodyshot wallbang ricochet penetration killstreak killcam frag multikill ace assist squad soldier
          sergeant scout medic engineer gunner commander captain operator marksman recon assault breacher defuse
          detonate plant spike bomb payload objective capture flag hill domination deathmatch elimination overtime
          halftime economy loadout attachment grip stock muzzle laser plasma optics thermal infrared radar drone
          turret barricade cover flank rush peek prefire corner angle chokepoint crossfire camper rotate push retreat
          defend attack charge strafe crouch slide sprint jump prone lean climb vault wallrun jetpack grapple
          parachute airdrop airstrike mortar artillery tank helicopter humvee bunker trench outpost hangar warehouse
          rooftop rampart sandbag armor helmet vest shield stun freeze scoreboard ranked spawn respawn checkpoint
          enemy ally mission campaign cyborg alien mutant shoot blast hitbox tracking flick reflex timing instinct
          accuracy precision stealth ambush infiltrate sabotage extraction hostage battlefield warzone frontline
          ceasefire reinforcements ammunition firearm bayonet knife melee tactical silent footsteps callout comms
          coordinate lockdown revive escort destroy turbine vehicle mech pilot hurtbox zone neutral`),
        rpg: split(`
          quest boss loot dungeon raid guild party healer rogue mage ranger warrior archer paladin cleric druid monk
          bard necromancer assassin berserker summoner sorcerer alchemist barbarian shaman templar inquisitor critical
          damage buff nerf debuff cooldown stamina mana experience grind potion elixir scroll chest key door secret
          shield sword armor inventory crystal gemstone emerald ruby sapphire diamond obsidian silver gold spell
          fireball frost lightning poison curse blessing ritual incantation summon teleport portal rune relic artifact
          amulet talisman ring belt cloak cape boots gauntlet robe circlet crown tome grimoire staff wand axe hammer
          dagger spear bow arrow crossbow blade katana scythe whip mace lance halberd flail knight wizard hero villain
          dragon wyvern griffin phoenix hydra kraken basilisk mimic goblin skeleton orc elf dwarf giant troll golem
          demon angel spirit ghost vampire werewolf witch slime ogre lich minotaur imp fairy beast companion familiar
          tavern innkeeper blacksmith merchant vendor auction barter currency reward treasure rare epic legendary
          mythic common uncommon exotic unique enchanted cursed blessed tier rank attribute strength dexterity
          intelligence wisdom charisma constitution luck perk skill tree class build stat multiplier dialogue choice
          ending storyline questline prologue chapter epilogue cutscene faction reputation alignment kingdom castle
          temple shrine crypt ruins cavern village realm prophecy destiny chosen roleplay adventure initiative dice
          roll tank aggro taunt haste slow silence bleed burn root slash stab equip knockback kite wallet mystery
          serpent graveyard hunter slot consume`),
        survival: split(`
          hunger thirst oxygen shelter campfire tent backpack craft crafting build explore mine mining hunt hunting
          fishing cooking farming farm gather gathering harvest smelting forging brewing resource wood timber stone
          clay brick ore coal iron steel copper leather cloth fiber rope torch lantern axe pickaxe shovel hatchet
          knife spear bow arrow trap snare bait hook net raft canoe island jungle desert tundra swamp forest mountain
          cave volcano canyon ocean river waterfall storm blizzard drought flood lightning heatwave frostbite fever
          infection wound bandage splint medicine antidote herbs berries mushroom roots coconut fish meat jerky
          canteen water filter boil purify rations canned expired scavenge salvage loot supplies stash crate container
          locker barricade fence wall gate spikes watchtower generator fuel gasoline engine battery flashlight flare
          radio signal beacon rescue escape stranded castaway shipwreck crash wreckage survivor stranger bandit raider
          trader settlement outpost camp base horde zombie undead infected walker mutant parasite outbreak apocalypse
          wasteland radiation fallout bunker silo abandoned nightfall darkness daylight sunrise temperature warmth
          insulation blanket fur hide bone feather wolf bear boar deer shark spider snake raptor predator prey tracks
          trail compass map waypoint landmark permadeath starvation exhaustion stamina endurance sanity fear panic
          silence horror creature monster lurking sneak run repair durability workbench furnace anvil kiln loom garden
          seeds soil compost well pump tower scrap metal wire nails hammer saw survive hunter scorpion graveyard
          consume drop equip stack slot`),
        strategy: split(`
          strategy tactics base turret minion lane jungle gank tower defense clan alliance empire kingdom colony
          nation civilization republic dynasty diplomacy treaty truce betrayal espionage spy envoy ambassador advisor
          general commander captain lieutenant army legion battalion platoon squadron regiment cavalry infantry archer
          pikeman swordsman catapult trebuchet ballista siege ram wall moat fortress citadel stronghold garrison
          barracks armory stable academy university library market harbor shipyard granary sawmill quarry mine farm
          windmill refinery factory laboratory reactor research technology upgrade wonder monument capital city
          village settler worker scout explorer trade caravan route gold food wood stone iron oil energy crystal
          mineral resource income tax tribute budget economy supply population territory border frontier province
          region hex grid tile terrain hill river forest fog minimap scouting vision ward macro micro command queue
          hotkey rally formation phalanx flanking retreat ambush skirmish conquest invasion occupation expansion rush
          turtle boom timing opening midgame endgame counter meta draft ban pick hero support carry creep camp
          objective nexus throne crown king queen bishop knight rook pawn castle checkmate stalemate gambit sacrifice
          board card deck deckbuilder shuffle draw hand discard mulligan dice token meeple turn phase action
          initiative advantage dominance victory surrender score plan predict bluff outsmart outplay allocate manage
          recruit deploy fortify besiege conquer annex negotiate deterrence logistics puzzle riddle balance
          leaderboard rating points artillery bomber fleet carrier submarine destroyer battleship neutral deliver
          escort destroy zone mech`),
        racing: split(`
          racer race racetrack circuit track lap finish grid pole podium checkered flag drift turbo nitro boost
          shortcut chicane hairpin apex corner straight bend curve oval loop ramp jump bridge tunnel pitstop pit crew
          mechanic garage engine piston cylinder exhaust muffler supercharger intake radiator throttle clutch gearbox
          gear shift upshift downshift transmission differential axle suspension chassis bumper spoiler diffuser
          fender bonnet windshield mirror headlight taillight dashboard steering wheel tire tread rubber slick grip
          traction skid spinout burnout understeer oversteer brake handbrake accelerate acceleration velocity speed
          momentum horsepower torque fuel octane gasoline electric hybrid aerodynamic downforce slipstream draft
          overtake pass block bump collision crash wreck rollover barrier guardrail tarmac asphalt gravel dirt mud
          sand snow ice rain puddle weather night sunset highway freeway street alley downtown coast mountain desert
          canyon rally offroad buggy truck pickup motorcycle dirtbike motocross kart karting formula prototype
          roadster coupe sedan convertible hatchback supercar hypercar muscle tuner vintage classic hoverboard
          hovercraft speedboat jetski spaceship livery decal paint sponsor team driver champion navigator split sector
          stopwatch timer countdown ghost record personal qualifying practice warmup standings points season trophy
          rival police chase pursuit getaway roadblock helicopter siren radar limit simulator cockpit telemetry setup
          tuning calibration camber stance reflex precision control smooth clean flawless adrenaline reckless
          daredevil stunt launch gate hoop spectator racing stadium pilot vehicle streak penalty referee`),
        retro: split(`
          arcade cabinet coins coin token pixel sprite tile bitmap palette scanline cathode cartridge floppy disc
          retro classic nostalgia chiptune melody jingle beep joypad joystick button combo highscore leaderboard
          initials platform platformer jump doublejump dash dodge block parry strike punch kick uppercut throw counter
          cancel slam smash crush stomp bounce springboard warp pipe flagpole castle princess plumber mushroom flower
          star cloud banana shell bubble balloon carousel barrel ladder lava pit pitfall trapdoor conveyor switch
          lever pressure plate locked key door gem gems tokens bonus powerup invincible life lives continue insert
          credits boss stage world level hidden secret passage maze puzzle falling stacking brick paddle ball pinball
          flipper tilt bumper plunger jackpot multiball invader spaceship asteroid laser saucer alien shooter shooting
          bullet swarm wave formation starfield galaxy robot ninja samurai pirate monkey gorilla frog hedgehog caveman
          dinosaur ghost skeleton bat snake spider pellet cherry fruit fighter brawler tournament arena round knockout
          juggle juke special taunt grapple rhythm dance beat arrows timing speedrun glitch cheat code easter egg
          password memory link cable trade battle collect collectible monster creature capsule scrolling sidescroller
          parallax overworld dungeon sword shield heart hearts potion roguelike permadeath random pattern reflex frame
          chip sound channel noise triangle square flicker monochrome color handheld battery swap spin roll climb swim
          glide hover swing rope vine water fire ice desert forest factory airship tower bridge rescue enemy minion
          chase escape bomb fuse blast explode checkpoint serpent graveyard prize slot mystery streak sports knockback`)
      }
    },
    fiction: {
      label: 'fiction',
      glue: 0.3,
      words: split(`
        dragon kingdom castle forest whisper shadow lantern raven crown throne prophecy oath exile wanderer stranger
        village tavern innkeeper blacksmith merchant sailor captain pirate harbor island tempest compass map treasure
        curse charm spell witch wizard oracle spirit phantom haunted manor corridor candle mirror portrait letter
        secret diary detective clue murder alibi motive suspect midnight fog carriage cobblestone lamplight violin
        masquerade duel dagger poison antidote betrayal revenge mercy courage sorrow longing memory dream nightmare
        destiny fate chosen orphan heir queen king prince princess knight squire bard minstrel ballad legend myth giant
        troll fairy elf dwarf goblin griffin unicorn phoenix serpent wolf moonlight starlight winter ember ash ruin
        temple tomb relic amulet talisman rune scroll library chapter story narrator villain hero journey crossing
        mountain valley river bridge gate tower dungeon escape chase storm silence promise stolen forgotten hidden
        ancient wicked gentle brave restless crimson silver golden velvet hollow broken enchanted vanished wandered
        whispered trembled remembered followed awakened beneath beyond tomorrow yesterday upon forever ending beginning
        apprentice alchemist sorcerer enchantress warlock healer hermit monk priestess abbot duchess baron countess
        emperor empress regent chancellor ambassador advisor steward butler governess housekeeper gardener coachman
        messenger courier herald scribe scholar professor inventor clockmaker locksmith cartographer astronomer
        apothecary physician surgeon nurse soldier sergeant general lieutenant archer swordsman mercenary assassin spy
        smuggler thief burglar beggar gambler outlaw highwayman bandit fugitive prisoner jailer executioner judge
        lawyer inspector constable sheriff witness informant accomplice impostor twin sibling cousin uncle aunt
        grandmother ancestor descendant widow bride groom sweetheart rival mentor companion traveler pilgrim nomad
        shepherd miller baker weaver fisherman lighthouse keeper harbormaster mermaid siren selkie banshee vampire
        werewolf ghoul gargoyle golem ogre sphinx minotaur centaur chimera basilisk kraken leviathan hound stallion
        falcon owl crow swan fox stag bear spider moth butterfly firefly cottage chapel abbey monastery cathedral
        fortress palace citadel mansion estate orchard garden hedge maze labyrinth courtyard balcony staircase attic
        cellar basement chamber parlor kitchen fireplace hearth window curtain doorway threshold passage tunnel cavern
        grotto cliff shore lagoon marsh swamp moor meadow glade thicket wilderness desert oasis tundra glacier volcano
        canyon waterfall spring well crossroads milestone lantern market square alley rooftop theater opera circus
        carnival orphanage asylum prison graveyard mausoleum crypt altar shrine sanctuary realm empire province border
        colony frontier capital harvest solstice equinox eclipse comet constellation twilight dusk dawn sunrise sunset
        thunder lightning rain snow frost mist breeze gale blizzard drought flood plague famine war siege battle truce
        treaty rebellion uprising coronation banquet feast festival wedding funeral trial tournament expedition voyage
        quest pilgrimage homecoming farewell reunion encounter ambush rescue sacrifice triumph defeat surrender
        victory downfall redemption forgiveness confession accusation rumor gossip lie truth riddle puzzle cipher code
        inscription manuscript parchment quill inkwell envelope seal ribbon telegram newspaper photograph locket
        necklace bracelet ring brooch jewel ruby emerald sapphire pearl diamond coin purse key lock chest trunk
        satchel cloak hood glove boot armor shield sword spear bow arrow axe staff wand cauldron potion elixir herb
        root petal thorn rose lily ivy willow oak birch pine cedar maple bramble moss fern mushroom honey bread wine
        ale tea stew apple berry pie clock pendulum hourglass telescope globe chessboard piano harp flute drum bell
        whistle echo murmur sigh laughter scream shout footsteps heartbeat breath tear smile frown glance stare shiver
        blush embrace kiss handshake gesture grief despair hope joy wonder envy pride shame guilt fear terror dread
        anger fury jealousy loyalty honor duty faith doubt suspicion curiosity ambition greed kindness wisdom folly
        madness passion devotion solitude freedom justice vengeance innocence mystery romance tragedy comedy fable
        parable saga epic verse stanza prologue epilogue sequel plot scene dialogue monologue metaphor irony suspense
        climax twist cliffhanger protagonist antagonist sidekick bookshop bookmark novel author poet publisher
        fearless reckless cunning clever noble humble cruel ruthless merciful loyal faithful treacherous mysterious
        peculiar curious eerie ghostly ominous sinister dreadful gloomy misty moonlit starry radiant shimmering
        glittering gleaming faded tattered ragged dusty rusty crooked narrow winding steep distant remote abandoned
        deserted silent quiet solemn weary sleepless homesick heartbroken hopeful grateful stubborn proud lonely
        beloved immortal invisible eternal sacred forbidden cursed blessed doomed lost found opened closed climbed
        crept fled galloped wept vowed swore dreamed imagined discovered revealed confessed betrayed forgave returned
        arrived departed lingered hesitated wondered listened watched waited searched uncovered unlocked defeated`)
    },
    everyday: {
      label: 'everyday',
      glue: 0,
      words: split(`
        the be of and a to in he have it that for they with as not on she at by this we you do but from or which one
        would all will there say who make when can more if no man out other so what time up go about than into could
        state only new year some take come these know see use get like then first any work now may such give over think
        most even find day also after way many must look before great back through long where much should well people
        down own just because good each those feel seem how high too place little world very still nation hand old life
        tell write become here show house both between need mean call develop under last right move thing general school
        never same another begin while number part turn real leave might want point form off child few small since
        against ask late home interest large person end open public follow during present without again hold govern
        around possible head consider word program problem however lead system set order eye plan run keep face fact
        group play stand increase early course change help line morning evening afternoon night today tomorrow yesterday
        week month hour minute second moment weekend summer winter spring autumn weather sunny cloudy rain snow wind
        warm cold hot cool family mother father sister brother parent daughter son friend neighbor guest baby teacher
        student doctor nurse driver worker manager office meeting email letter phone message answer question idea
        reason choice decision result example detail story news paper book page picture movie music song radio camera
        computer keyboard screen table chair desk lamp window door wall floor ceiling roof kitchen bathroom bedroom
        garden garage street road corner bridge city town village country park river lake beach mountain forest field
        farm shop store market bank library museum hospital station airport hotel restaurant cafe coffee tea water milk
        juice bread butter cheese egg rice pasta soup salad fruit apple orange banana lemon tomato potato onion carrot
        chicken fish meat sugar salt pepper honey cake cookie breakfast lunch dinner snack plate bowl cup glass bottle
        spoon fork knife napkin oven fridge towel soap brush mirror blanket pillow bed clock watch calendar key lock
        bag wallet purse pocket coat jacket shirt sweater dress skirt pants shoe sock hat scarf glove umbrella car bus
        train bicycle plane boat ticket trip travel visit walk drive ride fly arrive wait stop start finish stay return
        carry bring send receive buy sell pay cost price money cash card bill job business company team project report
        list note pen pencil eraser box package gift party birthday holiday dance sing laugh smile cry talk speak
        listen hear read learn teach study practice remember forget understand believe hope wish dream sleep wake rest
        eat drink cook bake wash clean fix build break cut draw paint throw catch kick push pull lift drop climb jump
        swim win lose try fail succeed enjoy love hate miss worry relax share join meet greet thank welcome invite
        offer accept refuse agree argue explain describe suggest promise decide choose compare count measure happy sad
        angry tired hungry thirsty busy free ready careful quiet loud fast slow easy hard simple strange normal special
        important useful cheap expensive empty full heavy light dark bright clear dirty dry wet soft sharp smooth rough
        round flat straight deep wide narrow short tall thin thick young modern fresh sweet bitter sour healthy sick
        strong weak rich poor safe dangerous polite kind honest funny serious clever lucky famous local foreign north
        south east west left inside outside above below near far across along behind beside beyond almost always often
        sometimes usually rarely once twice maybe perhaps really quite enough already soon later finally suddenly
        together alone everywhere nothing something everyone anybody else instead yellow green blue red purple black
        white brown grey pink circle square half quarter double single hundred thousand million animal dog cat bird
        horse cow sheep rabbit mouse tree flower grass leaf seed stone sand fire air earth sun moon star sky sound
        voice noise smell taste touch color shape size age name address language history science art sport game exercise
        health body arm leg foot finger shoulder knee heart brain mind blood skin hair ear nose mouth tooth medicine
        rule law right duty chance risk habit goal skill effort success mistake difference similar level amount piece
        middle edge top bottom front surface center area space distance direction traffic signal map journey luggage`)
    },
    space: {
      label: 'space',
      glue: 0.2,
      words: split(`
        planet orbit rocket launch gravity comet asteroid meteor galaxy nebula cosmos universe star sun moon crater
        eclipse solar lunar satellite probe rover lander capsule module station airlock astronaut cosmonaut mission
        control countdown ignition booster thrust engine fuel oxygen hydrogen helium plasma vacuum pressure helmet
        visor suit tether spacewalk docking hatch signal antenna telescope lens mirror spectrum light infrared radio
        wave pulse quasar pulsar supernova dwarf giant horizon singularity black hole dark matter energy photon
        particle neutron fusion core mantle crust surface dust ring belt storm aurora magnetic field radiation shield
        atmosphere altitude velocity escape trajectory descent landing touchdown distance parsec lightyear expansion
        ancient silent frozen distant drifting glowing burning spinning floating infinite unknown discover explore
        observe measure navigate transmit return voyage journey expedition crew captain pilot engineer scientist colony
        habitat greenhouse dome base outpost mars venus mercury jupiter saturn uranus neptune pluto titan europa earth
        sky night dawn constellation zodiac polar cluster astronomer astronomy astrophysics cosmology physicist
        observatory planetarium refractor reflector eyepiece aperture magnify focus exposure filter detector sensor
        camera image pixel data telemetry frequency bandwidth receiver transmitter relay network beacon transponder
        dish array wavelength ultraviolet microwave gamma visible brightness magnitude luminosity temperature density
        mass volume weight weightless inertia momentum force acceleration friction drag lift propulsion propellant
        nozzle combustion chamber turbine pump valve tank cryogenic liquid nitrogen kerosene methane oxidizer payload
        fairing stage separation staging liftoff ascent apogee perigee inclination eccentric ellipse rendezvous
        maneuver flyby slingshot insertion burn coast reentry heatshield parachute splashdown recovery runway hangar
        gantry launchpad tower umbilical blast exhaust flame smoke vibration sonic subsonic supersonic hypersonic
        stratosphere troposphere mesosphere thermosphere exosphere ionosphere magnetosphere heliosphere vapor cloud
        cyclone hurricane lightning methanol ammonia sulfur carbon silicon iron nickel titanium aluminum platinum
        gold isotope uranium plutonium deuterium element molecule atom nucleus electron proton quark neutrino boson
        antimatter graviton relativity spacetime curvature dimension wormhole warp paradox theory equation hypothesis
        experiment sample specimen analysis laboratory microscope mineral rock basalt granite regolith boulder pebble
        sediment canyon valley ridge plateau plain basin mountain volcano lava geyser glacier icecap permafrost ocean
        tide shoreline subsurface drill excavate survey terrain elevation landscape horizontal vertical axis rotation
        revolution tilt season solstice equinox day month year century millennium epoch eon origin birth formation
        collapse explosion remnant shockwave filament halo bulge disk spiral elliptical irregular barred
        stellar interstellar intergalactic planetary interplanetary terrestrial extraterrestrial celestial cosmic
        astral orbital suborbital geostationary equatorial heliocentric binary companion satellite moonlet planetoid
        exoplanet hotspot sunspot flare corona prominence chromosphere photosphere wind eruption transit
        occultation conjunction opposition alignment parallax redshift blueshift doppler zenith nadir azimuth
        declination meridian ecliptic equator hemisphere pole latitude longitude coordinate chart atlas catalog
        meteorite meteoroid fireball shower tail coma fragment debris impact collision ejecta shuttle spacecraft
        starship spaceport cockpit cabin console panel gauge switch lever joystick autopilot computer software backup
        redundancy checklist protocol procedure simulation training centrifuge simulator briefing commander specialist
        technician mechanic navigator operator researcher biologist geologist chemist botanist doctor robot robotic
        manipulator gripper wheel tread suspension battery panels generator reactor electricity voltage circuit cable
        insulation foil composite hull airframe strut truss bulkhead porthole window seal gasket bolt rivet
        ration water recycle filtration ventilation humidity algae seedling harvest soil hydroponic exercise treadmill
        sleep bunk journal logbook letter homesick isolation teamwork courage curiosity wonder dream ambition frontier
        pioneer milestone achievement discovery breakthrough contact message greeting language alien lifeform
        microbe organism fossil biosphere habitable goldilocks evolution extinction survival settlement terraform
        elevator tunnel shelter bunker corridor quarters workshop storage cargo container supply delivery freighter
        shuttlecraft tanker lifeboat mothership fleet armada convoy federation treaty nation agency budget
        contract blueprint prototype assembly inspection rehearsal schedule window delay abort success failure
        vast endless empty lonely brilliant shimmering faint dim crimson violet amber turquoise dusty rocky icy gaseous
        molten barren hostile fragile stable unstable massive tiny enormous colossal microscopic rapid gradual constant
        accelerate decelerate rotate revolve hover drift glide soar plunge collide absorb emit reflect scatter bend
        stretch compress ignite detach deploy unfold extend retract calibrate monitor record decode predict calculate
        estimate confirm verify repair replace assemble reusable`)
    }
  };

  /* Words are dealt like cards: a list is shuffled and used up before any of it comes back, and no
   * word returns within the next GAP words. Decks outlive a test, so a restart brings new words too. */
  const GAP = 60;
  const CORE = 0.12;   // share of general gaming words when only some genres are picked
  const decks = {};
  let recent = [];

  function deal(name, list, rng) {
    const deck = decks[name] || (decks[name] = []);
    for (;;) {
      for (let k = deck.length - 1; k >= 0; k--)
        if (!recent.includes(deck[k])) {
          const word = deck.splice(k, 1)[0];
          recent.push(word);
          if (recent.length > GAP) recent.shift();
          return word;
        }
      // Put a freshly shuffled copy underneath whatever is left.
      const fresh = list.slice();
      for (let k = fresh.length - 1; k > 0; k--) {
        const j = Math.floor(rng() * (k + 1));
        [fresh[k], fresh[j]] = [fresh[j], fresh[k]];
      }
      deck.unshift(...fresh);
    }
  }

  /* Returns next(): one random word. */
  function generator(category, opts, rng) {
    opts = opts || {};
    rng = rng || Math.random;
    const cat = CATEGORIES[category];
    const { name, words, core } = pool(category, opts.genres);
    let sentence = true;

    return function next() {
      let word = rng() < cat.glue ? deal('glue', GLUE, rng)
        : core && rng() < CORE ? deal(category + ':core', core, rng)
        : deal(name, words, rng);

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

  // With every genre on, the whole gaming library is in play.
  for (const cat of Object.values(CATEGORIES))
    if (cat.genres) cat.words = [...new Set([...cat.core, ...Object.values(cat.genres).flat()])];

  /* The words in play for the picked genres. No picks means all of them. */
  function pool(category, genres) {
    const cat = CATEGORIES[category];
    const picked = cat.genres ? Object.keys(cat.genres).filter(g => (genres || []).includes(g)) : [];
    if (!picked.length) return { name: category, words: cat.words, core: null };
    return { name: category + ':' + picked.join('+'), words: [...new Set(picked.flatMap(g => cat.genres[g]))], core: cat.core };
  }

  const api = { CATEGORIES, GLUE, GAP, pool, generator };
  if (typeof module !== 'undefined') module.exports = api; else root.Words = api;
})(this);
