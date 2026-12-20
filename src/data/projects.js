// Public-facing project content. Keep private review appendices out of this file.
import museumTraining from '../assets/img/portfolio/immigration-museum/training.webp';
import museumExhibit from '../assets/img/portfolio/immigration-museum/exhibit.webp';
import rpgBattle from '../assets/img/portfolio/rpglite/battle.webp';
import rpgLoot from '../assets/img/portfolio/rpglite/loot.webp';
import milkImage from '../assets/img/portfolio/milksong/gameplay.webp';
import milkGif from '../assets/img/portfolio/milksong/features.gif';
import milkVideo from '../assets/img/portfolio/Videos/milksong_trailer.mp4';
import sortImage from '../assets/img/portfolio/AlgorithmDemo.png';
import sortGif from '../assets/img/portfolio/AlgorithmDemo.gif';
import cafeImage from '../assets/img/portfolio/day-night-cafe/customer.webp';
import cafeDrink from '../assets/img/portfolio/day-night-cafe/drink.webp';
import cafeVideo from '../assets/img/portfolio/Videos/finalvideo.mp4';
import engineeringImage from '../assets/img/portfolio/VRimg1.png';
import engineeringImage2 from '../assets/img/portfolio/VRimg2.png';
import escapeImage from '../assets/img/portfolio/Escape5.png';
import escapeGenerator from '../assets/img/portfolio/escape5/generator.webp';
import escapeInventory from '../assets/img/portfolio/escape5/inventory-implementation.webp';
import generatorVideo from '../assets/img/portfolio/Videos/Dungen.mp4';
import escapeVideo from '../assets/img/portfolio/Videos/Trailer.mp4';

