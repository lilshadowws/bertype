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

  // Categories with genres also have a core: words that fit all of them and stay in the mix whichever are picked.
  const CATEGORIES = {
    gaming: {
      label: 'gaming',
      glue: 0.2,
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
    tech: {
      label: 'tech',
      glue: 0,
      core: split(`
        code coding program programmer programming developer software hardware digital technology computer laptop
        desktop mobile tablet device system platform application interface user account profile screen keyboard mouse
        cursor window menu button icon file folder document version update upgrade install download upload backup
        restore release launch beta feature bug crash error warning fix patch support ticket project team meeting
        deadline prototype design test testing demo startup innovation engineer engineering technician specialist
        documentation tutorial manual license opensource community forum automation robot robotics smart wireless
        online offline internet connection settings configuration performance speed efficient reliable modern legacy
        compatible experimental accessibility usability workflow productivity notification freeze contract embed`),
      genres: {
        coding: split(`
          function method variable constant parameter argument return value type string number integer float double
          boolean character array list tuple dictionary map set object class instance abstract struct enum union
          pointer reference null undefined void static final public private protected virtual override overload
          inherit inheritance polymorphism encapsulation abstraction constructor destructor closure callback lambda
          generic template decorator annotation macro module package namespace import export library framework runtime
          compiler interpreter linker assembler bytecode binary source syntax semantics grammar lexer parser statement
          expression operator operand condition branch loop iteration iterator generator recursion recursive nested
          scope global local block indent whitespace bracket brace parenthesis semicolon colon comma quote backslash
          underscore hyphen ampersand asterisk comment docstring literal keyword identifier assignment declaration
          definition implementation algorithm complexity logarithm heuristic greedy dynamic memoize backtrack sort
          search traverse insert delete append prepend push pop shift slice splice filter reduce concat reverse
          shuffle merge partition swap compare equality hash bucket collision queue stack heap tree graph node edge
          vertex root leaf parent child sibling linked trie index offset length size capacity allocate allocation
          garbage collector leak overflow underflow thread threading process fork spawn mutex semaphore deadlock race
          atomic concurrent parallel asynchronous synchronous promise future await event listener handler linter
          formatter debugger debug breakpoint console logger logging trace stacktrace exception throw catch try
          finally assert assertion unit integration coverage mock stub fixture regression benchmark profiler profiling
          optimize optimization refactor refactoring deprecated technical debt review repository commit clone fetch
          pull rebase conflict stash checkout tag changelog upstream origin terminal shell command prompt flag option
          alias path directory extension filename environment config script editor plugin snippet autocomplete
          shortcut tab workspace scaffold boilerplate dependency registry lockfile semantic manifest contributor
          maintainer issue milestone sprint backlog standup kanban agile scrum roadmap bugfix hotfix reproduce
          workaround fallback retry modulo increment decrement counter bitwise regex wildcard pattern buffer sequence
          uuid ascii unicode byte symlink sudo cron schedule driver simulator emulator hypervisor capture matcher
          parse format locale epoch encode decode encoding decoding polymorphic loader ceiling floor round absolute
          exponent`),
        web: split(`
          browser website webpage frontend backend fullstack hypertext markup stylesheet element attribute selector
          property margin padding border flexbox grid layout responsive viewport animation transition transform
          gradient opacity shadow font typography form input checkbox dropdown slider modal tooltip navbar sidebar
          footer header container wrapper component props state hook render hydrate directive binding reactive store
          reducer action context provider router route lazy bundle bundler minify transpile polyfill sourcemap
          wireframe mockup breakpoint server client request response payload endpoint middleware proxy gateway domain
          subdomain hostname localhost cookie session storage cache redirect webhook polling socket stream latency
          bandwidth protocol address link anchor hyperlink button carousel accordion breadcrumb pagination scroll
          sticky hover focus tab search sitemap crawler indexer metadata keyword ranking analytics traffic referral
          bounce landing conversion impression heatmap persona journey iteration contrast gesture touchscreen widget
          emoji sticker favicon homepage banner headline blog blogger newsletter inbox email attachment signup
          checkout cart payment subscription hosting deploy deployment pipeline image orchestration cluster pod daemon
          service microservice monolith serverless scaling autoscale balancer availability uptime monitoring alert
          dashboard metric telemetry staging production cloud region replica rollout canary throttle debounce timeout
          serialize deserialize locale timestamp timezone template theme plugin extension toolbar bookmark incognito
          homescreen preview sandbox subscribe publish observer emitter dispatch prerender script tag clipboard
          screenshot wiki android`),
        data: split(`
          data database table column row record schema query select update insert join primary foreign key constraint
          transaction commit rollback migration replication shard sharding indexing cursor trigger view procedure
          normalize relational document collection aggregate snapshot warehouse lake pipeline ingestion batch stream
          spreadsheet chart plot histogram scatter graph axis legend outlier trend forecast statistics statistical
          probability distribution variance deviation correlation causation sample sampling survey average median mode
          maximum minimum threshold sum total percentile quartile regression hypothesis significance confidence
          interval matrix vector tensor scalar dimension machine learning model training inference dataset label
          classifier classification clustering cluster neural neuron network layer weight bias epoch embedding
          transformer attention token tokenizer prompt chatbot assistant agent accuracy precision recall gradient
          descent loss optimizer overfitting underfitting validation benchmark feature extraction reinforcement reward
          policy supervised unsupervised generative synthetic annotation labeling corpus language vision speech
          recognition translation summary sentiment recommendation ranking retrieval semantic similarity distance
          neighbor forest decision tree boosting ensemble random seed noise signal anomaly detection prediction
          estimate parameter hyperparameter tuning evaluation experiment notebook visualization dashboard report
          insight analyst scientist researcher science cleaning parse format convert export import merge filter
          duplicate missing null integer decimal category numeric timestamp history archive retention catalog lineage
          governance quality privacy consent encode decode compress compression partition storage lookup reference
          ledger blockchain quantum qubit simulation tuple backlog`),
        hardware: split(`
          processor chip chipset silicon wafer transistor resistor capacitor diode inductor circuit board motherboard
          socket slot memory module register cache core thread clock frequency overclock underclock voltage current
          wattage amperage power supply battery charger charging adapter cable connector plug port hub dock splitter
          converter inverter transformer fuse relay switch sensor actuator motor servo stepper gyroscope accelerometer
          barometer thermometer microphone speaker camera lens display monitor panel pixel resolution refresh
          backlight brightness contrast touchscreen stylus trackpad keyboard keycap keyswitch mouse headset joystick
          controller webcam printer scanner cartridge toner projector television remote antenna receiver transmitter
          modem router storage drive disk platter spindle flash floppy cassette tape cooler cooling fan heatsink
          radiator thermal paste liquid airflow dust filter case chassis tower rack server mainframe workstation
          laptop notebook netbook handheld smartphone smartwatch wearable earbuds console graphics card bus lane
          bandwidth buffer firmware bootloader driver kernel embedded microcontroller breadboard jumper wire solder
          soldering iron flux multimeter oscilloscope probe pinout header datasheet schematic diagram prototype
          enclosure bracket screw screwdriver standoff hinge bezel magnet copper gold plastic aluminum glass ceramic
          lithium benchmark stress stability upgrade replace repair diagnose assemble disassemble tinker gadget
          appliance thermostat drone robot arm gripper wheel led laser barcode bluetooth infrared satellite tracker
          turbine quantum cryogenic analog digital binary logic gate oscillator crystal amplifier rectifier rotary
          knob dial button lever toggle bit byte nibble hexadecimal octal decimal checksum overheating throttling
          vibration density segment machine virtual`),
        security: split(`
          security cybersecurity password passphrase credential authentication authorization login logout permission
          role access privilege account identity biometric fingerprint token certificate signature encryption encrypt
          decryption decrypt cipher cryptography hash hashing salt key public private secret vault firewall antivirus
          malware virus worm trojan ransomware spyware adware rootkit keylogger botnet phishing spoofing spam scam
          fraud breach leak exposure incident response threat risk vulnerability exploit injection overflow backdoor
          bypass sanitize escape validate validation audit auditor compliance policy protocol handshake tunnel network
          packet sniffer router switch gateway subnet broadcast multicast port socket address hostname domain resolver
          nameserver proxy relay perimeter segment isolation sandbox quarantine honeypot intrusion detection
          prevention monitoring logging alert forensic evidence investigation analyst hacker hacking ethical pentest
          penetration tester scanner reconnaissance enumeration escalation persistence lateral payload obfuscation
          patching hardening baseline inventory asset endpoint device lockdown revoke expire rotate session timeout
          captcha verification verify trust untrusted zero anonymous privacy consent tracking surveillance disclosure
          bounty researcher advisory severity critical patch mitigation remediation recovery backup restore redundancy
          resilience disaster failover blackout outage denial flood traffic throttle blocklist allowlist whistleblower
          insider social engineering impersonation deepfake badge keycard lock camera guard checkpoint wallet
          blockchain ledger steganography checksum integrity confidentiality availability wireless ethernet fiber
          bandwidth latency throughput topology modem repeater extender coverage hotspot roaming cellular carrier
          satellite sanitizer deallocate pipe`),
        media: split(`
          video audio image photo graphic graphics vector bitmap raster thumbnail banner poster gallery slideshow
          podcast episode broadcast livestream streaming streamer playback player playlist subtitle caption transcript
          timeline footage clip trim montage storyboard screenplay voiceover narration microphone headphone speaker
          recording recorder studio mixer equalizer reverb waveform frequency sample bitrate codec encoder decoder
          transcoding container buffering lossless lossy stereo surround mono volume mute soundtrack animation
          keyframe tween motion greenscreen chroma overlay watermark exposure aperture focus lens zoom crop resize
          retouch saturation brightness hue palette swatch layer mask blending export share post repost feed follower
          subscriber influencer creator audience engagement hashtag mention comment reaction avatar username channel
          moderator trending viral meme article editor publisher journalist newsroom magazine advertising campaign
          branding sponsor copyright trademark plagiarism citation screencast webinar tutorial messenger pixel canvas
          sprite shader texture mesh polygon rendering rasterize raytracing camera lighting framerate engine physics
          collider vertex fragment tripod gimbal drone shutter sensor lightbox backdrop reflector portrait landscape
          panorama timelapse closeup angle framing composition director producer cinematographer actor audition
          rehearsal premiere trailer teaser credits documentary interview headline column press radio television
          station antenna network rating schedule rerun season cartoon comic illustration sketch drawing painting
          typography font logo mascot infographic presentation slide template brush pencil eraser gradient filter
          effect transition fade blur sharpen noise grain contrast histogram remix loop beat tempo melody harmony bass
          treble synthesizer sampler sequencer turntable vinyl cassette concert album single lyrics vocals chorus`)
      },
      verbs: split(`
        get set load save fetch parse render build create update delete remove insert find filter sort merge split
        join push read write open close start stop reset init check test validate format convert encode decode encrypt
        hash sign send receive connect retry cancel resolve reject dispatch emit listen watch track log print draw
        resize crop upload download compile deploy publish import export copy move clone select toggle show hide
        enable disable apply count compute append`),
      /* With punctuation on, words come out as lines of code. {a} {b} {c} are three different words,
       * {A} is capitalised, {ab} is camelCase, {AB} is PascalCase, {v} is a verb, {vb} is verbNoun and
       * {n} is
       * a number (a word while numbers are off) and {px} a size. Lines avoid "--" and "...", which phones rewrite. */
      code: [
        'const {a} = {vb}({c});',
        'let {ab} = {n};',
        'if ({a} === {n}) {',
        'return {a} + {b};',
        'for (const {a} of {ab}) {',
        'while ({a} < {n}) {',
        'function {vb}({a}, {c}) {',
        'const { {a}, {b} } = {c};',
        'import { {A} } from "{b}";',
        'export default {AB};',
        'console.log("{a}", {b});',
        '{a}.{v}({b} => {b}.{c});',
        '{ab}.push({ {a}: {n} });',
        'await {vb}("{a}");',
        '} catch (error) {',
        'switch ({a}.{b}) {',
        'case "{a}": break;',
        'class {AB} extends {C} {',
        'this.{a} = {b} || null;',
        '{a}[{b}] = {n};',
        'const {ab} = [{a}, {b}, {n}];',
        '{a} && {vb}({c});',
        'def {v}_{a}(self, {b}):',
        'return {{a}: {b}}',
        'if {a} not in {b}:',
        'for {a} in range({n}):',
        'from {a} import {b}',
        'print(f"{a}: {{a}}")',
        'with open("{a}.txt") as {b}:',
        'class {AB}({C}):',
        '{a}_{b} = {v}({c})',
        'raise ValueError("{a}")',
        'elif {a} >= {n}:',
        '{a}: {b} = None',
        '#{a} { margin: auto; }',
        '.{a}-{b} { color: {c}; }',
        'display: grid; gap: {px};',
        '.{a}:hover { cursor: pointer; }',
        '@media (min-width: {px}) {',
        '<div class="{a}"> {b} </div>',
        '<a href="/{a}"> {b} </a>',
        '<img src="{a}.png" alt="{b}" />',
        'SELECT {a}, {b} FROM {c};',
        'WHERE {a} = \'{b}\' ORDER BY {c};',
        'UPDATE {a} SET {b} = {n};',
        'git commit -m "{v} {a}"',
        'npm run {v}:{a}',
        'cd ~/{a}/{b} && ls',
        '"{a}": { "{b}": true },',
        'int {a} = {b}.length();',
        'public void {vb}(String {c}) {',
        'std::vector<int> {ab};',
        'fn {v}_{a}(&self) -> {B} {',
        'printf("%d\\n", {a});',
        '#include <{a}.h>',
        '// {v} the {a} {b}',
        '/* {a}: {b} */'
      ]
    },
    fiction: {
      label: 'fiction',
      glue: 0.3,
      core: split(`
        story chapter narrator villain hero heroine prologue epilogue sequel plot scene dialogue monologue metaphor
        irony suspense climax twist cliffhanger protagonist antagonist sidekick bookshop bookmark novel author poet
        publisher library verse stanza saga fable parable tragedy comedy page ending beginning character setting theme
        genre trilogy volume paperback hardcover reader writer editor draft manuscript memory dream promise secret
        letter journey stranger friend family brother sister mother father child village town road house window door
        night morning tomorrow yesterday forever upon beneath beyond silence whisper shadow voice heart hope fear
        courage truth lie choice change arrive depart return remember forget wonder imagine discover reveal listen
        watch wait search follow revenge crossing brave wandered whispered trembled remembered followed awakened
        priestess fisherman hedge maze kitchen doorway volcano circus capital snow mist funeral pilgrimage rescue
        shout anger fury mystery epic starry shimmering glittering gleaming faded dusty rusty crooked narrow winding
        steep remote quiet homesick opened imagined discovered revealed confessed betrayed forgave returned arrived
        departed wondered listened watched waited searched defeated`),
      genres: {
        fantasy: split(`
          dragon kingdom castle forest prophecy oath exile curse charm spell witch wizard oracle fate destiny chosen
          heir throne crown queen king prince princess knight squire bard minstrel ballad legend myth giant troll
          fairy elf dwarf goblin griffin unicorn phoenix serpent wolf moonlight starlight ember ash ruin temple tomb
          relic amulet talisman rune scroll tower dungeon quest ancient wicked enchanted vanished golden silver
          crimson apprentice alchemist sorcerer enchantress warlock healer hermit druid ranger paladin mage
          necromancer swordsman archer assassin emperor empress regent chancellor mermaid siren selkie golem ogre
          sphinx minotaur centaur chimera basilisk kraken leviathan wyvern hydra pegasus nymph dryad pixie gnome imp
          demon titan stallion raven falcon stag bear labyrinth citadel fortress palace cavern grotto glade thicket
          marsh moor realm empire province wilderness wasteland mountain valley river bridge gate portal shrine altar
          sanctuary solstice eclipse constellation twilight sword shield spear bow arrow axe staff wand dagger armor
          cloak hood cauldron potion elixir herb root petal thorn willow oak moss fern mushroom honey mead tavern
          innkeeper blacksmith feast banquet tournament coronation crystal gemstone ruby emerald sapphire amethyst orb
          grimoire tome incantation ritual summon conjure banish bewitch transform shapeshifter familiar immortal
          mortal eternal sacred forbidden cursed blessed magical mystical arcane prophet chieftain warlord warrior
          horde alliance stolen forgotten broken velvet lost found lantern firefly butterfly owl swan fox bramble
          birch pine cedar maple ivy ale stew berry canyon waterfall spring crossroads milestone vengeance noble
          humble reckless fearless`),
        mystery: split(`
          detective clue murder alibi motive suspect midnight fog secret diary inspector constable sheriff witness
          informant accomplice impostor thief burglar smuggler spy lawyer judge jury prisoner jailer trial verdict
          evidence fingerprint footprint magnifying lens notebook case casefile investigation interrogation interview
          confession accusation rumor gossip riddle puzzle cipher code inscription envelope seal telegram newspaper
          photograph locket key lock chest trunk drawer cabinet passage tunnel basement attic staircase corridor study
          parlor library alley rooftop warehouse dockyard harbor station platform carriage train hotel lobby mansion
          estate butler housekeeper gardener chauffeur governess steward heiress inheritance testament blackmail
          ransom kidnapping robbery heist forgery fraud conspiracy cover alias disguise mask glove trenchcoat umbrella
          pipe lamplight cobblestone revolver bullet poison antidote dagger weapon victim body coroner autopsy
          forensic laboratory chemist sample stain thread fiber hair ash cigarette matchbook ticket receipt ledger
          signature handwriting typewriter anonymous tip lead trail stakeout surveillance tail pursuit chase ambush
          escape fugitive culprit criminal gangster mobster bribe corruption scandal affair betrayal deceit deception
          lying suspicion doubt hunch instinct deduction logic reasoning theory pattern timeline contradiction flaw
          detail overlooked hidden locked vanished missing stolen unsolved cold solved peculiar curious mysterious
          cunning clever sly nervous ruthless treacherous pendulum clock hourglass locksmith chessboard square purse
          satchel window curtain threshold banker uncovered unlocked gambler highwayman outlaw bandit mercy justice
          innocence solemn stare frown restless`),
        horror: split(`
          haunted phantom ghost spirit manor corridor candle mirror portrait fog midnight nightmare graveyard
          mausoleum crypt coffin tomb burial gravedigger tombstone epitaph asylum orphanage cellar attic basement
          chamber abandoned deserted decaying rotting crumbling creaking dripping scratching howling moaning wailing
          screaming scream shriek echo footsteps heartbeat breath shiver tremble shudder terror dread fright panic
          horror madness insanity paranoia obsession delusion vampire werewolf ghoul gargoyle banshee zombie skeleton
          skull bone mummy demon devil fiend monster creature beast specter wraith poltergeist apparition possession
          exorcism ritual sacrifice cult occult seance medium curse hex omen superstition unlucky raven crow bat
          spider rat wolf hound cat snake moth maggot worm swarm web dust mold fungus slime blood wound scar flesh
          claw fang talon teeth eyes stare hollow pale grim gruesome ghastly ghostly eerie sinister ominous dreadful
          gloomy dark darkness shadowy murky misty moonlit cold icy silent lifeless undead unholy wicked evil
          malevolent twisted grotesque uncanny forbidden doomed trapped lost alone helpless hunted stalked lurking
          creeping crawling hiding watching waiting whispering knocking latch hinge doorknob floorboard chandelier
          wallpaper doll clown puppet mask scarecrow carnival cornfield cabin woods swamp lake well storm thunder
          lightning blackout lantern matches axe knife chainsaw rope chain shovel cage nightfall witching hour buried
          survivor victim butcher surgeon scientist experiment specimen mutation plague infection grave prison winter
          frost dusk executioner sleepless weary invisible bell whistle murmur despair fear shame guilt closed climbed
          crept fled`),
        romance: split(`
          love lover beloved sweetheart darling heartbeat heartbroken heartache longing passion devotion tenderness
          affection desire romance courtship flirt blush embrace kiss caress handshake gesture smile glance gaze wink
          laughter tear sigh whisper bride groom wedding ceremony chapel vows ring bouquet veil gown tuxedo champagne
          toast honeymoon anniversary engagement proposal betrothed fiance husband wife partner soulmate companion
          admirer suitor rival crush date dinner candlelight picnic garden orchard rose lily tulip violet petal
          perfume ribbon necklace locket bracelet pearl diamond jewel gift chocolate wine dance waltz ballroom
          orchestra violin piano serenade melody song poem poetry sonnet verse letter envelope postcard confession
          secret promise forever always together apart distance reunion farewell goodbye homecoming arrival departure
          station airport seaside beach sunset sunrise moonlight starlight stars rain umbrella snowfall fireplace
          blanket cottage balcony terrace cafe bakery bookshop florist gallery theater opera masquerade summer spring
          autumn winter evening morning breeze gentle tender warm soft sweet shy charming graceful handsome beautiful
          elegant radiant lovely faithful loyal honest patient hopeful grateful lonely jealous stubborn proud nervous
          breathless speechless smitten enchanted captivated inseparable destined fate destiny chance encounter spark
          chemistry attraction magnetism misunderstanding argument apology forgiveness jealousy heartfelt sincere
          trust loyalty kindness happiness joy bliss sorrow grief yearning memory photograph diary childhood
          friendship neighbor stranger meeting whirlwind elope cherish adore comfort hold treasure orphan twin widow
          cousin uncle aunt grandmother envy pride lagoon meadow oasis hearth courtyard flute harp brooch sibling dawn
          apple pie bread curiosity wept vowed swore dreamed lingered hesitated peculiar wistful`),
        'sci-fi': split(`
          spaceship starship rocket shuttle cockpit airlock hatch hull thruster engine hyperdrive warp wormhole portal
          galaxy nebula planet moon asteroid comet orbit gravity vacuum star sun supernova quasar void cosmos universe
          constellation colony settlement outpost dome habitat station satellite beacon signal transmission frequency
          radar scanner sensor probe rover drone robot android cyborg automaton machine computer mainframe algorithm
          intelligence sentient synthetic artificial hologram interface neural implant prosthetic clone cloning
          genetic mutation mutant hybrid specimen laboratory scientist professor engineer pilot captain commander
          navigator crew cadet astronaut cosmonaut explorer pioneer colonist smuggler bounty hunter mercenary rebel
          rebellion resistance empire federation council alliance corporation syndicate regime dictator dystopia
          utopia apocalypse wasteland fallout radiation reactor plasma laser blaster pulse cannon forcefield shield
          armor exosuit helmet visor jetpack hoverboard hovercraft teleport teleporter cryosleep stasis chamber
          capsule pod cryogenic oxygen hydrogen fuel cell battery circuit voltage antimatter quantum particle
          dimension parallel paradox timeline timewarp chronology future futuristic century millennium simulation
          virtual reality glitch matrix program upload download consciousness memory telepathy telekinesis alien
          extraterrestrial humanoid parasite hive swarm insectoid reptilian species lifeform invasion abduction
          encounter contact saucer mothership armada fleet squadron dogfight evacuation distress mayday quarantine
          contamination outbreak vaccine serum formula experiment prototype blueprint invention discovery theory
          physics megacity skyscraper neon metropolis underground bunker silo vault monorail airship steampunk
          cyberpunk terraform atmosphere storm crater canyon desert glacier horizon launchpad countdown ignition
          liftoff landing touchdown wreckage salvage repair drifting stranded infinite unknown distant metallic
          luminous telescope globe equinox astronomer inventor eclipse solitude ambition triumph defeat`),
        history: split(`
          emperor empress monarch king queen duke duchess baron baroness count countess earl lord lady knight squire
          page herald messenger courier scribe scholar monk abbot nun priest bishop pope pilgrim crusade cathedral
          abbey monastery chapel castle fortress citadel rampart moat drawbridge courtyard palace court courtier
          ambassador advisor regent chancellor throne crown scepter coronation dynasty empire republic province colony
          frontier border treaty truce siege battle war battlefield cavalry infantry archer swordsman musket cannon
          gunpowder saber lance shield armor banner drum trumpet soldier sergeant lieutenant captain general admiral
          navy fleet frigate galleon schooner mast sail anchor compass map chart cartographer navigator sailor captive
          pirate harbor port island voyage expedition mutiny shipwreck treasure trade merchant spice silk cotton tea
          coffee sugar salt gold silver coin tax tribute guild craftsman mason carpenter blacksmith weaver baker
          miller tanner cobbler tailor potter farmer shepherd peasant serf servant freedom revolution uprising revolt
          rebellion riot barricade guillotine execution exile prison dungeon trial tribunal decree edict charter
          constitution parliament senate senator consul gladiator legion centurion chariot arena amphitheater aqueduct
          temple pharaoh pyramid sphinx papyrus hieroglyph obelisk philosopher orator historian archive chronicle
          scroll parchment quill inkwell printing press pamphlet newspaper telegraph railway locomotive steam factory
          mill mine lantern candle carriage stagecoach horse saddle plague famine drought flood harvest festival fair
          market tavern inn cottage manor estate plow windmill duel honor duty loyalty ancestor descendant heirloom
          legacy ancient medieval colonial victorian wartime trench bunker rationing blackout refugee homeland tempest
          gale blizzard wanderer traveler nomad governess physician apothecary surgeon nurse mentor coachman
          clockmaker lighthouse keeper harbormaster shore cliff tundra surrender victory downfall redemption
          bookseller boot beggar rider wisdom faith greed folly cruel merciful tattered ragged galloped`)
      }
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
    cars: {
      label: 'cars',
      glue: 0.2,
      words: split(`
        car cars automobile vehicle engine motor cylinder piston crankshaft camshaft valve lifter pushrod rocker rod
        bearing block manifold intake exhaust header catalytic converter muffler tailpipe resonator turbocharger
        supercharger intercooler wastegate blowoff boost compressor carburetor injector injection throttle pedal
        ignition spark plug coil distributor alternator starter battery fuse relay wiring harness sensor radiator
        coolant thermostat hose clamp fan belt pulley tensioner gasket seal oil dipstick filter sump pump fuel tank
        gasoline petrol diesel hybrid electric charger charging socket range regenerative hydrogen ethanol octane
        mileage consumption emissions horsepower torque rpm redline idle displacement compression inline flat rotary
        boxer straight naturally aspirated transmission gearbox gear clutch flywheel driveshaft differential axle
        halfshaft joint synchro shifter paddle manual automatic sequential neutral reverse overdrive ratio drivetrain
        powertrain chassis frame unibody subframe suspension damper shock absorber spring coilover strut wishbone
        control arm bushing stabilizer swaybar camber caster toe alignment ride height lowered lifted airbag seatbelt
        pretensioner crumple bumper grille hood bonnet fender quarter panel door handle hinge window windshield
        windscreen wiper washer mirror sunroof convertible roof pillar trunk boot tailgate hatch spoiler wing splitter
        diffuser skirt vent scoop louver antenna headlight taillight foglight indicator blinker halogen xenon laser
        beam brake caliper rotor disc drum pad fluid booster handbrake traction stability cruise lane assist parking
        camera radar lidar autopilot navigation dashboard cluster speedometer tachometer odometer gauge warning light
        horn steering wheel column rack pinion airflow heater defroster climate seat leather alcantara suede fabric
        upholstery headrest armrest console cupholder glovebox carpet mat stereo speaker subwoofer bluetooth keyfob
        immobilizer alarm tire tyre tread sidewall rim alloy forged spoke hubcap lug nut wrench jack spare puncture
        inflate pressure rubber compound slick winter studded wheelbase track width clearance curb weight sedan saloon
        coupe hatchback estate wagon minivan van pickup truck lorry crossover roadster spyder targa cabriolet
        limousine supercar hypercar hotrod muscle classic vintage oldtimer youngtimer lowrider restomod sleeper kei
        buggy offroader jeep camper motorhome taxi ambulance racer prototype concept facelift edition trim badge
        emblem paint primer lacquer metallic pearl matte gloss chrome wrap vinyl polish wax detailing ceramic coating
        rust dent scratch weld beater garage workshop mechanic technician toolbox ratchet screwdriver torx lift hoist
        creeper diagnostic scanner repair service maintenance inspection overhaul rebuild swap tuning tuner mod
        modified aftermarket bodykit widebody stance fitment bolt bracket dealer dealership showroom salesman lease
        finance insurance warranty registration license plate owner buyer seller auction collector restoration barn
        concours meet convoy roadtrip journey commute traffic jam congestion rush hour highway motorway freeway
        autobahn expressway toll tunnel bridge roundabout intersection junction crossing crosswalk shoulder median
        ramp exit merge overtake yield stop signal speed limit ticket police driver passenger chauffeur learner
        instructor pedestrian cyclist carpark meter driveway valet tow towing hitch trailer roadside breakdown
        emergency hazard triangle asphalt gravel cobblestone pothole curve corner hairpin mountain serpentine coast
        desert countryside scenic sunset nighttime drizzle fog snow ice aquaplaning drift burnout donut launch
        acceleration mile dragstrip dyno sprint lap circuit hillclimb rallycross endurance touring stock karting
        autocross gymkhana trackday paddock marshal steward telemetry strategy undercut qualifying grid podium
        champagne trophy champion team factory privateer homologation regulation stopwatch porsche ferrari lamborghini
        maserati bugatti mclaren bentley jaguar mercedes audi volkswagen opel volvo saab renault peugeot citroen fiat
        lancia skoda toyota honda nissan mazda subaru mitsubishi suzuki lexus hyundai kia ford chevrolet dodge
        cadillac pontiac buick chrysler tesla rivian lotus morgan mini smart sporty agile nimble responsive powerful
        efficient economical reliable durable luxurious comfortable spacious compact aggressive sleek curvy boxy
        iconic legendary rare exotic affordable expensive quick rapid roaring rumbling purring screeching revving
        cruising racing drifting braking accelerating overtaking polishing restoring race racetrack finish checkered
        flag turbo nitro shortcut chicane apex oval pitstop pit crew upshift downshift grip spinout understeer
        oversteer accelerate velocity momentum aerodynamic downforce slipstream collision crash wreck rollover barrier
        guardrail tarmac dirt rain street alley rally offroad motocross kart formula livery decal sponsor navigator
        split timer countdown practice standings points season rival chase pursuit getaway roadblock siren cockpit
        calibration reflex precision flawless adrenaline reckless daredevil stunt stadium penalty referee`)
    }
  };

  /* Words are dealt like cards: a list is shuffled and used up before any of it comes back, and no
   * word returns within the next GAP words. Decks outlive a test, so a restart brings new words too. */
  const GAP = 60;
  const CORE = 0.12;   // share of core words when only some genres are picked
  const decks = {}, lines = {}, names = {};
  let recent = [];

  function shuffle(list, rng) {
    const out = list.slice();
    for (let k = out.length - 1; k > 0; k--) {
      const j = Math.floor(rng() * (k + 1));
      [out[k], out[j]] = [out[j], out[k]];
    }
    return out;
  }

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
      deck.unshift(...shuffle(list, rng));
    }
  }

  // Library words that no language would accept as a name.
  const RESERVED = split(`return void static final public private abstract interface enum union struct class import export
    package await promise throw catch try finally assert loop null undefined float double integer string boolean template
    virtual override lambda select insert update delete join commit rollback debugger global default namespace module`);

  /* One line of made-up code from the category's patterns, filled with words from its library. */
  function codeLine(category, name, words, cat, numbers, rng) {
    const short = names[name] || (names[name] = words.filter(w => w.length <= 8 && !RESERVED.includes(w)));
    const order = lines[category] || (lines[category] = []);
    if (!order.length) order.push(...shuffle(cat.code, rng));
    const cap = w => w[0].toUpperCase() + w.slice(1), made = {};
    const word = k => made[k] || (made[k] = k === 'v' ? deal(category + ':verbs', cat.verbs, rng) : deal(name + ':short', short, rng));
    const number = () => [0, 1, 2, 8, 10, 16, 24, 32, 64, 100, 200, 256, 404, 443, 500, 512, 1024, 3000, 8080][Math.floor(rng() * 19)];
    return order.pop().replace(/\{(vb|ab|AB|px|[abcvnABC])\}/g, (_, k) =>
      k === 'n' ? (numbers ? number() : word('n')) :
      k === 'px' ? (numbers ? number() + 'px' : 'auto') :
      k === 'vb' ? word('v') + cap(word('b')) :
      k === 'ab' ? word('a') + cap(word('b')) :
      k === 'AB' ? cap(word('a')) + cap(word('b')) :
      k === k.toLowerCase() ? word(k) : cap(word(k.toLowerCase())));
  }

  /* Returns next(): one random word. */
  function generator(category, opts, rng) {
    opts = opts || {};
    rng = rng || Math.random;
    const cat = CATEGORIES[category];
    const { name, words, core } = pool(category, opts.genres);
    let sentence = true, line = [];

    return function next() {
      if (opts.punctuation && cat.code) {
        while (!line.length) line = codeLine(category, name, words, cat, opts.numbers, rng).split(' ');
        return line.shift();
      }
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

  // With every genre on, the whole library is in play.
  for (const cat of Object.values(CATEGORIES))
    if (cat.genres) cat.words = [...new Set([...cat.core, ...Object.values(cat.genres).flat()])];

  /* The words in play for the picked genres. All of them, or none given, means the whole category. */
  function pool(category, genres) {
    const cat = CATEGORIES[category];
    const picked = cat.genres ? Object.keys(cat.genres).filter(g => (genres || []).includes(g)) : [];
    if (!picked.length || picked.length === Object.keys(cat.genres).length) return { name: category, words: cat.words, core: null };
    return { name: category + ':' + picked.join('+'), words: [...new Set(picked.flatMap(g => cat.genres[g]))], core: cat.core };
  }

  const api = { CATEGORIES, GLUE, GAP, pool, generator };
  if (typeof module !== 'undefined') module.exports = api; else root.Words = api;
})(this);
