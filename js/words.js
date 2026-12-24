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
    coding: {
      label: 'coding',
      glue: 0,
      core: split(`
        code coding program programmer programming developer software hardware digital technology computer laptop
        desktop mobile tablet device system platform application interface user account profile screen keyboard mouse
        cursor window menu button icon file folder document version update upgrade install download upload backup
        restore release launch beta feature bug crash error warning fix patch support ticket project team meeting
        deadline prototype design test testing demo startup innovation engineer engineering technician specialist
        documentation tutorial manual license opensource community forum automation robot robotics smart wireless
        online offline internet connection settings configuration performance speed efficient reliable modern legacy
        compatible experimental accessibility usability workflow productivity notification freeze contract embed
        return value type number character map export syntax grammar statement operand scope local indent bracket
        brace parenthesis semicolon comma quote backslash underscore hyphen ampersand asterisk comment identifier
        assignment declaration definition implementation heuristic greedy memoize backtrack sort search traverse
        append prepend pop splice reduce concat reverse shuffle swap compare equality edge vertex leaf parent child
        sibling linked trie length size capacity try modulo increment decrement counter matcher parse format encoding
        decoding polymorphic absolute exponent unicode ascii ternary nullable readonly optional mutable immutable case
        break continue mixin getter setter hoisting currying sentinel lexer debug console profiling refactoring
        technical debt review extension filename editor plugin snippet autocomplete shortcut scaffold boilerplate
        contributor maintainer issue milestone sprint backlog standup kanban agile scrum roadmap bugfix hotfix
        reproduce workaround capture loader diff blame squash cherrypick bisect compile submodule compatibility readme
        wiki retrospective pairing mentor onboarding cleanup watcher stdin stdout selection highlight minimap
        multiline keybinding`),
      // By job, because few people know every language.
      genres: {
        frontend: split(`
          browser website webpage frontend javascript typescript react angular svelte hypertext markup stylesheet
          element attribute selector property margin padding border flexbox grid layout responsive viewport animation
          transition transform gradient opacity shadow font typography form input checkbox dropdown slider modal
          tooltip navbar sidebar footer header container wrapper component props state hook render rerender hydrate
          directive binding reactive store reducer action context provider router route lazy bundle bundler minify
          transpile polyfill sourcemap wireframe mockup breakpoint event listener handler callback closure promise
          async await hyperlink anchor link button carousel accordion breadcrumb pagination scroll sticky hover focus
          tab sitemap keyword ranking analytics landing conversion impression heatmap persona journey iteration
          contrast gesture touchscreen widget emoji favicon homepage banner headline checkout cart signup newsletter
          cookie storage session cache debounce throttle locale theme toolbar bookmark incognito homescreen preview
          pixel canvas vector bitmap thumbnail gallery slideshow video audio image photo icon palette swatch hue
          saturation brightness layer mask overlay crop resize aspect ratio keyframe easing sprite shader logo
          branding illustration sketch infographic presentation template prototype pattern accessibility semantics tag
          script prerender snapshot linter formatter screenshot placeholder label textarea fieldset radio toggle badge
          avatar spinner skeleton toast popover drawer navigation menu column spacing alignment baseline kerning serif
          monospace cursor pointer clipboard fullscreen darkmode designer`),
        backend: split(`
          server backend java kotlin golang ruby spring request response payload endpoint middleware proxy gateway
          router controller service repository model entity domain subdomain hostname localhost session cookie token
          authentication authorization login logout permission role credential password hash salt encryption
          certificate signature handshake protocol socket polling webhook stream queue broker publisher subscriber
          topic consumer producer event listener cache redis memcached expiry timeout retry fallback idempotent
          throttle limiter latency throughput bandwidth concurrency thread threading pool executor future promise
          asynchronous synchronous blocking lock mutex deadlock transaction rollback commit isolation validation
          sanitize serialize deserialize parser schema contract interface abstract class object instance method
          constructor inheritance polymorphism encapsulation abstraction override overload generic annotation
          decorator injection dependency container singleton factory builder adapter facade strategy observer visitor
          pattern enum constant static final private public protected exception throw catch finally logger logging
          trace stacktrace debugger breakpoint framework library package module namespace import runtime compiler
          bytecode garbage collector heap monolith microservice serverless scheduler worker job batch pagination
          filter sorting mapping persistence migration connection driver query result exchange status header body
          parameter argument route version deprecated documentation postman integration coverage mock stub fixture
          assertion unit regression refactor codebase business logic requirement invoice payment billing notification
          mailer upload storage bucket locale currency timestamp uuid`),
        sql: split(`
          database table column row record schema query select insert update delete upsert merge join inner outer left
          right full cross union intersect except distinct where having group order limit offset ascending descending
          between like exists null coalesce primary foreign unique composite surrogate natural key constraint check
          default reference cascade restrict index indexing clustered covering partial bitmap hashing btree scan seek
          plan planner optimizer explain statistics cardinality selectivity cost view materialized temporary procedure
          function trigger cursor sequence identity transaction commit rollback savepoint isolation snapshot
          serializable repeatable lock blocking deadlock concurrency vacuum tablespace partition shard sharding
          replica replication failover backup restore recovery archive retention migration normalize denormalize
          normalization relational relation tuple attribute entity cardinal integer decimal numeric varchar char text
          boolean date timestamp interval array enum blob aggregate sum average count minimum maximum median
          percentile rank window frame preceding following lag lead pivot unpivot subquery nested correlated recursive
          common expression alias wildcard predicate operator literal string concatenate substring trim upper lower
          cast convert extract round ceiling floor warehouse lake mart fact dimension star snowflake grain staging
          ingestion pipeline extraction transformation loading incremental batch dashboard report analyst analytics
          metric insight customer product invoice payment supplier inventory employee department salary region quarter
          revenue discount quantity category shipment refund ledger account balance duplicate missing cleaning quality
          lineage catalog governance grant revoke privilege role owner administrator postgres mysql sqlite oracle
          dialect connection`),
        python: split(`
          python notebook interpreter indentation whitespace colon function lambda decorator generator iterator
          iterable comprehension list tuple dictionary set string integer float boolean none slice index range
          enumerate zip unpack yield import module package library virtual environment dependency docstring annotation
          typing dataclass class instance method attribute inherit exception raise except finally assert context
          manager closure keyword argument default global nonlocal recursion script automation scraper crawler parser
          regex numpy pandas scipy matplotlib seaborn jupyter django flask pytest tensorflow pytorch dataframe series
          array matrix vector tensor scalar dimension shape reshape broadcast dtype chart plot histogram scatter axis
          legend outlier trend forecast statistics probability distribution variance deviation correlation regression
          hypothesis significance confidence interval sample sampling bias machine learning model training inference
          dataset label classifier classification clustering neural neuron network layer weight epoch batch embedding
          transformer attention token tokenizer prompt chatbot agent accuracy precision recall gradient descent loss
          optimizer overfitting underfitting validation benchmark feature extraction reinforcement reward policy
          supervised unsupervised generative synthetic corpus language vision speech recognition translation sentiment
          recommendation retrieval similarity distance neighbor forest decision tree boosting ensemble random seed
          noise signal anomaly detection prediction estimate parameter hyperparameter tuning evaluation experiment
          visualization scientist researcher cleaning missing duplicate normalize scale encode decode pickle
          spreadsheet timestamp quantile kernel activation dropout checkpoint pipeline`),
        devops: split(`
          terminal shell bash linux unix ubuntu debian kernel command prompt flag option alias path directory
          permission root sudo user group process daemon service signal kill pipe redirect grep cron schedule symlink
          mount volume disk partition repository commit clone fetch pull push branch merge rebase conflict stash
          checkout tag changelog upstream origin release rollback rollout canary deploy deployment pipeline runner
          stage artifact build integration delivery automation container image registry docker kubernetes
          orchestration cluster node pod replica namespace ingress sidecar helm chart manifest terraform ansible
          playbook inventory provisioning infrastructure configuration drift template variable secret vault credential
          certificate firewall subnet router gateway proxy balancer domain resolver nameserver port socket address
          packet network tunnel perimeter segment peering cloud region zone bucket instance serverless function queue
          autoscale scaling quota billing cost latency throughput uptime availability redundancy failover disaster
          recovery backup restore snapshot monitoring alert dashboard metric telemetry tracing logging logs incident
          response outage postmortem runbook oncall pager escalation severity threshold probe heartbeat healthcheck
          security vulnerability patch patching hardening audit compliance policy scanner exploit malware ransomware
          phishing antivirus intrusion encryption authentication token identity access privilege bastion sandbox
          isolation virtual machine hypervisor host server hostname environment production staging workspace lockfile
          dependency version semantic script workflow trigger webhook monorepo config yaml cybersecurity encrypt
          decrypt cipher virus worm trojan rootkit botnet spoofing breach exposure threat risk backdoor bypass
          honeypot forensic pentest reconnaissance lockdown expire verify trust denial flood blocklist allowlist
          integrity`),
        systems: split(`
          compiler linker assembler assembly instruction opcode register accumulator stack heap pointer reference
          dereference address memory allocate allocation deallocate free leak overflow underflow buffer segment
          segmentation fault paging page virtual physical cache coherence miss pipeline branch predictor interrupt
          exception trap kernel userspace driver firmware bootloader embedded microcontroller peripheral bus serial
          clock cycle timer watchdog bitmask bitwise shift rotate mask flag byte nibble word endian alignment padding
          struct union enum typedef macro preprocessor include header source object binary executable library static
          dynamic shared symbol table relocation inline volatile extern signed unsigned integer float double char void
          constant template specialization overload operator constructor destructor inheritance move semantics
          ownership borrow lifetime smart unique iterator container vector array string queue tree graph hash bucket
          collision algorithm complexity logarithm recursion loop unroll vectorize optimize optimization profile
          profiler benchmark sanitizer debugger breakpoint watchpoint backtrace core dump thread process fork spawn
          scheduler context switch mutex semaphore spinlock condition barrier atomic lockfree race deadlock starvation
          concurrent parallel signal handler socket descriptor file filesystem inode block sector mount device syscall
          system interface portable platform architecture processor simulator emulator hypervisor engine renderer
          physics shader rasterize polygon mesh texture framebuffer realtime deterministic latency throughput
          undefined behavior warning toolchain makefile cmake crosscompile datasheet pinout checksum parity protocol
          encoder decoder codec compression`)
      },
      verbs: split(`
        get set load save fetch parse render build create update delete remove insert find filter sort merge split
        join push read write open close start stop reset init check test validate format convert encode decode encrypt
        hash sign send receive connect retry cancel resolve reject dispatch emit listen watch track log print draw
        resize crop upload download compile deploy publish import export copy move clone select toggle show hide
        enable disable apply count compute append`),
      /* With punctuation on, words come out as lines of code: only the kind the picked jobs write.
       * {a} {b} {c} are three different names, {t} {m} {d} a table, amount or date, {A} is capitalised, {ab} is camelCase, {AB} is PascalCase,
       * {v} is a verb and {vb} is verbNoun. Lines with a digit or {n} need numbers switched on.
       * Lines avoid "--" and "...", which phones rewrite. */
      code: {
        frontend: {
          names: split(`
            user cart card modal menu theme button header footer sidebar item title avatar profile search filter
            banner gallery slider form field label icon link page view panel badge toast hero product image video
            status tab list row column container wrapper`),
          lines: [
            'const { {a}, {b} } = props;',
            'const [{a}, set{A}] = useState(null);',
            'useEffect(() => { {vb}(); }, [{a}]);',
            'export default function {AB}() {',
            'return <{A} {b}={{c}} />;',
            'import { {A} } from "./{b}";',
            '<button onClick={{vb}}> {A} </button>',
            '<div class="{a} {b}">',
            '<img src="{a}.png" alt="{b}" />',
            '<a href="/{a}"> {b} </a>',
            '<input type="text" name="{a}" />',
            '.{a} { display: flex; }',
            '.{a}-{b} { margin: auto; }',
            '.{a}:hover { cursor: pointer; }',
            '#{a} { position: sticky; }',
            '.{a} > .{b} { overflow: hidden; }',
            'justify-content: space-between;',
            'const {a} = useRef(null);',
            '{a}.onclick = () => {vb}();',
            '{a}.className = "{b}";',
            'const {a} = await fetch("/{b}");',
            '{ab}.map({c} => {c}.{a});',
            'if (!{a}) return null;',
            '<form onSubmit={{vb}}>',
            'interface {AB} { {c}: string; }',
            'console.log("{a}", {b});',
            'display: grid; gap: {n}px;',
            '@media (min-width: {n}px) {',
            'transition: opacity {n}ms ease;',
            '.{a} { z-index: {n}; }',
            'padding: {n}px {n}px;',
            'font-size: {n}px;',
            'setTimeout({v}, {n});'
          ]
        },
        backend: {
          names: split(`
            user order account invoice payment product customer session token message report address booking ticket
            coupon category comment article project task event client contract shipment review profile image document
            member team employee supplier policy basket request`),
          lines: [
            'public class {AB} {',
            'private final {A}Service {a};',
            'public {A} find{A}(String {b}) {',
            'return repository.findAll();',
            'throw new {A}Exception();',
            'if ({a} == null) {',
            '@GetMapping("/{a}")',
            '@PostMapping("/{a}")',
            'List<{A}> {a}List = new ArrayList<>();',
            'for ({A} {a} : {a}List) {',
            '{a}.set{B}(null);',
            '} catch (IOException error) {',
            'logger.info("{a} saved");',
            '@Override public String toString() {',
            'GET /api/{a}/{b}',
            'POST /api/{a}',
            'Authorization: Bearer {a}',
            '{ "{a}": { "{b}": true } }',
            'return Response.ok({a});',
            'this.{a} = {a};',
            'var {a} = {b}.get{C}();',
            'public record {A}(String {b}) {}',
            'return {a}.toList();',
            'Optional<{A}> {a} = {vb}();',
            'if ({a}.equals({b})) {',
            'Map<String, {A}> {b} = new HashMap<>();',
            'public interface {A}Repository {',
            'private boolean is{A}Valid() {',
            'response.setStatus({n});',
            'int {a}Count = {n};',
            'server.port={n}',
            'if ({a}.size() > {n}) {',
            'Thread.sleep({n});',
            'Content-Length: {n}'
          ]
        },
        sql: {
          names: split(`
            name email status price amount quantity country city region category salary discount total created_at
            updated_at order_date due_date paid_at birthday phone address title rating currency department manager
            balance stock weight color brand score level language`),
          tables: split(`
            users orders customers products invoices payments employees departments categories suppliers shipments
            reviews sessions accounts addresses events tickets subscriptions stores regions cities countries sales
            refunds`),
          amounts: split(`price amount quantity salary discount total balance stock weight score cost tax`),
          dates: split(`created_at updated_at order_date due_date paid_at birthday`),
          lines: [
            'SELECT * FROM {t};',
            'SELECT {a}, {b} FROM {t}',
            'SELECT DISTINCT {a} FROM {t};',
            'SELECT COUNT(*) AS total FROM {t};',
            'SELECT AVG({m}), MAX({m}) FROM {t}',
            'SELECT {a}, SUM({m}) AS total',
            'WHERE {a} IS NOT NULL',
            'WHERE status = \'paid\' AND {m} > {m}',
            'WHERE {a} LIKE \'%son\'',
            'WHERE {a} IN (SELECT {a} FROM {t})',
            'AND {d} >= CURRENT_DATE',
            'ORDER BY {a} DESC, {b} ASC;',
            'GROUP BY {a}, {b}',
            'HAVING SUM({m}) > AVG({m})',
            'INNER JOIN {t} USING ({a})',
            'LEFT JOIN {t} AS t ON t.id = user_id',
            'INSERT INTO {t} ({a}, {b})',
            'VALUES (\'vienna\', NULL, TRUE);',
            'UPDATE {t} SET {a} = NULL',
            'DELETE FROM {t} WHERE {d} < NOW();',
            'CREATE TABLE {t} (',
            'id SERIAL PRIMARY KEY,',
            '{a} TEXT NOT NULL UNIQUE,',
            'CREATE INDEX ON {t} ({a}, {b});',
            'ALTER TABLE {t} ADD COLUMN {a} TEXT;',
            'DROP VIEW IF EXISTS {t};',
            'FOREIGN KEY ({a}) REFERENCES {t}',
            'CASE WHEN {a} THEN {b} ELSE {c} END',
            'COALESCE({a}, {b}) AS {c}',
            'RANK() OVER (PARTITION BY {a})',
            'WITH recent AS (SELECT * FROM {t})',
            'EXPLAIN ANALYZE SELECT * FROM {t};',
            'GRANT SELECT ON {t} TO analyst;',
            'BEGIN; TRUNCATE {t}; COMMIT;',
            'LIMIT {n} OFFSET {n};',
            'HAVING COUNT(*) > {n}',
            'WHERE {m} BETWEEN {n} AND {n}',
            '{a} VARCHAR({n}) NOT NULL,',
            'ROUND({m} * {n}, 2) AS total',
            'SET stock = stock + {n}'
          ]
        },
        python: {
          names: split(`
            data rows user text words lines items result labels scores values prices batch sample features target
            weights image tokens model config path name count total mean row key value index query answer records
            column session step epoch`),
          lines: [
            'def {v}_{a}({b}):',
            'def {v}_{a}(self, {b}):',
            'class {AB}:',
            'for {a} in {b}:',
            'for {a}, {b} in {c}.items():',
            'if {a} not in {b}:',
            'elif {a} is None:',
            'import numpy as np',
            'import pandas as pd',
            'from pathlib import Path',
            'df = pd.read_csv("{a}.csv")',
            'df["{a}"].mean()',
            'df.groupby("{a}").sum()',
            '{a} = [{b} for {b} in {c}]',
            'print(f"{a}: {{b}}")',
            'with open("{a}.txt") as file:',
            'return {a}, {b}',
            'raise ValueError("{a}")',
            'except KeyError as error:',
            '{a} = {b}.get("{c}")',
            'sorted({a}, key=lambda {b}: {b}.{c})',
            'self.{a} = {a}',
            'if __name__ == "__main__":',
            'model.fit({a}, {b})',
            '{a} = model.predict({b})',
            'plt.plot({a}, label="{b}")',
            '{a}: list[str] = []',
            '@property',
            '", ".join({a})',
            'yield {a}',
            'for {a} in range({n}):',
            '{a} = np.zeros({n})',
            'assert len({a}) == {n}',
            '{a} = {b}[:{n}]',
            'time.sleep({n})',
            'df.head({n})'
          ]
        },
        devops: {
          names: split(`
            web api app worker backend frontend proxy cache database queue auth billing search staging backup monitor
            gateway logs metrics scripts config deploy release cluster server storage mailer scheduler runner
            dashboard`),
          lines: [
            'docker run -d {a}',
            'docker build -t {a} .',
            'docker compose up -d',
            'kubectl get pods -n {a}',
            'kubectl apply -f {a}.yaml',
            'kubectl logs {a}-{b}',
            'git commit -m "{v} {a}"',
            'git push origin {a}',
            'git checkout -b {a}-{b}',
            'git rebase main',
            'FROM alpine AS {a}',
            'COPY {a}/ ./{b}/',
            'RUN apt install {a}',
            'ssh admin@{a}.local',
            'sudo systemctl restart {a}',
            'tail -f /var/log/{a}.log',
            'grep -r "{a}" ./{b}',
            'cat {a}.log | grep error',
            'chmod +x {a}.sh',
            'export PATH="$PATH:/{a}"',
            'if [ -f "{a}.txt" ]; then',
            'for file in *.log; do',
            'image: {a}:latest',
            'resource "aws_instance" "{a}" {',
            'terraform apply -target={a}',
            'helm install {a} ./{b}',
            'runs-on: ubuntu-latest',
            '- name: {v} {a}',
            'needs: [{a}, {b}]',
            'ansible-playbook {a}.yml',
            'curl -s localhost:{n}/{a}',
            'replicas: {n}',
            'EXPOSE {n}',
            'memory: {n}Mi',
            'kill -9 {n}',
            'chmod 644 {a}.conf',
            'head -n {n} {a}.log'
          ]
        },
        systems: {
          names: split(`
            buffer node head tail next size count index offset flags state key value list tree table queue stack block
            page frame packet device timer clock cursor length data parent child thread task pool cache entry bucket
            handle sensor pixel mesh player entity`),
          lines: [
            '#include <stdio.h>',
            '#include "{a}.h"',
            'char *{a} = NULL;',
            'void {v}_{a}(int {b}) {',
            'printf("%d\\n", {a});',
            'if ({a} == NULL) {',
            'free({a});',
            '{a}->{b} = {c};',
            'for (auto& {a} : {b}) {',
            'std::vector<int> {a};',
            'std::cout << {a} << std::endl;',
            'struct {a} *{b} = &{c};',
            'typedef struct {a} {a}_t;',
            'static inline int {a}(void) {',
            'return {a} ? {b} : {c};',
            '#ifndef {A}_H',
            'while (*{a}++) {',
            '{a} = malloc(sizeof({b}));',
            'const auto {a} = {b}.begin();',
            'std::unique_ptr<{A}> {b};',
            'template <typename T>',
            'class {A} : public {B} {',
            'delete[] {a};',
            'pthread_mutex_lock(&{a});',
            'perror("{a}");',
            'namespace {a} {',
            '~{A}() = default;',
            'goto {a};',
            '{a} &= ~{b};',
            'size_t {a} = strlen({b});',
            'int {a} = {n};',
            '#define MAX_{A} {n}',
            '{a} |= {b} << {n};',
            'uint8_t {a}[{n}];',
            'memset({a}, 0, {n});',
            'for (int i = 0; i < {n}; i++) {',
            'if ({a} % {n} == 0) break;'
          ]
        }
      }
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
      glue: 0.2,
      core: split(`
        the be of and a to in he have it that for they with as not on she at by this we you do but from or which one
        would all will there say who make when can more if no out other so what time up go about than into could state
        only new year some take come these know see use get like then first any work now may such give over think most
        even find day also after way many must look before great through long where much should well down own just
        because good each those feel seem how high too place little world very still old life tell write become here
        show both between need mean call develop under last right move thing general never same another begin while
        number part turn real leave might want point form off few small since against ask late interest large end open
        public follow during present without again hold govern around possible consider word program problem however
        lead system set order plan run keep fact group play stand increase early course change help line afternoon
        today tomorrow yesterday week month hour minute second moment result example detail page watch stop start
        finish stay return carry bring send receive package hear read break draw throw catch kick push pull lift drop
        climb jump swim win lose try fail succeed enjoy count measure free ready fast slow easy hard simple strange
        normal special important useful cheap expensive empty full heavy light dark bright clear dirty dry wet soft
        sharp smooth rough round flat straight deep wide narrow short tall thin thick modern safe dangerous above
        below near behind beside beyond almost always often sometimes usually rarely once twice maybe perhaps really
        quite enough already soon later finally suddenly everywhere nothing something else instead yellow green blue
        red purple black white brown grey pink circle square half quarter double single hundred thousand million color
        shape exercise medicine rule law chance risk difference similar level amount piece middle edge top bottom
        front surface center area space signal`),
      genres: {
        home: split(`
          house home family mother father sister brother parent daughter son guest baby door window wall floor ceiling
          roof kitchen bathroom bedroom garden garage lamp table chair desk clock calendar key lock bag wallet purse
          pocket coat jacket shirt sweater dress skirt pants shoe sock hat scarf glove umbrella towel soap brush
          mirror blanket pillow bed oven fridge plate bowl cup glass bottle spoon fork knife napkin eraser box pen
          pencil paper note list wash clean fix build cut paint sleep wake rest dream shower bathtub sink faucet
          toilet toothbrush toothpaste shampoo comb razor laundry detergent washer dryer iron hanger closet wardrobe
          drawer shelf cupboard cabinet sofa couch armchair cushion carpet rug curtain blinds fireplace chimney heater
          radiator candle vase frame picture doorbell doormat hallway staircase stairs attic basement balcony porch
          fence gate mailbox lawn mower hose rake broom mop vacuum bucket sponge trash bin recycling dishes dishwasher
          stove microwave toaster kettle pan pot lid ladle spatula tray jar basket apron tablecloth drill hammer nail
          screw screwdriver wrench ladder toolbox tape glue scissors needle thread button zipper sheet mattress
          nightstand crib stroller toy puzzle doll neighbor chores tidy fold sweep dust decorate repair pajamas
          slippers robe bathrobe armrest bookshelf furniture apartment landlord tenant rent moving upstairs downstairs
          cozy`),
        food: split(`
          coffee tea water milk juice bread butter cheese egg rice pasta soup salad fruit apple orange banana lemon
          tomato potato onion carrot chicken fish meat sugar salt pepper honey cake cookie breakfast lunch dinner
          snack eat drink cook bake sweet bitter sour fresh hungry thirsty healthy restaurant cafe menu recipe chef
          baker waiter pizza burger sandwich fries noodles taco burrito sushi curry stew roast grill steak bacon
          sausage ham turkey beef pork lamb shrimp salmon tuna crab lobster garlic ginger basil parsley oregano thyme
          rosemary mint cinnamon vanilla nutmeg paprika chili mustard ketchup mayonnaise vinegar oil sauce gravy
          dressing lettuce spinach cabbage broccoli cauliflower cucumber zucchini eggplant pumpkin corn peas beans
          lentils mushroom avocado olive radish celery beet asparagus grape strawberry blueberry raspberry cherry
          peach pear plum apricot mango pineapple melon watermelon coconut kiwi lime fig almond walnut peanut cashew
          hazelnut raisin yogurt cream chocolate candy caramel pudding pie muffin donut croissant bagel pancake waffle
          syrup jam jelly toast cereal oatmeal porridge granola flour yeast dough pastry biscuit cracker popcorn
          pretzel soda lemonade smoothie milkshake cocoa espresso cappuccino latte wine beer cider picnic barbecue
          buffet feast dessert appetizer leftovers grocery ingredient spice seasoning flavor taste delicious tasty
          crispy crunchy juicy creamy spicy salty savory tender raw boiled fried baked grilled steamed chop slice peel
          stir mix pour whisk knead simmer boil fry serve`),
        nature: split(`
          animal dog cat bird horse cow sheep rabbit mouse tree flower grass leaf seed stone sand fire air earth sun
          moon star sky sound river lake beach mountain forest field farm rain snow wind sunny cloudy warm cold hot
          cool weather summer winter spring autumn evening morning night ocean sea wave tide shore coast cliff island
          hill valley canyon desert jungle meadow prairie swamp marsh pond stream creek waterfall glacier volcano cave
          rock pebble soil mud clay dust wood branch twig trunk root bark bush hedge vine moss fern mushroom oak maple
          pine birch willow cedar palm cactus rose tulip daisy lily sunflower lavender orchid blossom petal pollen
          nectar bud bloom harvest crop wheat hay barn tractor farmer pasture orchard vineyard cloud storm thunder
          lightning rainbow hail frost ice fog mist breeze drizzle flood drought sunrise sunset dawn dusk shadow
          daylight horizon planet season climate temperature humid freezing puppy kitten goat pig duck goose hen
          rooster donkey pony deer fox wolf bear squirrel hedgehog badger beaver otter raccoon moose elk lion tiger
          elephant giraffe zebra monkey gorilla kangaroo koala panda camel leopard cheetah hippo rhino crocodile
          lizard snake turtle frog toad dolphin whale shark seal penguin octopus jellyfish starfish seahorse eagle
          hawk owl crow robin sparrow pigeon swan parrot flamingo peacock woodpecker hummingbird butterfly bee ant
          spider beetle ladybug dragonfly grasshopper cricket mosquito worm snail feather wing paw tail fur nest hive
          burrow wild wildlife habitat noise smell touch`),
        travel: split(`
          car bus train bicycle plane boat ticket trip travel visit walk drive ride fly arrive wait street road corner
          bridge city town village country park shop store market bank library museum hospital station airport hotel
          north south east west left inside outside far across along foreign local map passport visa luggage suitcase
          backpack baggage customs border departure arrival terminal gate runway flight pilot layover boarding window
          aisle seat belt cabin crew captain passenger platform subway tram metro taxi ferry cruise ship sail harbor
          port dock anchor yacht canoe kayak truck van motorcycle scooter helmet highway traffic junction crosswalk
          sidewalk pavement roundabout tunnel detour shortcut distance mile kilometer compass direction guide tour
          tourist sightseeing landmark monument castle palace cathedral temple statue fountain square plaza downtown
          suburb district neighborhood skyline skyscraper tower elevator escalator lobby reception reservation booking
          hostel resort motel campsite tent sleeping campfire hike trail summit adventure explore wander journey
          voyage expedition roadtrip vacation holiday weekend getaway souvenir postcard photograph camera sunscreen
          sunglasses swimsuit towel currency exchange coin cash budget itinerary schedule delay cancel connection
          timetable destination abroad overseas continent capital nation culture language translate phrase dictionary
          gallery theater stadium zoo aquarium carnival festival pharmacy bakery bookstore supermarket mall boutique
          kiosk parking fuel rental insurance license jetlag timezone embassy pier boardwalk lighthouse lagoon safari
          caravan`),
        people: split(`
          friend teacher student doctor nurse driver worker manager office meeting letter message answer question idea
          reason choice decision story news book movie music song game job business company team project report party
          birthday gift dance sing laugh smile cry talk speak listen learn teach study practice remember forget
          understand believe hope wish love hate miss worry relax share join meet greet thank welcome invite offer
          accept refuse agree argue explain describe suggest promise decide choose compare happy sad angry tired busy
          careful quiet loud polite kind honest funny serious clever lucky famous rich poor strong weak young together
          alone everyone anybody sick person people child man hand school buy sell pay cost price money card bill
          uncle aunt cousin nephew niece grandmother grandfather grandparent husband wife partner couple wedding
          marriage twin toddler teenager adult stranger colleague boss employee coworker customer client lawyer judge
          engineer scientist artist musician singer actor dancer writer painter photographer carpenter plumber
          electrician mechanic farmer soldier firefighter police officer dentist barber tailor cashier librarian
          journalist coach athlete player volunteer citizen president mayor leader crowd community culture tradition
          friendship conversation gossip joke secret advice opinion argument apology compliment gesture handshake hug
          kiss wave wink nod whisper shout face head eye ear nose mouth lip tooth tongue hair beard cheek chin neck
          shoulder arm elbow wrist finger thumb chest back stomach leg knee ankle foot toe skin bone heart brain
          muscle feeling mood emotion joy anger fear surprise pride shame guilt jealous nervous excited proud shy
          brave calm patient gentle generous selfish stubborn curious cheerful grumpy confident lonely grateful
          friendly rude lazy ambitious creative talented wise foolish voice size age name address goal skill effort
          success mistake habit duty body mind blood health history science art sport`),
        tech: split(`
          phone computer keyboard screen camera radio email processor chip chipset silicon wafer transistor resistor
          capacitor diode inductor circuit board motherboard socket slot memory module register cache core thread
          clock frequency overclock underclock voltage current wattage amperage power supply battery charger charging
          adapter cable connector plug port hub dock splitter converter inverter transformer fuse relay switch sensor
          actuator motor servo stepper gyroscope accelerometer barometer thermometer microphone speaker lens display
          monitor panel pixel resolution refresh backlight brightness contrast touchscreen stylus trackpad keycap
          keyswitch mouse headset joystick controller webcam printer scanner cartridge toner projector television
          remote antenna receiver transmitter modem router storage drive disk platter spindle flash floppy cassette
          tape cooler cooling fan heatsink radiator thermal paste liquid airflow dust filter case chassis tower rack
          server mainframe workstation laptop notebook netbook handheld smartphone smartwatch wearable earbuds console
          graphics card bus lane bandwidth buffer firmware bootloader driver kernel embedded microcontroller
          breadboard jumper wire solder soldering iron flux multimeter oscilloscope probe pinout header datasheet
          schematic diagram prototype enclosure bracket screw screwdriver standoff hinge bezel magnet copper gold
          plastic aluminum glass ceramic lithium benchmark stress stability upgrade replace repair diagnose assemble
          disassemble tinker gadget appliance thermostat drone robot arm gripper wheel led laser barcode bluetooth
          infrared satellite tracker turbine quantum cryogenic analog digital binary logic gate oscillator crystal
          amplifier rectifier rotary knob dial button lever toggle bit byte nibble hexadecimal octal decimal checksum
          overheating throttling vibration density segment machine virtual tablet software app download upload
          internet website browser wireless password username account update install charge headphones earphones
          selfie emoji podcast streaming technology online offline message notification alarm calculator photocopier
          fax graphic raster poster episode livestream streamer playback player playlist subtitle caption transcript
          timeline footage clip montage storyboard screenplay voiceover narration headphone recording recorder studio
          mixer equalizer reverb waveform bitrate transcoding buffering lossless lossy stereo surround mute soundtrack
          tween motion greenscreen watermark aperture zoom retouch blending export share post repost feed follower
          influencer creator audience engagement hashtag mention comment reaction channel moderator trending viral
          meme article editor journalist newsroom magazine advertising campaign sponsor copyright trademark plagiarism
          citation screencast webinar messenger rendering lighting framerate tripod gimbal shutter lightbox backdrop
          reflector portrait landscape panorama timelapse closeup angle framing composition director cinematographer
          actor audition rehearsal premiere trailer teaser credits documentary interview press station rating rerun
          season cartoon comic drawing painting mascot slide brush pencil eraser effect fade blur sharpen remix beat
          tempo melody harmony bass treble synthesizer sampler sequencer turntable vinyl concert album single lyrics
          vocals chorus`)
      }
    },
    cars: {
      label: 'cars',
      glue: 0.2,
      core: split(`
        car cars automobile vehicle engine motor wheel steering door window seat driver passenger road street speed
        mile fuel gasoline petrol diesel hybrid electric battery automatic manual gear pedal brake mirror horn key
        trunk boot hood roof tire garage traffic parking license plate owner buyer seller color paint badge sporty
        agile nimble responsive powerful efficient economical reliable durable luxurious comfortable spacious compact
        aggressive sleek curvy boxy iconic legendary rare exotic affordable expensive quick rapid roaring rumbling
        purring screeching revving quiet loud shiny dirty clean modern
        drive ride travel journey vehicles machine metal steel design style trip wheels headlights bumper windshield
        dashboard seatbelt license model brand value`),
      genres: {
        parts: split(`
          cylinder piston crankshaft camshaft valve lifter pushrod rocker rod bearing block manifold intake exhaust
          header catalytic converter muffler tailpipe resonator turbocharger supercharger intercooler wastegate
          blowoff boost compressor carburetor injector injection throttle pedal ignition spark plug coil distributor
          alternator starter battery fuse relay wiring harness sensor radiator coolant thermostat hose clamp fan belt
          pulley tensioner gasket seal oil dipstick filter sump pump tank charger socket displacement compression
          inline rotary boxer transmission gearbox gear clutch flywheel driveshaft differential axle halfshaft joint
          synchro shifter paddle neutral reverse overdrive ratio drivetrain powertrain chassis frame unibody subframe
          suspension damper shock absorber spring coilover strut wishbone control arm bushing stabilizer swaybar
          airbag seatbelt pretensioner crumple bumper grille bonnet fender quarter panel handle hinge windshield
          windscreen wiper washer sunroof pillar tailgate hatch spoiler wing splitter diffuser skirt vent scoop louver
          antenna headlight taillight foglight indicator blinker halogen xenon laser beam caliper rotor disc drum pad
          fluid booster handbrake dashboard cluster speedometer tachometer odometer gauge column rack pinion airflow
          heater defroster climate leather alcantara suede fabric upholstery headrest armrest console cupholder
          glovebox carpet mat stereo speaker subwoofer bluetooth keyfob immobilizer alarm tread sidewall rim alloy
          forged spoke hubcap lug nut bolt bracket`),
        driving: split(`
          gasoline range regenerative consumption emissions mileage hydrogen charging traction stability cruise lane
          assist camera radar lidar autopilot navigation warning light winter studded meet convoy roadtrip journey
          commute jam congestion rush hour highway motorway freeway autobahn expressway toll tunnel bridge roundabout
          intersection junction crossing crosswalk shoulder median ramp exit merge overtake yield stop signal limit
          ticket police chauffeur learner instructor pedestrian cyclist carpark meter driveway valet tow towing hitch
          trailer roadside breakdown emergency hazard triangle asphalt gravel cobblestone pothole curve corner hairpin
          mountain serpentine coast desert countryside scenic sunset nighttime drizzle fog snow ice aquaplaning
          puncture spare detour shortcut bypass bottleneck gridlock tailgating honking braking steering accelerate
          decelerate reverse parallel park reservation checkpoint border bend slope incline downhill uphill gradient
          visibility glare reflector signpost billboard milestone kilometer distance destination route map satellite
          compass directions arrival departure delay carpool rideshare taxi bus lorry truck motorcycle scooter bicycle
          ambulance seatbelt distraction reaction attention patience courtesy rule regulation fine speeding permit
          exam lesson theory insurance claim collision accident witness jumpstart headlights highbeam dimmed blindspot
          pullover rest area refuel station snack coffee playlist backseat suitcase luggage roofrack village valley
          forest seaside ferry cruising accelerating dirt rain alley offroad navigator getaway roadblock siren wreck`),
        racing: split(`
          redline rpm torque horsepower downforce slick compound airflow lowered drift burnout donut launch
          acceleration dragstrip dyno sprint lap circuit hillclimb rallycross endurance touring stock karting
          autocross gymkhana trackday paddock marshal steward telemetry strategy undercut qualifying grid podium
          champagne trophy champion team factory privateer homologation stopwatch racer prototype race racetrack
          racecar raceway speedway oval chicane apex curb straight hairpin kerb runoff barrier catchfence grandstand
          spectator fan commentator broadcast pole position fastest sector split gap interval leader backmarker
          overtaking slipstream drafting dirty air blocking defending divebomb lockup spin crash wreckage retirement
          safety restart formation start finish chequered checkered flag yellow blue black red penalty disqualified
          protest pitstop pitlane pitwall crew engineer strategist jack wheelgun refueling tires soft medium hard
          intermediate wets degradation graining blistering grip understeer oversteer balance setup camber toe ride
          height wing aerodynamics drag slip diff limiter shiftlight harness helmet visor gloves suit balaclava
          fireproof rollcage bucket extinguisher rally codriver pacenotes stage gravel tarmac snowbank jump handbrake
          countersteer rookie veteran legend rival contract sponsor livery constructor championship season points
          victory defeat comeback qualifier heat final knockout simulator ghost record hotlap outlap inlap stint
          tactics adrenaline reflexes precision focus nitrous quartermile staging christmas tree racing drifting turbo
          nitro upshift downshift spinout velocity momentum aerodynamic motocross kart formula practice standings
          timer countdown chase pursuit reflex flawless reckless daredevil stunt stadium referee cockpit rollover
          guardrail`),
        garage: split(`
          wrench jack inflate pressure rubber alignment camber caster toe ride height clearance curb weight wheelbase
          track width primer lacquer metallic pearl matte gloss chrome wrap vinyl polish wax detailing ceramic coating
          rust dent scratch weld beater workshop mechanic technician toolbox ratchet screwdriver torx lift hoist
          creeper diagnostic scanner repair service maintenance inspection overhaul rebuild swap tuning tuner mod
          modified aftermarket bodykit widebody stance fitment bolt bracket restoration octane ethanol idle socket
          spanner pliers hammer mallet crowbar vise clamp drill grinder sander welder torch solder multimeter tester
          gauge compressor airgun impact extension breaker bar hex allen key screw washer thread locker sealant grease
          lubricant degreaser solvent rag glove overalls apron workbench shelf drawer lamp flashlight funnel drain pan
          jackstand ramp chock pit floor concrete puddle leak drip squeak rattle clunk misfire stall smoke steam
          overheating corrosion wear tear crack worn broken seized stuck stripped bent replace remove install tighten
          loosen torque adjust calibrate bleed flush refill top patch balance rotate mount align sandblast sandpaper
          filler putty masking tape spray gun booth clearcoat undercoat buffer clay foam sponge bucket shampoo
          microfiber chamois vacuum interior exterior invoice estimate appointment warranty recall part catalog
          scrapyard salvage junkyard donor project weekend hobby knuckle elbow patience manual diagram polishing
          restoring calibration decal tyre`),
        models: split(`
          flat sedan saloon coupe hatchback estate wagon minivan van pickup truck lorry crossover roadster spyder
          targa cabriolet convertible limousine supercar hypercar hotrod muscle classic vintage oldtimer youngtimer
          lowrider restomod sleeper kei buggy offroader jeep camper motorhome taxi ambulance concept facelift edition
          trim emblem naturally aspirated sequential lifted dealer dealership showroom salesman lease finance
          insurance warranty registration auction collector barn concours porsche ferrari lamborghini maserati bugatti
          mclaren bentley jaguar mercedes audi volkswagen opel volvo saab renault peugeot citroen fiat lancia skoda
          toyota honda nissan mazda subaru mitsubishi suzuki lexus hyundai kia ford chevrolet dodge cadillac pontiac
          buick chrysler tesla rivian lotus morgan mini smart koenigsegg pagani seat dacia alpine cupra genesis
          infiniti acura lincoln hummer ram byd polestar lucid rover triumph trabant lada tatra daihatsu isuzu beetle
          mustang corvette camaro charger challenger viper countach diablo aventador huracan miura testarossa enzo
          carrera cayenne cayman boxster panamera taycan golf polo passat scirocco corrado civic accord supra celica
          corolla skyline silvia fairlady miata impreza evo lancer quattro defender wrangler bronco panda delta
          stratos integrale fulvia elise esprit phantom ghost continental firebird thunderbird impala eldorado grand
          tourer fastback notchback shooting brake microcar bubble kitcar replica limited special anniversary flagship
          heritage lineage designer studio sketch unveiling launch debut production assembly brand marque logo
          brochure`)
      }
    }
  };

  /* Words are dealt like cards: a list is shuffled and used up before any of it comes back, and no
   * word returns within the next GAP words. Decks outlive a test, so a restart brings new words too. */
  const GAP = 60;
  const CORE = 0.12;   // share of core words when only some genres are picked
  const decks = {};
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

  // Code repeats itself anyway, so its names come from plain shuffled decks.
  function draw(name, list, rng) {
    const deck = decks[name] || (decks[name] = []);
    if (!deck.length) deck.push(...shuffle(list, rng));
    return deck.pop();
  }

  /* One line of made-up code in the style of a picked genre, each getting an equal share. */
  function codeLine(category, genres, numbers, rng) {
    const cat = CATEGORIES[category], genre = draw(category + ':jobs:' + genres.join('+'), genres, rng);
    const { names, tables, amounts, dates, lines } = cat.code[genre], id = genre + ':code' + (numbers ? ':numbers' : '');
    const usable = numbers ? lines : lines.filter(l => !/\d|\{n\}/.test(l));
    const cap = w => w[0].toUpperCase() + w.slice(1), made = {};
    const word = k => {
      while (!made[k]) {
        const w = k === 'v' ? draw(category + ':verbs', cat.verbs, rng) : draw(genre + ':names', names, rng);
        if (!Object.values(made).includes(w)) made[k] = w;
      }
      return made[k];
    };
    const number = () => [1, 2, 4, 8, 10, 16, 24, 32, 64, 100, 200, 256, 404, 443, 500, 512, 1024, 3000, 8080][Math.floor(rng() * 19)];
    return draw(id, usable, rng).replace(/\{(vb|ab|AB|[abctmdvnABC])\}/g, (_, k) =>
      k === 'n' ? number() :
      k === 't' ? draw(genre + ':tables', tables, rng) :
      k === 'm' ? draw(genre + ':amounts', amounts, rng) :
      k === 'd' ? draw(genre + ':dates', dates, rng) :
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
    const { name, words, core, picked } = pool(category, opts.genres);
    let sentence = true, line = [];

    return function next() {
      if (opts.punctuation && cat.code) {
        while (!line.length) line = codeLine(category, picked, opts.numbers, rng).split(' ');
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
    if (!picked.length || picked.length === Object.keys(cat.genres).length) return { name: category, words: cat.words, core: null, picked: Object.keys(cat.genres || {}) };
    return { name: category + ':' + picked.join('+'), words: [...new Set(picked.flatMap(g => cat.genres[g]))], core: cat.core, picked };
  }

  const api = { CATEGORIES, GLUE, GAP, pool, generator };
  if (typeof module !== 'undefined') module.exports = api; else root.Words = api;
})(this);