export const projects = [
  {
    id: 'milksong',
    name: 'MilkSong',
    title: 'Building a 2D platformer without a game engine',
    type: 'Gameplay systems',
    date: 'Fall 2025',
    role: 'Backend lead · Core gameplay systems',
    team: '4 developers',
    tags: ['C++', 'Raylib', 'EnTT', 'CMake', 'Tiled'],
    image: milkImage,
    color: 'amber',
    intro: 'A 2D platformer made in C++ without a game engine. I built most of the player mechanics, including movement, collisions and combat.',
    context: 'For this class, we had to make a game without using a traditional engine. I was the only person on our four-person team with previous game development experience, so I took the lead on gameplay programming. We used C++, Raylib and EnTT.',
    ownership: ['Player movement, physics and tile collisions', 'Melee attacks, damage, knockback and invulnerability', 'Player ranged projectiles and unlockable upgrades', 'Pickup and map-transition integration'],
    highlights: [{value:'C++', label:'Native gameplay systems'}, {value:'4',label:'Team members'}, {value:'Melee + ranged',label:'Player combat'}],
    links: [{label:'View repository', url:'https://github.com/DYankee/CS370'}],
    sections: [
      { title:'Getting the player moving', paragraphs:[
        'I started with player movement. I wanted the rest of the team to have something playable as early as possible so they could work on levels, enemies and animations. Without an engine handling physics for us, I had to work directly with velocity, gravity, frame time and tile collisions.',
        'I had never used EnTT before this project. My experience with Unity components helped me understand the ECS approach, and I used registry queries and separate gameplay systems to integrate my code with the rest of the game.'
      ], evidence:[{label:'Movement prototype',url:'https://github.com/DYankee/CS370/commit/eabf36f1'},{label:'Tile collision implementation',url:'https://github.com/DYankee/CS370/commit/aacd5be8'}]},
      { title:'Why the player fell through the floor', paragraphs:[
        'One of our more frustrating bugs was that the player would fall through the floor on a teammate’s computer, even though everything seemed fine on mine. At lower frame rates, the player could travel far enough in one update to pass through a tile before the collision check caught it.',
        'I looked into how game loops handle time and tried a 60 Hz fixed-timestep accumulator. We moved away from that implementation as the shared ECS loop changed. My later fix capped delta time to limit how far the player could move per update. It helped with the collision problem, but could also slow the simulation at low frame rates.'
      ], code:{language:'C++',caption:'Early fixed-step prototype (excerpt)',text:'const float dt = 1.0f / 60.0f;\naccumulator += GetFrameTime();\nwhile (accumulator >= dt) {\n    // Physics and collision updates\n    accumulator -= dt;\n}'}, evidence:[{label:'Fixed-step implementation',url:'https://github.com/DYankee/CS370/commit/179e6b42'},{label:'Later delta-time mitigation',url:'https://github.com/DYankee/CS370/commit/046b3367'}]},
      { title:'Combat and aiming with a moving camera', paragraphs:[
        'I implemented player-enemy collision, contact damage and knockback, then extended the headbutt attack with a directional lunge in response to playtesting feedback.',
        'I built player ranged attacks on top of a teammate’s projectile code. At first, aiming broke when the camera moved because the cursor was in screen space while the player was in world space. Converting the cursor to world coordinates let me calculate the direction of the shot, normalize it and apply projectile speed.'
      ], code:{language:'C++',caption:'Screen-to-world conversion (excerpt)',text:'Vector2 mouseWorld =\n    GetScreenToWorld2D(GetMousePosition(), camera);'}, evidence:[{label:'Attack system',url:'https://github.com/DYankee/CS370/commit/6a63df7e'},{label:'World-space aiming',url:'https://github.com/DYankee/CS370/commit/f2d4ce04'}], media:[{type:'image',src:milkGif,caption:'Gameplay mechanics showcase'}]},
      { title:'Making gameplay work with Tiled maps', paragraphs:[
        'Pickups, hazards and map transitions depended on how our art lead set up the maps in Tiled. Sometimes the names of map layers or objects didn’t match what the code expected, so we worked together to get those systems talking to each other.',
        'I also added health and ranged upgrades to the map-change routines. If I did it again, I’d check those layer and object names when the map loads instead of waiting for a problem during gameplay.'
      ], evidence:[{label:'Health pickup implementation',url:'https://github.com/DYankee/CS370/commit/d7fdd238'},{label:'Map-change and upgrade integration',url:'https://github.com/DYankee/CS370/commit/8dc35b32'}]},
    ],
    media:[{type:'video',src:milkVideo,caption:'Final team gameplay trailer'}],
    outcome:'We finished a playable game with multiple levels, enemies, pickups and combat. Most of my testing involved repeatedly playing through the levels and checking how those systems interacted. We had to cut a planned boss to finish within the semester.',
    reflection:'I’d go back and make the fixed timestep part of the shared ECS loop. I’d also add map validation and automated tests around pickups and level transitions instead of relying so heavily on manual testing.',
  },
  {
    id:'rpg-lite', name:'RPGLite', title:'Building a turn-based combat system', type:'Gameplay systems', date:'Fall 2025',
    role:'Gameplay systems programmer · Primary combat system owner', team:'28 credited contributors',
    tags:['Godot','GDScript','Git','Combat state'], color:'violet', image:rpgBattle,
    intro:'I took over the turn-based combat system for a class-wide RPG, from basic dice rolls to spell selection, equipment and multiple attack phases.',
    context:'This was a much larger team project than my earlier games. Two professors supplied the game’s requirements, and the final credits list 28 contributors across the project. Combat was behind schedule shortly before the MVP deadline, so I took over that system.',
    ownership:['Prototype battle UI, turn order and end conditions','Individual fight-or-flight decisions and combatant data','Magic, ranged, special and melee execution','Equipment integration, targeting and phase-state debugging'],
    highlights:[{value:'28',label:'Credited contributors'},{value:'5',label:'Playable classes'}],
    sections:[
      {title:'Getting combat ready for the MVP',paragraphs:['I implemented dice rolls, turn-order and battle-end checks, individual health, and WEGO fight-or-flight selection. Each character could independently choose whether to participate; fleeing characters were removed from active combat and its UI.','The prototype gave us the basic fight-or-flight and dice-based mechanics needed to build on for the later milestones.']},
      {title:'Replacing parallel arrays',paragraphs:['In the first prototype I kept health bars, characters and UI references in separate arrays. Once I needed to track spells for each character, that approach started to get messy. I replaced it with an array of dictionaries that kept a character’s data together.','This made it easier to add equipment, effects and cooldowns without keeping several arrays in sync. Looking back, I’d use a typed combatant class or resource rather than storing gameplay and UI data in the same dictionary.'],code:{language:'GDScript',caption:'Combatant record (simplified excerpt)',text:'player_data.append({\n    "stats": PartyGlobal.player1char1,\n    "hp_bar": player1character1HPBar,\n    "roll_label": playerRollNum1,\n    "spells": PartyGlobal.getPlayerSpells(1, 1),\n    "used_magic": false\n})'}},
      {title:'Keeping track of turns and combat phases',paragraphs:['The battle goes through magic, ranged, special and melee actions before the enemy turn. That sounds simple, but a player might not have a spell, might skip an action, might have fled, or might be dead. I had to make sure none of those cases stopped the rest of the party from taking their turns.','Phase flags and cooldown reset timing were challenging to debug. I inspected selection, roll and phase state through development logs and manual combat scenarios.'],diagram:{label:'Combat progression',steps:['Fight / flee','Magic','Ranged','Special','Melee','Enemy turn']}},
      {title:'Equipment-driven abilities',paragraphs:['I used the inventory data written by another team member to find each player’s available spells and special attacks. Their properties came from shared catalogs, while some individual effects still needed specific logic in the combat controller.','Equipment could now change which abilities a character could use, rather than having those choices hard-coded for each character.'] ,code:{language:'GDScript',caption:'Resolving spells from equipped items (excerpt)',text:'if item.has("spells"):\n    for spell_name in item["spells"]:\n        if Spells.SPELLS.has(spell_name):\n            spell_list.append(Spells.SPELLS[spell_name])'},media:[{type:'image',src:rpgLoot,caption:'Post-battle loot screen for assigning equipment to a character.'}]},
    ],
    outcome:'We presented the final game to our professors. The combat system was much more complete than at MVP, though we didn’t finish every design requirement. I mainly tested it by running battles and checking the results in the game and debug logs.',
    reflection:'My biggest issue with the final code is how much the combat controller does. It handles rules, UI, animations, equipment and transitions. I would split those responsibilities, use a proper state machine for phases and build a separate test scene where I could reproduce specific battles.',
    note:'The course repository is private, so I’ve included a few examples of my code below.',
  },
  {
    id:'sorting-visualizer',name:'Sorting Algorithm Visualizer',title:'Seeing and hearing how sorting algorithms work',type:'Software application',date:'Dec 2025 – Jan 2026',role:'Independent developer',team:'Solo project',
    tags:['JavaScript','HTML / CSS','Web Audio API','FileReader','SheetJS'],image:sortImage,color:'cyan',
    intro:'A browser-based visualizer for six sorting algorithms. You can hear the comparisons, change the speed and load your own CSV or Excel data.',
    context:'I wanted to try building something that wasn’t a game. I’d always found sorting algorithm videos interesting, so I decided to make my own version where users could watch the sort, hear it and try it with their own data.',
    ownership:['Application state and interactive controls','Six asynchronous sorting implementations','Procedural audio feedback and bar visualization','CSV/Excel input and CSV export'],
    highlights:[{value:'6',label:'Sorting algorithms'}],
    links:[{label:'Launch live demo',url:'https://nickd456.github.io/Sorting-Algorithm-Visualizer/'},{label:'View repository',url:'https://github.com/NickD456/Sorting-Algorithm-Visualizer'}],
    sections:[
      {title:'Organizing the JavaScript',paragraphs:['I separated the application into five ES modules from its first commit: main.js coordinates controls and state, sorting.js implements the algorithms, ui.js updates DOM bars, audio.js generates tones, and data.js handles imports.','Each file has its own job, although the actual sorting functions still interact directly with the UI and sound code.'],list:['main.js — state, control and timing','sorting.js — algorithm implementations','ui.js — rendering and highlighting','audio.js — oscillator, pitch and gain','data.js — file parsing']},
      {title:'Slowing down the algorithms so I could see them',paragraphs:['The first problem was that sorting could happen so fast that nothing useful appeared on screen. I made the functions asynchronous and added a delay after comparisons or swaps so the browser had time to draw them. For recursive sorts, I also needed to wait for the recursive calls to finish.','The timer records animated duration, not an isolated performance benchmark. Speed remains adjustable during execution.'],code:{language:'JavaScript',caption:'Comparison and animation delay (excerpt)',text:'setBarColor(bars, [j, j + 1], "red");\nplayTone(array[j]);\nawait sleep(getStepDelay());\n\nif (array[j] > array[j + 1]) {\n    // Swap values and update the bars\n}'},media:[{type:'image',src:sortGif,caption:'Recorded sorting animation'}]},
      {title:'Generating sound directly from data',paragraphs:['Rather than using sound clips, I mapped values to oscillator frequencies with a square-root curve and used a triangle waveform with a short gain envelope. The volume control changes subsequent tone gain.','The normal generated data range maps to roughly 120–500 Hz; arbitrary negative or very large imported values would need more robust normalization.']},
      {title:'Loading your own data and keeping the controls in sync',paragraphs:['I implemented asynchronous CSV import using FileReader and Excel parsing through SheetJS, plus CSV export with a Blob and temporary object URL. Simple numerical datasets are processed locally; there is no backend upload.','During a sort, controls that could replace or reset the dataset are disabled while volume and speed remain adjustable. I retained an original copy of the array so different algorithms can be visualized on identical starting data.']},
    ],
    outcome:'I published the source on GitHub and made the visualizer available through GitHub Pages. You can try it using the live demo link.',
    reflection:'If I revisited this project, I’d separate the actual algorithms from the animation and sound code. I’d also improve the file parsing, let users cancel a sort and add a side-by-side comparison that makes it clear what is being timed.',
  },
  {
    id:'engineering-vr',name:'Engineering VR Museum',title:'Turning engineering CAD models into VR',type:'Research experience',date:'Feb 2024 – May 2025',role:'Research assistant · Software / VR development',team:'SUNY Polytechnic Institute',
    tags:['Unity','C#','Unity XR','Blender','Revit','SolidWorks'],image:engineeringImage,color:'teal',
    intro:'I worked with engineering faculty to turn CAD models into interactive VR environments where students could inspect and take machinery apart.',
    context:'As a research assistant at SUNY Poly, I worked with faculty who provided CAD models, specifications and instructions for how the components should behave. My job was to make those models work in Unity so students could interact with them in VR.',
    ownership:['CAD-to-Unity asset preparation','Collision configuration and geometry simplification','XR interactions and educational presentation','Headset testing and faculty collaboration'],
    highlights:[{value:'Quest',label:'Headset validation'}],
    sections:[
      {title:'From CAD software to Unity',paragraphs:['I converted Revit and SolidWorks models into Blender-compatible assets, corrected conversion issues, simplified geometry where needed, then configured transforms, collision and interactions in Unity.','The goal was to keep the parts recognizable and useful for the lesson without making the headset render more geometry than necessary.'],diagram:{label:'Asset pipeline',steps:['Revit / SolidWorks','Blender cleanup','Unity configuration','Headset testing']}},
      {title:'Getting collision to run on a headset',paragraphs:['The imported engineering models had complicated shapes. Giving every part a detailed mesh collider was too expensive, so I used combinations of simple colliders where I could and reserved mesh colliders for parts that needed them.','I noticed significant slowdown in the headset when I used too many mesh colliders. I also simplified some dense models. I tested this manually and didn’t record profiler or frame-time measurements.']},
      {title:'Interacting with the machinery',paragraphs:['Students could inspect mechanical components from different viewpoints, manipulate parts and take assemblies apart. I also built interactive environment presentation for a completed structural walkthrough, including engineering specifications.','Faculty supplied the stress data and beam specifications. I was responsible for displaying that information in the simulation, not calculating the stresses myself.'],media:[{type:'image',src:engineeringImage2,caption:'Engineering model interaction in the virtual environment'}]},
    ],
    outcome:'I built interactive research prototypes and tested them on the Oculus Quest and Quest 2. I was responsible for the Unity implementation, working from faculty requirements. I don’t have classroom usage or learning outcome data.',
    reflection:'I’d make the inspection and disassembly interactions reusable across more models. I would also start collecting performance data early so I could make better decisions about collision shapes and geometry.',
  },
  {
    id:'vr-museum-contract',name:'Korean Immigration VR Museum',title:'Adapting a VR museum for a research study',type:'Contract experience',date:'Oct – Dec 2026',role:'Unity / VR developer (contract)',team:'Research client',
    tags:['Unity','C#','Meta XR SDK','Quest 3','Windows'],color:'teal',image:museumExhibit,
    intro:'A contract project adapting an existing museum for two research conditions, with both Quest 3 and keyboard-and-mouse versions.',
    context:'My former research supervisor hired me to modify an existing Unity museum about Korean immigration to Hawaii. I needed to add participant training, change the flow between scenes and deliver both VR and desktop versions of the two exhibit presentations.',
    ownership:['New action-based participant training scene','Shared VR training flow across two exhibit conditions','Separate keyboard/mouse desktop adaptation','XR deployment, troubleshooting and manual testing'],
    highlights:[{value:'4',label:'Delivered builds'},{value:'2',label:'Exhibit conditions'},{value:'2',label:'Interaction platforms'}],
    sections:[
      {title:'Teaching participants how to use VR',paragraphs:['I created a training scene for gaze, movement, and point-and-select tasks. The experience advanced after participants successfully completed the current action, rather than relying only on textual instructions. Raycasts detected gaze toward specified targets.','The new training sequence led into the museum directly, replacing the original introductory environment along the experimental flow.'],media:[{type:'image',src:museumTraining,caption:'Cube-selection training task, captured from the desktop build. The displayed prompt refers to a VR controller.'}]},
      {title:'Sharing the tutorial between versions',paragraphs:['The VR variants used one shared training scene with separate museum scenes for the narrative and informative conditions. The experiment distinguished the presentation of artifact information, not silent versus narrated exhibits: both were intended to contain audio and subtitles.','Both VR versions could use the same tutorial instead of maintaining two copies. The museum itself and its historical content were provided by the client.'],diagram:{label:'Shared VR scene flow',steps:['Shared training','Narrative or informative museum','Participant experience']}},
      {title:'Making a keyboard-and-mouse version',paragraphs:['For desktop participants I adapted the application into a separate Unity project with a conventional first-person keyboard/mouse controller. It was non-VR, not a wired PCVR application.','I produced four builds across the two content conditions and two interaction platforms.'],diagram:{label:'Delivery matrix',matrix:true}},
      {title:'Getting the builds running on Quest 3',paragraphs:['During development I investigated headset Link testing, OpenXR initialization, Android ADB detection and authorization, and XR interaction configuration. Standalone Android deployment and PC/editor testing required different troubleshooting approaches.','I deployed and manually tested builds on a Quest 3 using Meta Quest Developer Hub.']},
    ],
    outcome:'I delivered four builds: a narrative and an informative version for Quest 3, plus the same two versions for keyboard and mouse. I don’t have results from the research study.',
    reflection:'I’d make a checklist for all four builds so that each version is tested against the same requirements before delivery. I’d also document supported hardware and controls more explicitly and keep versioned builds and project files where client permissions allow.',
    note:'Screenshots are from the keyboard-and-mouse build. The original museum environment and exhibit content were supplied by the research client.',
  },
  {
    id:'zombie-cafe',name:'Day & Night Café',title:'Running a cafe during the day, surviving at night',type:'Gameplay systems',date:'Spring 2025',role:'Primary daytime gameplay systems developer',team:'3 students',
    tags:['Unity','C#','NavMesh','Ink','Harmony Dialogue System'],image:cafeImage,color:'rose',
    intro:'I programmed the daytime side of a bubble tea shop simulator, including customers, making drinks, dialogue and recruiting survivors.',
    context:'Our idea was a cafe simulator during the day and a zombie defense game at night. I worked on the daytime gameplay, while another team member handled most of the nighttime combat. Since we only had a semester, we used randomized visitors to help make each day different.',
    ownership:['Randomized visitor population and navigation lifecycle','Dialogue-to-gameplay integration using Ink and Harmony','Physical drink interactions and four order types','Recruitment roster, cross-scene state and scavenging'],
    highlights:[{value:'4',label:'Drink recipes'},{value:'3',label:'Visitor categories'}],
    links:[{label:'View repository',url:'https://github.com/NickD456/COM-419-Cafe'}],
    sections:[
      {title:'Spawning customers without overcrowding the shop',paragraphs:['A coroutine periodically instantiated customers, infected visitors or potential recruits. Ordinary customers were assigned one of four order types and the encounter quota increased with the day.','When too many NPCs were in the shop at once, they got in each other’s way. I added a cap that pauses spawning until enough NPCs have left. The existing NavMesh logic moves visitors through the entrance, seating and exit points.'],code:{language:'C#',caption:'Active NPC cap (excerpt)',text:'while (activeNPCs.Count >= maxNPCsOnMap)\n{\n    yield return new WaitUntil(\n        () => activeNPCs.Count < resumeSpawnThreshold);\n}' }},
      {title:'Connecting dialogue to gameplay',paragraphs:['I used Harmony Dialogue System and Ink for the conversations. My job was to make dialogue choices actually do something in the game, like letting someone inside, turning them away, recruiting them or starting a scavenging trip.','I listened for dialogue events and used character tags to update the game state and trigger the right interactions.'],code:{language:'C#',caption:'Dialogue event integration (excerpt)',text:'CharacterManager.instance.characterChanged\n    .AddListener(GetCharacterTag);'},evidence:[{label:'NPC dialogue',url:'https://github.com/NickD456/COM-419-Cafe/commit/9e6872a'},{label:'Recruitment integration',url:'https://github.com/NickD456/COM-419-Cafe/commit/e79030e'}]},
      {title:'Making and serving drinks',paragraphs:['The player picks up a cup, uses ingredient stations, adds a lid and serves a customer. I implemented ingredient state, contextual trigger permissions and four recipe variants, with rewards for fulfilled orders and penalties for mistakes.','I corrected bugs that allowed serving drinks from anywhere and replaced unrestricted disposal with a designated trash can.'],media:[{type:'image',src:cafeDrink,caption:'Drink preparation with a held cup and contextual interaction prompt.'}],evidence:[{label:'Final interaction fixes',url:'https://github.com/NickD456/COM-419-Cafe/commit/31bfe75'}]},
      {title:'Carrying survivors and money into the night',paragraphs:['A persistent GameManager retained the day number, money, recruited survivor prefabs and interaction flags between scenes. Recruits could then appear in the nighttime defense mode, whose behavior was primarily developed by a teammate.','I implemented scavenging rewards and potential survivor loss, along with progression through drink revenue and increasing rent. Values were tuned informally rather than through formal balance testing.'],code:{language:'C#',caption:'Persistent in-session manager (excerpt)',text:'if (Instance != null)\n{\n    Destroy(gameObject);\n    return;\n}\nInstance = this;\nDontDestroyOnLoad(gameObject);'}},
    ],
    media:[{type:'video',src:cafeVideo,caption:'Final team gameplay trailer'}],
    outcome:'We finished the daytime loop and connected it to a simpler nighttime mode. I tested customer movement, drink serving, trash disposal and scene changes by playing through them. We ended up cutting back quite a bit from the original idea.',
    reflection:'I’d stop checking each recipe with separate conditions and use recipe data with one validation function instead. I’d also keep ingredient state on each cup and encounter state on each visitor, which would make bugs easier to track down.',
  },
  {
    id:'escape5',name:'Escape5',title:'Generating a horror level in Godot',type:'Tools & gameplay',date:'Fall 2023',role:'Gameplay programmer · Procedural generation tool owner',team:'5 students',
    tags:['Godot 4','GDScript','GridMap','A*','Editor tooling'],image:escapeImage,color:'violet',
    intro:'I built a procedural maze tool in Godot to help create a Backrooms-inspired level, along with inventory and item pickup systems.',
    context:'This was one of my first college game projects. I was responsible for the Backrooms-inspired section of the game. I wasn’t a great 3D modeler, and putting together the whole maze by hand sounded like a nightmare, so I decided to write a tool that could generate it for me.',
    ownership:['Configurable procedural maze layout and 3D cell assembly','Editor-time generation, seed controls and iteration','Building the inventory and item pickup','Backrooms puzzle and atmosphere integration'],
    highlights:[{value:'Editor',label:'Authoring-time tooling'}],
    links:[{label:'View repository',url:'https://github.com/NickD456/Escape5'}],
    sections:[
      {title:'How the maze generator works',paragraphs:['I researched a Unity dungeon-generation tutorial and adapted its approach to Godot. The generator places randomized non-overlapping rooms, triangulates room centers, constructively connects rooms using a minimum spanning tree with optional additional links, and routes corridors through A*.','I used a Godot GridMap to track different types of cells and separate scripts to build the 3D geometry from those cells. The generation approach builds on existing algorithms and a tutorial I adapted to Godot.'],diagram:{label:'Generation pipeline',steps:['Place rooms','Build graph','Route corridors','Assemble 3D cells']},media:[{type:'video',src:generatorVideo,caption:'Procedural generation tool demonstration'}]},
      {title:'Generating levels directly in the editor',paragraphs:['Using Godot’s @tool annotation and exported parameters, the generator operated directly in the editor. Parameters included room counts and dimensions, borders, separation, retry limits, graph connection probability and a seed.','I remember generating around 30 layouts before finding one I liked. Then I placed the puzzles and exit by hand. The generator was a development tool, not something running each time a player started the game.'],code:{language:'GDScript',caption:'Editor-time generation trigger (excerpt)',text:'@tool\nextends Node3D\n\n@export var start: bool = false : set = set_start\n\nfunc set_start(val: bool) -> void:\n    if Engine.is_editor_hint():\n        generate()'},media:[{type:'image',src:escapeGenerator,caption:'Procedural layout in Godot, with generation parameters exposed in the Inspector.'}]},
      {title:'Building the inventory',paragraphs:['I created ItemData and SlotData resources so the common inventory could store new puzzle objects without a separate layout for each item. Pickups found empty slots and emitted an inventory-update signal after insertion.','Ray-based object interaction dispatched pickup signals; equipped item models could be attached to the player camera. Item storage was resource-based, although specific object and equip actions still relied on item names and group checks.'],code:{language:'GDScript',caption:'Slot insertion (excerpt)',text:'func pick_up_slot_data(slot_data: SlotData) -> bool:\n    for index in slot_datas.size():\n        if not slot_datas[index]:\n            slot_datas[index] = slot_data\n            inventory_updated.emit(self)\n            return true\n    return false'},media:[{type:'image',src:escapeInventory,caption:'Inventory implementation: an in-game view, ItemData resource configuration and a key-pickup script.'}],evidence:[{label:'Inventory implementation',url:'https://github.com/NickD456/Escape5/commit/df626a6d'}]},
    ],
    media:[{type:'video',src:escapeVideo,caption:'Team game trailer'}],
    outcome:'We presented the finished student game. The visuals were rough, but I was happy with how the generator turned out, especially as a first-semester project. I tested layouts manually rather than automatically checking every possible seed.',
    reflection:'I’d add automated checks to make sure generated rooms are connected and valid across different seeds. I’d also remove the hard-coded item checks and build a more flexible interaction system for the puzzles.',
  },
];

export const featuredIds = ['milksong','sorting-visualizer','rpg-lite'];
export const projectCategories = ['All projects','Gameplay systems','Software application','Research experience','Contract experience','Tools & gameplay'];
