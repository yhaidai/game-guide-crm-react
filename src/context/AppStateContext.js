import React, { createContext, useContext, useReducer } from 'react';

// --- Action types ---
const LOGIN = 'LOGIN';
const LOGOUT = 'LOGOUT';
const ADD_GAME = 'ADD_GAME';
const UPDATE_GAME = 'UPDATE_GAME';
const DELETE_GAME = 'DELETE_GAME';
const TOGGLE_GAME_PUBLISHED = 'TOGGLE_GAME_PUBLISHED';
const ADD_GUIDE = 'ADD_GUIDE';
const UPDATE_GUIDE = 'UPDATE_GUIDE';
const DELETE_GUIDE = 'DELETE_GUIDE';
const TOGGLE_GUIDE_PUBLISHED = 'TOGGLE_GUIDE_PUBLISHED';
const UPDATE_PROFILE = 'UPDATE_PROFILE';

// --- Helpers ---
const generateId = () => crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;

const defaultBlockStyle = () => ({
  fontSize: 'medium',
  textAlign: 'left',
  width: 'full',
  maxHeight: null,
});

export const createEmptyBlock = (type) => {
  const id = generateId();
  const style = defaultBlockStyle();
  switch (type) {
    case 'title':
      return { id, type, content: { text: '' }, style };
    case 'image':
      return { id, type, content: { src: '', alt: '' }, style };
    case 'text':
      return { id, type, content: { body: '' }, style };
    default:
      return { id, type: 'text', content: { body: '' }, style };
  }
};

// --- Seed data helpers ---
const style = (overrides = {}) => ({ fontSize: 'medium', textAlign: 'left', width: 'full', maxHeight: null, ...overrides });
const titleBlock = (text, s = {}) => ({ id: generateId(), type: 'title', content: { text }, style: style({ fontSize: 'large', ...s }) });
const textBlock = (body, s = {}) => ({ id: generateId(), type: 'text', content: { body }, style: style(s) });
const imgBlock = (src, alt, s = {}) => ({ id: generateId(), type: 'image', content: { src, alt }, style: style({ textAlign: 'center', maxHeight: 400, ...s }) });

const steamImg = (appId) => `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;

const seedAdminId1 = generateId();

const seedGames = [
  { id: generateId(), title: 'GTA 6', slug: 'gta-6', description: 'The next chapter in the Grand Theft Auto series, set in the sprawling open world of Leonida — a fictional state inspired by Florida. Experience the story of Lucia and her partner as they navigate the criminal underworld of Vice City and beyond.', createdBy: seedAdminId1, coverImage: 'https://i.ytimg.com/vi/QdBZY2fkU-0/mqdefault.jpg', published: true },
  { id: generateId(), title: 'Elden Ring', slug: 'elden-ring', description: 'A dark fantasy action RPG developed by FromSoftware and created in collaboration with George R.R. Martin. Explore the Lands Between, a vast world full of danger, mystery, and discovery.', createdBy: seedAdminId1, coverImage: steamImg(1245620), published: true },
  { id: generateId(), title: 'Cyberpunk 2077', slug: 'cyberpunk-2077', description: 'An open-world RPG set in Night City, a megalopolis obsessed with power, glamour, and body modification. Play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.', createdBy: seedAdminId1, coverImage: steamImg(1091500), published: true },
  { id: generateId(), title: "Baldur's Gate 3", slug: 'baldurs-gate-3', description: 'A story-rich, party-based RPG set in the universe of Dungeons & Dragons. Gather your party, and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival.', createdBy: seedAdminId1, coverImage: steamImg(1086940), published: true },
  { id: generateId(), title: 'The Witcher 3: Wild Hunt', slug: 'the-witcher-3-wild-hunt', description: 'You are Geralt of Rivia, a monster hunter for hire. Track down the child of prophecy in the vast open world rich with merchant cities, pirate islands, dangerous mountain passes, and forgotten caverns.', createdBy: seedAdminId1, coverImage: steamImg(292030), published: true },
  { id: generateId(), title: 'Red Dead Redemption 2', slug: 'red-dead-redemption-2', description: 'An epic tale of life in America\'s unforgiving heartland. Arthur Morgan and the Van der Linde gang are on the run. With federal agents closing in, the gang must rob, steal, and fight across America.', createdBy: seedAdminId1, coverImage: steamImg(1174180), published: true },
  { id: generateId(), title: 'Hollow Knight', slug: 'hollow-knight', description: 'A challenging 2D action-adventure through a vast interconnected world. Explore twisting caverns, battle tainted creatures, and befriend bizarre bugs, all in a classic, hand-drawn style.', createdBy: seedAdminId1, coverImage: steamImg(367520), published: true },
  { id: generateId(), title: 'God of War', slug: 'god-of-war', description: 'Kratos is a father again. As mentor and protector to Atreus, he must navigate the Norse realms while battling gods and monsters, teaching his son, and confronting his own violent past.', createdBy: seedAdminId1, coverImage: steamImg(1593500), published: true },
  { id: generateId(), title: 'Hades', slug: 'hades', description: 'Defy the god of the dead as you hack and slash out of the Underworld. A rogue-like dungeon crawler from Supergiant Games that combines fast-paced action with a rich, ever-unfolding story.', createdBy: seedAdminId1, coverImage: steamImg(1145360), published: true },
  { id: generateId(), title: 'Stardew Valley', slug: 'stardew-valley', description: 'You\'ve inherited your grandfather\'s old farm plot in Stardew Valley. Armed with hand-me-down tools, you set out to begin your new life. Can you learn to live off the land and turn these fields into a thriving home?', createdBy: seedAdminId1, coverImage: steamImg(413150), published: true },
  { id: generateId(), title: 'Sekiro: Shadows Die Twice', slug: 'sekiro-shadows-die-twice', description: 'A brutally challenging action-adventure set in late 1500s Sengoku Japan. Play as the "one-armed wolf," a scarred and disgraced warrior on a mission to rescue his young lord and exact revenge.', createdBy: seedAdminId1, coverImage: steamImg(814380), published: true },
];

const seedGuides = [
  // --- GTA 6 ---
  {
    id: generateId(), gameId: seedGames[0].id, title: 'Getting Started', slug: 'getting-started', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'walkthrough', 'tips'],
    blocks: [
      titleBlock('Welcome to Vice City', { textAlign: 'center' }),
      textBlock('GTA 6 drops you into the sun-soaked streets of Leonida with nothing but ambition and a loose set of morals. This guide will walk you through your first hours in the game so you can hit the ground running — or driving, or swimming, or flying.'),
      imgBlock('https://i.ytimg.com/vi/QdBZY2fkU-0/mqdefault.jpg', 'Vice City skyline at sunset'),
      titleBlock('Character Selection & Early Missions'),
      textBlock('The game opens with a cinematic prologue that introduces **Lucia** and her partner. After the opening sequence you\'ll be free to roam, but we recommend tackling the first three story missions right away — they unlock:\n\n- Fast travel\n- The phone system\n- Your first safehouse\n\nLook for the **"L"** marker on your map to start Lucia\'s storyline missions.'),
      titleBlock('Controls & Key Mechanics'),
      textBlock('GTA 6 introduces a revamped control scheme:\n\n| Action | Button |\n|--------|--------|\n| Sprint | Hold left stick + tap X/A |\n| Cover | R1/RB near walls |\n| Weapon wheel | Hold L1/LB |\n| Phone | Swipe up on touchpad |\n| Cruise control | Hold R2/RT + tap X/A |'),
      titleBlock('Making Money Early'),
      textBlock('Cash is tight at the start. Best early-game money sources:\n\n1. **Side hustles** — Deliveries and repo work pay $500–$2,000 each\n2. **Street races** — Unlock after mission 4, win $15,000 total\n3. **Stash houses** — Each contains $3,000–$10,000\n4. **Don\'t waste money** on clothes and cars early — mission rewards will carry you'),
    ],
  },
  // --- Elden Ring ---
  {
    id: generateId(), gameId: seedGames[1].id, title: 'Beginner\'s Guide to the Lands Between', slug: 'beginners-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'bosses', 'builds', 'tips', 'exploration'],
    blocks: [
      titleBlock('Surviving Your First Hours', { textAlign: 'center' }),
      imgBlock(steamImg(1245620), 'Elden Ring landscape'),
      textBlock('Elden Ring is a massive open-world action RPG that can feel overwhelming at first. This guide will help you find your footing.\n\n## Choosing a Starting Class\n\nThe best beginner classes are:\n\n- **Vagabond** — High Vigor and Strength, great shield, very forgiving\n- **Astrologer** — Ranged magic makes early bosses much easier\n- **Samurai** — Fast katana attacks and a bow for versatility\n\n> **Tip:** Your starting class only determines your initial stats and gear. You can respec later in the game.'),
      titleBlock('Essential Early Game Tips'),
      textBlock('### Level Vigor First\n\nThe #1 mistake new players make is ignoring Vigor. Aim for **40 Vigor** before investing heavily in damage stats.\n\n### Explore Before Progressing\n\nDon\'t rush to Stormveil Castle. Explore Limgrave first:\n\n- Clear the **Gatefront Ruins** for a map fragment and the Whetstone Knife\n- Visit the **Church of Elleh** at night to meet Ranni\n- Farm runes at the **Bestial Sanctum** (teleport from the Third Church of Marika)\n\n### Upgrade Your Weapons\n\nWeapon upgrades matter more than stat levels early on. Find Smithing Stones in mines (marked by orange circles on the map).'),
      titleBlock('Boss Strategy: Margit'),
      textBlock('Margit is the first major roadblock. Tips for beating him:\n\n1. Be at least **level 20-25** with a **+3 weapon**\n2. Summon **Spirit Ashes** (Wolves work great) to split aggro\n3. Buy **Margit\'s Shackle** from Patches for an easy stagger\n4. Roll *into* his attacks, not away — most combos punish backward rolls\n5. His second phase adds holy daggers — wait for the full combo to end before attacking'),
    ],
  },
  // --- Cyberpunk 2077 ---
  {
    id: generateId(), gameId: seedGames[2].id, title: 'Night City Survival Guide', slug: 'night-city-survival-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'builds', 'tips', 'money'],
    blocks: [
      titleBlock('Welcome to Night City', { textAlign: 'center' }),
      imgBlock(steamImg(1091500), 'Night City skyline'),
      textBlock('Night City is beautiful and deadly in equal measure. This guide covers everything you need to know to survive and thrive.\n\n## Choosing Your Lifepath\n\nYour lifepath determines your opening chapter and unlocks unique dialogue options:\n\n- **Street Kid** — Grew up in Night City, best for understanding gang politics\n- **Nomad** — An outsider, great introduction to the world\'s lore\n- **Corpo** — Former corporate agent, unlocks corporate dialogue options\n\n> All three paths converge after Act 1. Pick based on roleplay preference, not min-maxing.'),
      titleBlock('Best Builds for Beginners'),
      textBlock('### Netrunner (Intelligence + Cool)\n\nHack enemies through walls, disable cameras, and turn weapons against their owners. The most powerful build in the game.\n\n**Priority perks:**\n- Breach Protocol tree for mass vulnerability\n- Quickhacking tree for combat hacks\n\n### Street Samurai (Reflexes + Body)\n\nFast melee combat with katanas and Mantis Blades. Incredibly satisfying.\n\n**Priority cyberware:**\n- Mantis Blades or Monowire\n- Kerenzikov (bullet-time on dodge)\n- Second Heart (auto-revive)'),
      textBlock('## Money & Gear Tips\n\n1. **Don\'t buy weapons** — you\'ll find better loot constantly\n2. **Craft and upgrade** iconic weapons instead\n3. **Do NCPD Scanner Hustles** — fast cash and decent XP\n4. **Buy cyberware early** — it has a bigger impact than weapons\n5. **Sell junk** regularly — it piles up fast'),
    ],
  },
  // --- Baldur's Gate 3 ---
  {
    id: generateId(), gameId: seedGames[3].id, title: 'Party Building & Class Guide', slug: 'party-building-class-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'builds', 'tips'],
    blocks: [
      titleBlock('Building Your Perfect Party', { textAlign: 'center' }),
      imgBlock(steamImg(1086940), 'Baldur\'s Gate 3 party'),
      textBlock('Baldur\'s Gate 3 uses D&D 5th Edition rules, which means party composition matters. Here\'s how to build a well-rounded group.\n\n## The Core Four Roles\n\nA balanced party needs:\n\n| Role | Best Classes | Purpose |\n|------|-------------|----------|\n| **Tank** | Fighter, Paladin | Absorb damage, protect the party |\n| **Healer** | Cleric, Druid | Keep everyone alive |\n| **Striker** | Rogue, Ranger, Monk | High single-target damage |\n| **Controller** | Wizard, Sorcerer | AoE damage and crowd control |'),
      titleBlock('Best Beginner Classes'),
      textBlock('### Paladin\n\nThe most beginner-friendly class. Paladins can:\n- Wear heavy armor\n- Heal with Lay on Hands\n- Deal massive burst damage with **Divine Smite**\n- Use Charisma for dialogue checks\n\n### Cleric (Life Domain)\n\nThe best healer in the game. Shadowheart starts as one, so you\'re covered if you want to play something else.\n\n### Fighter (Battle Master)\n\nSimple but effective. Extra attacks, Action Surge for burst turns, and superiority dice for tactical maneuvers.'),
      textBlock('## Companion Recommendations\n\nThe best early-game party for beginners:\n\n1. **Shadowheart** — Cleric healer, always bring her\n2. **Lae\'zel** — Fighter tank, great frontline\n3. **Gale** — Wizard, excellent AoE and utility\n4. Your custom character as the 4th slot\n\n> **Tip:** You can respec any companion at Withers\' camp for 100 gold. Experiment freely!'),
    ],
  },
  // --- The Witcher 3 ---
  {
    id: generateId(), gameId: seedGames[4].id, title: 'Complete Beginner\'s Walkthrough', slug: 'complete-beginners-walkthrough', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'walkthrough', 'combat', 'collectibles', 'story'],
    blocks: [
      titleBlock('The Path of the Witcher', { textAlign: 'center' }),
      imgBlock(steamImg(292030), 'The Witcher 3 world'),
      textBlock('The Witcher 3 is one of the greatest RPGs ever made, with hundreds of hours of content. This guide will help you make the most of your journey.\n\n## Before You Start\n\n- **Play on "Story and Sword"** difficulty for the first playthrough — it\'s well balanced\n- **Don\'t skip dialogue** — the writing is the game\'s greatest strength\n- **Explore question marks** on the map — they often contain unique gear\n- **Save before major dialogue choices** — consequences can be far-reaching'),
      titleBlock('Combat & Alchemy'),
      textBlock('### Signs to Prioritize\n\n1. **Quen** — A shield that absorbs one hit. Always have it active\n2. **Igni** — Fire damage, great against groups and monsters weak to fire\n3. **Aard** — Knockdown, useful against flying enemies and shields\n\n### Alchemy is OP\n\nMost players ignore alchemy — don\'t. Key potions:\n\n- **Swallow** — Health regeneration (craft immediately)\n- **Thunderbolt** — Attack power boost\n- **Cat** — See in the dark, essential for caves\n- **Black Blood** — Damages vampires that bite you\n\nOils give **+10-50% damage** against specific monster types. Always apply them before boss fights.'),
      textBlock('## Gwent Tips\n\nGwent is a card game within the game, and it\'s addictive:\n\n- **Buy cards from every innkeeper** you meet\n- Start with the **Northern Realms** deck\n- **Spy cards** are the most powerful — collect them all\n- Win the tournament in Novigrad for unique cards\n- Don\'t use weather cards against the Northern Realms AI — they use Clear Weather'),
    ],
  },
  // --- Red Dead Redemption 2 ---
  {
    id: generateId(), gameId: seedGames[5].id, title: 'Life as an Outlaw', slug: 'life-as-an-outlaw', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'tips', 'money', 'exploration', 'story', 'collectibles'],
    blocks: [
      titleBlock('Surviving the Wild West', { textAlign: 'center' }),
      imgBlock(steamImg(1174180), 'Red Dead Redemption 2 landscape'),
      textBlock('Red Dead Redemption 2 is a slow-burn masterpiece that rewards patience. Here\'s what you need to know.\n\n## Honor System\n\nYour choices affect Arthur\'s **Honor level**, which changes:\n\n- Store discounts (high honor = cheaper prices)\n- Available dialogue options\n- The ending you get\n- How NPCs react to you\n\n> **Tip:** Greet everyone you pass in town. It\'s free honor and makes the world feel alive.'),
      titleBlock('Essential Mechanics'),
      textBlock('### Dead Eye\n\nDead Eye is your most powerful tool:\n\n- **Level 1-2:** Slows time automatically\n- **Level 3-4:** You manually paint targets (unlocks in Chapter 2)\n- **Level 5:** Shows critical hit areas\n\nUse Dead Eye liberally — **chewing tobacco** refills it instantly and costs almost nothing.\n\n### Horse Bonding\n\nYour horse is your best friend. To bond faster:\n\n1. Brush and feed your horse regularly\n2. Pat it after stressful situations\n3. Ride calm (don\'t sprint constantly)\n4. Level 4 bonding unlocks rearing and skid stops\n\n**Best early horse:** Steal the **White Arabian** near Lake Isabella — it\'s free and one of the best horses in the game.'),
      textBlock('## Money Tips\n\n- **Loot everyone** — search bodies for valuables\n- **Sell pelts to the Trapper** for unique outfits, not to the butcher\n- **Treasure maps** are the best money source — they give gold bars worth $500 each\n- **Rob trains** for quick cash, but make sure you escape the wanted area\n- **Don\'t upgrade camp** until Chapter 3 — most upgrades aren\'t worth it early'),
    ],
  },
  // --- Hollow Knight ---
  {
    id: generateId(), gameId: seedGames[6].id, title: 'Navigating Hallownest', slug: 'navigating-hallownest', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'bosses', 'exploration', 'tips', 'collectibles'],
    blocks: [
      titleBlock('Into the Depths of Hallownest', { textAlign: 'center' }),
      imgBlock(steamImg(367520), 'Hollow Knight world'),
      textBlock('Hollow Knight is a challenging Metroidvania that drops you into an underground kingdom with minimal guidance. This guide covers the essential knowledge.\n\n## Navigation Basics\n\n- **Buy the maps** from Cornifer (listen for his humming in each new area)\n- **Buy the Compass charm** from the map shop in Dirtmouth — it shows your position on the map\n- **Mark benches** on your map as you find them — they are your save/heal points\n- **Don\'t be afraid to backtrack** — new abilities open old paths'),
      titleBlock('Essential Charms'),
      textBlock('Charm Notches are limited, so choose wisely:\n\n### Must-Have Charms\n\n| Charm | Cost | Effect |\n|-------|------|--------|\n| **Soul Catcher** | 1 notch | More soul per hit |\n| **Shaman Stone** | 3 notches | +33% spell damage |\n| **Mark of Pride** | 3 notches | Longer nail range |\n| **Quick Focus** | 3 notches | Faster healing |\n\n### Best Combo for Bosses\n\nShaman Stone + Spell Twister + Soul Catcher = spam **Vengeful Spirit** for massive DPS.\n\n> **Tip:** Fragile charms from Leg Eater break on death but are extremely powerful. They become **unbreakable** later in the game.'),
      textBlock('## Boss Priority\n\nRecommended boss order for your first playthrough:\n\n1. **False Knight** (Forgotten Crossroads)\n2. **Hornet** (Greenpath) — unlocks dash\n3. **Soul Master** (Soul Sanctum) — unlocks desolate dive\n4. **Dung Defender** (Royal Waterways) — unlocks an Isma\'s Tear path\n5. **The Hollow Knight** (Black Egg Temple) — the "ending"\n\nEverything else is optional but rewarding. *Explore everything.*'),
    ],
  },
  // --- God of War ---
  {
    id: generateId(), gameId: seedGames[7].id, title: 'Mastering Norse Combat', slug: 'mastering-norse-combat', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['combat', 'tips', 'exploration'],
    blocks: [
      titleBlock('Becoming the God of War', { textAlign: 'center' }),
      imgBlock(steamImg(1593500), 'God of War Ragnarok'),
      textBlock('God of War (2018) combines brutal combat with an emotional father-son story. Here\'s how to master its systems.\n\n## Combat Fundamentals\n\n### The Leviathan Axe\n\nYour primary weapon has two modes:\n\n- **Melee** — Light attacks (R1) for combos, heavy attacks (R2) for stagger\n- **Thrown** — Aim with L2, throw with R1, recall with Triangle\n\n> **Pro tip:** Throw the axe, switch to fists for fast stun damage, then recall the axe *through* enemies for extra hits.'),
      titleBlock('Skill Priority'),
      textBlock('### Best Early Skills\n\n1. **Executioner\'s Cleave** (axe R2 hold) — Massive damage\n2. **Whirlwind Throw** — AoE axe throw\n3. **Guardian Sweep** — Shield follow-up attack\n4. **Atreus combat skills** — His arrows stun enemies and combo with your attacks\n\n### Runic Attacks\n\nRunic attacks are your abilities on cooldown:\n\n- **Light Runic: Hel\'s Touch** — Fast AoE stagger, great for crowds\n- **Heavy Runic: Blessing of the Frost** — Turns the axe into a DPS machine for 15 seconds\n\nUpgrade these first — they scale incredibly well.'),
      textBlock('## Exploration Tips\n\n- **Break every pot and crate** — resources are scarce early on\n- **Look for Nornir Chests** (purple chests with runes) — they give health and rage upgrades\n- **Revisit areas** after getting new abilities — many secrets are gated\n- **Muspelheim and Niflheim** are endgame areas — don\'t go before beating the story\n- **Talk to Mimir** on the boat — he has over 60 unique stories that flesh out the lore'),
    ],
  },
  // --- Hades ---
  {
    id: generateId(), gameId: seedGames[8].id, title: 'Escaping the Underworld', slug: 'escaping-the-underworld', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['roguelike', 'builds', 'tips', 'combat'],
    blocks: [
      titleBlock('Breaking Free from Hades', { textAlign: 'center' }),
      imgBlock(steamImg(1145360), 'Hades combat'),
      textBlock('Hades is a roguelike where dying is part of the story. Don\'t be discouraged by early deaths — you\'re supposed to fail. Here\'s how to speed up your escape.\n\n## Understanding the Loop\n\nEach run takes you through four areas:\n\n1. **Tartarus** (green) — Easiest, 14 rooms\n2. **Asphodel** (lava) — Medium, 10 rooms\n3. **Elysium** (gold) — Hard, 11 rooms\n4. **Temple of Styx** (gray) — Final gauntlet, 5 mini-rooms + boss\n\nAfter death, you return to the House of Hades with permanent currencies intact.'),
      titleBlock('Best Weapons & Aspects'),
      textBlock('### Beginner Weapon Tier List\n\n| Weapon | Difficulty | Why |\n|--------|-----------|-----|\n| **Stygian Blade** | Easy | Fast, safe, great special |\n| **Shield of Chaos** | Easy | Block + Bull Rush is forgiving |\n| **Eternal Spear** | Medium | Good range, spin attack is AoE |\n| **Heart-Seeking Bow** | Medium | Safe ranged play |\n| **Twin Fists** | Hard | Insane DPS but fragile |\n| **Adamant Rail** | Hard | Requires aim and ammo management |\n\n> **Tip:** Use the weapon with the **dark purple glow** — it gives +20% Darkness, which you need for permanent upgrades.'),
      textBlock('## Best Boons\n\n### God Tier Boons\n\n- **Athena\'s Divine Dash** — Deflect on dash, best defensive boon in the game\n- **Ares\' Doom** on attack — Massive delayed damage\n- **Zeus\' Lightning** on attack/special — Great for fast weapons\n- **Artemis\' Critical** — Huge damage spikes\n\n### Duo Boons to Chase\n\n- **Merciful End** (Ares + Athena) — Instantly triggers Doom, broken on fists\n- **Lightning Rod** (Zeus + Artemis) — Passive damage turret\n- **Heart Rend** (Aphrodite + Artemis) — Crits on Weak enemies\n\nAlways pick **Hermes** boons — extra dashes and speed are universally good.'),
    ],
  },
  // --- Stardew Valley ---
  {
    id: generateId(), gameId: seedGames[9].id, title: 'First Year Farm Guide', slug: 'first-year-farm-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['beginner', 'farming', 'money', 'tips'],
    blocks: [
      titleBlock('Your First Year in Stardew Valley', { textAlign: 'center' }),
      imgBlock(steamImg(413150), 'Stardew Valley farm'),
      textBlock('Stardew Valley is a relaxing farming sim, but the first year can feel overwhelming with so much to do. This guide gives you a seasonal roadmap.\n\n## Spring (Days 1-28)\n\nYour top priorities:\n\n1. **Plant Parsnips** immediately (from the starter seeds)\n2. **Buy Potato seeds** from Pierre\'s — best profit-per-day in Spring\n3. **Clear your farm** gradually — don\'t exhaust yourself on Day 1\n4. **Fix the beach bridge** (300 wood) for coral foraging\n5. **Reach Mining Level 5** in the mines (floors 1-40)\n\n> **Key crop:** Plant **Strawberries** after the Egg Festival (Day 13). They\'re the most profitable Spring crop.'),
      titleBlock('Summer Strategy'),
      textBlock('Summer is where you start making real money:\n\n- **Blueberries** are the best multi-harvest crop (buy from Pierre\'s)\n- **Melons** have a chance to become giant crops (plant in 3x3 grids)\n- Start working on **Sprinklers** (requires Mining level + Farming level)\n- **Quality Sprinklers** change everything — prioritize Iron + Gold bars\n- **Join the Luau** on Summer 11 — bring a Gold-star crop for best result\n\n### The Mines\n\nPush to **Floor 80** for Gold Ore and **Floor 120** for the Skull Key.'),
      textBlock('## Fall & Winter\n\n### Fall\n- **Cranberries** are the money crop (multi-harvest, keep producing)\n- **Pumpkins** for giant crops and Community Center bundles\n- Complete the **Community Center** fall bundles before winter\n\n### Winter\nWinter is for:\n- **Mining** — Grind the Skull Cavern for Iridium\n- **Fishing** — Some fish are winter-only\n- **Upgrading tools** at Clint\'s (you won\'t need the watering can)\n- **Socializing** — Give gifts to villagers, build friendships\n\n## General Tips\n\n- **Check the TV every morning** for luck, weather, and recipes\n- **Don\'t pass out at 2 AM** — you lose money and items\n- **Build a Silo before clearing grass** — it auto-collects hay\n- **Pet your animals daily** — happiness = better products'),
    ],
  },
  // --- Sekiro ---
  {
    id: generateId(), gameId: seedGames[10].id, title: 'Mastering the Way of the Shinobi', slug: 'mastering-the-way-of-the-shinobi', createdBy: seedAdminId1, author: 'vibetillidie', order: 0, published: true,
    tags: ['combat', 'bosses', 'tips'],
    blocks: [
      titleBlock('The Way of the Shinobi', { textAlign: 'center' }),
      imgBlock(steamImg(814380), 'Sekiro combat'),
      textBlock('Sekiro is not Dark Souls with a katana. Forget everything you know about Souls games — **deflecting is everything**.\n\n## Core Mechanic: Posture\n\nEvery enemy has a **Posture bar**. When it fills, you can perform a **Deathblow** (instant kill). The key insight:\n\n- **Attacking fills their Posture** a little\n- **Perfect deflects fill it a LOT** and reduce yours\n- **Vitality damage** makes Posture recover slower\n\nThe optimal strategy: attack until they deflect, then **deflect their counter-attack**, repeat. It\'s a rhythm game disguised as a sword fight.'),
      titleBlock('Deflect Timing'),
      textBlock('### How to Deflect\n\nPress **L1/LB** just before an attack lands:\n\n- **Too early** = block (reduced Posture damage, costs you Posture)\n- **Perfect timing** = deflect (big Posture damage to enemy, spark effect)\n- **Too late** = you get hit\n\n### Perilous Attacks (Red Kanji)\n\nThese *cannot* be blocked:\n\n| Symbol | Attack | Counter |\n|--------|--------|--------|\n| Red kanji | **Thrust** | Mikiri Counter (dodge forward) |\n| Red kanji | **Sweep** | Jump on their head |\n| Red kanji | **Grab** | Dodge to the side |\n\n> **Tip:** The Mikiri Counter is the single most important skill in the game. Buy it first and practice on Hanbei.'),
      textBlock('## Prosthetic Tools\n\nDon\'t sleep on these — they counter specific enemies:\n\n- **Firecracker** — Stuns all beasts and most humanoids. Use before combo attacks\n- **Loaded Axe** — Destroys shields in one hit\n- **Loaded Shuriken** — Interrupts airborne enemies (looking at you, Lady Butterfly)\n- **Flame Vent** — Sets enemies on fire, great against Red Eyes enemies\n\n## Boss Advice\n\n**General Ashina** is a DPS check — stay aggressive and deflect everything. **Guardian Ape** has two phases — the second is easier if you use the Loaded Spear to pull out the centipede. **Owl** requires patience — only attack after his 2-3 hit combos end.\n\n*Hesitation is defeat.*'),
    ],
  },
  // --- Stardew Valley (second guide) ---
  {
    id: generateId(), gameId: seedGames[9].id, title: 'Crops & Seasons Guide', slug: 'crops-seasons-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['farming', 'money', 'tips'],
    blocks: [
      titleBlock('Best Crops by Season', { textAlign: 'center' }),
      textBlock('Maximize your farm profits with the right crops at the right time.\n\n## Spring\n- **Strawberries** (Egg Festival) — highest profit, multi-harvest\n- **Potatoes** — solid early cash\n- **Cauliflower** — chance for giant crop\n\n## Summer\n- **Blueberries** — best money crop, multi-harvest\n- **Melons** — giant crop 3×3\n- **Hops** — great with Kegs for Pale Ale\n\n## Fall\n- **Cranberries** — multi-harvest, keeps producing\n- **Pumpkins** — giant crops, bundle use\n- **Grapes** — good with Kegs\n\n## Winter\n- **Winter Seeds** from Foraging 7 — plant on Day 1 for harvests\n- Focus on mining, fishing, and upgrading tools.'),
    ],
  },
  // --- Hades (second guide) ---
  {
    id: generateId(), gameId: seedGames[8].id, title: 'Mirror & Keepsakes Guide', slug: 'mirror-keepsakes-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['roguelike', 'builds', 'tips'],
    blocks: [
      titleBlock('Mirror of Night & Keepsakes', { textAlign: 'center' }),
      textBlock('Permanent progression in Hades comes from the Mirror of Night and Keepsakes.\n\n## Mirror Priorities\n- **Death Defiance** first — more lives per run\n- **Greater Reflex** — extra dash\n- **Boiling Blood** — +50% damage to pierced foes\n- **Dark Regeneration** — heal when spending Darkness\n\n## Best Keepsakes\n- **Skull Earring** (Meg) — damage up when at 1 HP\n- **Lucky Tooth** (Skelly) — extra Death Defiance\n- **Evergreen Acorn** (Eurydice) — negate first 5 boss hits\n- **Cosmic Egg** (Chaos) — better Chaos gates\n\nSwitch Keepsakes between regions: use one for Tartarus, swap before Asphodel, then Elysium.'),
    ],
  },

  // ===== ADDITIONAL GUIDES =====

  // --- GTA 6: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[0].id, title: 'Heist Preparation Guide', slug: 'heist-preparation', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['heists', 'money', 'strategy'],
    blocks: [
      titleBlock('Planning the Perfect Heist', { textAlign: 'center' }),
      textBlock('Heists are the biggest payouts in GTA 6, but they require careful planning. This guide walks you through preparing for your first major score.\n\n## Crew Selection\n\nEach heist lets you pick crew members with different skills:\n\n| Role | Best Pick | Why |\n|------|-----------|-----|\n| **Driver** | Eddie | Never crashes, fastest escape |\n| **Hacker** | Yuki | Longest security window |\n| **Gunman** | Carlos | Cheapest cut, still competent |\n\n> Cheap crew members fail more often but take a smaller cut. Balance risk vs. reward.'),
      titleBlock('Approach Styles'),
      textBlock('Every heist has two approaches:\n\n### Loud\n- More action, less preparation\n- Requires **body armor** and **heavy weapons**\n- Higher chance of police pursuit\n- Faster but riskier\n\n### Stealth\n- Requires **suppressed weapons** and **hacking tools**\n- More setup missions (usually 2-3 extra)\n- Much higher payout with no damage costs\n- More satisfying when it works\n\n**Recommendation:** Go stealth on your first attempt. If you fail, the loud approach is always available as a fallback.'),
    ],
  },
  // --- GTA 6: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[0].id, title: 'Vehicle & Property Guide', slug: 'vehicle-property-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['vehicles', 'property', 'money'],
    blocks: [
      titleBlock('Vehicles & Properties', { textAlign: 'center' }),
      textBlock('## Best Vehicles by Category\n\n### Sports Cars\n- **Pegassi Infernus** — Top speed king, unlocks in Act 2\n- **Grotti Turismo** — Best handling for races\n- **Vapid Dominator** — Free from a mission in Chapter 3\n\n### Motorcycles\n- **Shitzu Hakuchou** — Fastest bike, great for weaving through traffic\n- **Western Daemon** — Free at the Lost MC clubhouse\n\n### Off-Road\n- **Canis Kamacho** — Handles swamps and dirt like a dream\n\n> **Tip:** Don\'t buy sports cars early — you\'ll win several from races and missions.'),
      titleBlock('Properties Worth Buying'),
      textBlock('Properties generate passive income. Prioritize these:\n\n1. **Nightclub** ($250K) — Earns $5K/day, unlocks VIP missions\n2. **Auto Shop** ($180K) — Free car repairs, custom orders for $8K-$15K each\n3. **Marina Slip** ($120K) — Access to boat missions with huge payouts\n4. **Safehouse upgrades** — Always upgrade the garage first for more vehicle storage\n\nAvoid the **strip mall** and **laundromat** — their income is terrible relative to cost.'),
    ],
  },

  // --- Elden Ring: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[1].id, title: 'Best Builds for Every Playstyle', slug: 'best-builds', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['builds', 'weapons', 'strategy'],
    blocks: [
      titleBlock('Top Builds in Elden Ring', { textAlign: 'center' }),
      textBlock('## Strength Build — The Bonk\n\n**Stats:** 60 VIG / 50 STR / 25 END\n**Weapon:** Giant-Crusher or Greatsword\n**Ash of War:** Lion\'s Claw (staggers everything)\n\nSimple and devastating. Two-hand your weapon for 1.5x Strength scaling. Jump attacks are your bread and butter — they do massive poise damage.\n\n## Dexterity Build — Bleed Lord\n\n**Stats:** 50 VIG / 50 DEX / 45 ARC\n**Weapons:** Rivers of Blood + Uchigatana (dual wield)\n**Talismans:** Lord of Blood\'s Exultation, Rotten Winged Sword\n\nBleed procs deal percentage-based damage, melting bosses. L1 spam with dual katanas is incredibly strong.\n\n## Intelligence Build — Comet Azur\n\n**Stats:** 60 VIG / 70 INT / 30 MIND\n**Weapon:** Lusat\'s Glintstone Staff\n**Key Spell:** Comet Azur + Terra Magica\n\nThe "laser beam" build. Set up Terra Magica, use a Cerulean Hidden Tear in your Physick, and channel Comet Azur for ~10 seconds of continuous damage. Deletes most bosses in one channel.'),
    ],
  },
  // --- Elden Ring: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[1].id, title: 'All Remembrance Boss Locations', slug: 'remembrance-boss-locations', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['bosses', 'collectibles', 'walkthrough'],
    blocks: [
      titleBlock('Remembrance Bosses', { textAlign: 'center' }),
      textBlock('Remembrance bosses drop unique weapons and spells. Here\'s every one and where to find them.\n\n| Boss | Location | Remembrance Reward |\n|------|----------|-------------------|\n| **Godrick** | Stormveil Castle | Axe of Godrick / Grafted Dragon |\n| **Rennala** | Academy of Raya Lucaria | Carian Regal Scepter / Rennala\'s Full Moon |\n| **Radahn** | Caelid (festival) | Starscourge Greatsword / Lion Greatbow |\n| **Morgott** | Leyndell Capital | Morgott\'s Cursed Sword / Regal Omen Bairn |\n| **Rykard** | Volcano Manor | Blasphemous Blade / Rykard\'s Rancor |\n| **Fire Giant** | Mountaintops of the Giants | Giant\'s Red Braid / Burn O Flame! |\n| **Malenia** | Haligtree (secret) | Hand of Malenia / Scarlet Aeonia |\n| **Maliketh** | Crumbling Farum Azula | Black Blade / Black Blade incantation |\n| **Hoarah Loux** | Leyndell, Ashen Capital | Axe of Godfrey / Ash of War: Hoarah Loux |\n| **Radagon/Elden Beast** | Erdtree | Marika\'s Hammer / Sacred Relic Sword |\n\n> **Tip:** You can duplicate Remembrances at Walking Mausoleums. Each mausoleum can only be used once, so choose wisely.'),
    ],
  },

  // --- Cyberpunk 2077: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[2].id, title: 'Best Cyberware & Upgrades', slug: 'best-cyberware-upgrades', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['cyberware', 'builds', 'strategy'],
    blocks: [
      titleBlock('Essential Cyberware', { textAlign: 'center' }),
      textBlock('Cyberware is what separates you from regular mercs. Here\'s what to install and where to find it.\n\n## Must-Have Cyberware\n\n### Operating System\n- **Militech Paraline** (Netrunner) — Best quickhacking OS, 10+ RAM\n- **Berserk** (Street Samurai) — Damage boost + armor for melee builds\n- **Sandevistan** (Reflex builds) — Time slowdown, turns you into a ninja\n\n### Arms\n- **Mantis Blades** — Reflex-based, fast and lethal with leap attacks\n- **Gorilla Arms** — Body-based, lets you force open doors and win fistfights\n- **Monowire** — Cool-based, great range and AoE\n- **Projectile Launch System** — Rarely used but fun for explosions\n\n### Skeleton\n- **Titanium Bones** — +60% carry capacity\n- **Dense Marrow** — +25% melee damage\n\n### Nervous System\n- **Kerenzikov** — Bullet time when dodging while aiming (top 3 cyberware in the game)\n- **Synaptic Accelerator** — Time slows when detected in stealth'),
      textBlock('## Best Ripperdocs\n\nNot all ripperdocs sell the same quality:\n\n1. **Viktor Vektor** (Watson) — Great starting gear, familiar face\n2. **Fingers** (Jig-Jig Street) — Unique Sandevistan, but he\'s sleazy\n3. **Doc Ryder** (Wellsprings) — Highest-tier Cyberdecks\n4. **Octavio** (Rancho Coronado) — Rare Militech Berserk variants\n\n> **Warning:** If you punch Fingers during his quest, you lose access to his shop forever. Save before the dialogue.'),
    ],
  },
  // --- Cyberpunk 2077: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[2].id, title: 'Iconic Weapons & Where to Find Them', slug: 'iconic-weapons', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['weapons', 'collectibles', 'exploration'],
    blocks: [
      titleBlock('Iconic Weapons Guide', { textAlign: 'center' }),
      textBlock('Iconic weapons can\'t be found randomly — each one has a specific location or quest.\n\n## Best Iconic Weapons\n\n| Weapon | Type | How to Get |\n|--------|------|------------|\n| **Skippy** | Smart Pistol | Found in an alley in Vista del Rey |\n| **Overwatch** | Sniper | Panam\'s questline reward |\n| **Lizzie** | Tech Pistol | Lizzie\'s Bar, back room |\n| **Satori** | Katana | On the AV during The Heist |\n| **Crash** | Revolver | River Ward\'s questline |\n| **Archangel** | Revolver | Kerry\'s questline |\n| **Fenrir** | SMG | Nomad camp in the Badlands |\n| **Scalpel** | Katana | Judy\'s questline |\n\n> **Critical:** Grab **Satori** during "The Heist" mission or you\'ll miss it permanently. It\'s on the roof of Konpeki Plaza on top of the AV.\n\n### Crafting Iconic Weapons\n\nIconic weapons can be upgraded to Legendary tier with the **Edgerunner Artisan** perk (Crafting 18). Always upgrade rather than sell — you can\'t get them back.'),
    ],
  },

  // --- Baldur's Gate 3: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[3].id, title: 'Romance & Companion Guide', slug: 'romance-companion-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['companions', 'romance', 'story', 'walkthrough'],
    blocks: [
      titleBlock('Romancing the Forgotten Realms', { textAlign: 'center' }),
      textBlock('Every companion in BG3 is romanceable. Here\'s how approval works and what each companion wants.\n\n## Approval System\n\nCompanions gain or lose approval based on your actions. Key rules:\n\n- **Dialogue choices** matter most — pay attention to their personality\n- **Actions in combat** can trigger approval (e.g., Lae\'zel likes decisive kills)\n- **Camp conversations** happen after major events — always visit camp\n- You can romance **multiple companions** simultaneously until a certain point in Act 2\n\n## Companion Preferences\n\n| Companion | Likes | Dislikes |\n|-----------|-------|----------|\n| **Shadowheart** | Pragmatism, discretion, Shar worship | Cruelty to animals, recklessness |\n| **Lae\'zel** | Strength, directness, combat prowess | Weakness, indecision, cowardice |\n| **Gale** | Knowledge, kindness, magical curiosity | Ignorance, cruelty |\n| **Astarion** | Mischief, power, siding with him | Altruism, authority figures |\n| **Wyll** | Heroism, protecting the weak | Evil acts, betrayal |\n| **Karlach** | Fun, justice, standing up to bullies | Cruelty, cowardice |'),
    ],
  },
  // --- Baldur's Gate 3: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[3].id, title: 'Act 1 Checklist', slug: 'act-1-checklist', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['walkthrough', 'checklist', 'exploration'],
    blocks: [
      titleBlock('Don\'t Miss These in Act 1', { textAlign: 'center' }),
      textBlock('Act 1 is huge and it\'s easy to miss important content. Use this checklist before moving to Act 2.\n\n## Must-Do Quests\n\n- [ ] **Rescue Halsin** from the Goblin Camp\n- [ ] **Explore the Underdark** (multiple entrances)\n- [ ] **Find the Githyanki Creche** in the Mountain Pass\n- [ ] **Complete Blighted Village** puzzles (hidden cellar)\n- [ ] **Visit the Zhentarim Hideout** (through the cave near Waukeen\'s Rest)\n- [ ] **Rescue Counsellor Florrick** from the burning inn\n\n## Easily Missed Items\n\n1. **Sussur Bark** in the Underdark — makes a +1 weapon\n2. **Necromancy of Thay** — locked book in the Blighted Village apothecary cellar\n3. **Everburn Blade** — loot from Commander Zhalk on the Nautiloid\n4. **Shovel** (!) — buy from Brem in the Zhentarim hideout for buried treasure\n5. **Owlbear Cub** — visit the cave, then find it at the Goblin Camp\n\n## Point of No Return\n\nActing on the **Mountain Pass** or **Underdark** routes to reach the Shadow-Cursed Lands triggers Act 2. Make sure you\'ve done everything above first.'),
    ],
  },

  // --- Witcher 3: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[4].id, title: 'Best Gear & Witcher Sets', slug: 'best-gear-witcher-sets', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['gear', 'builds', 'crafting'],
    blocks: [
      titleBlock('Witcher Gear Sets', { textAlign: 'center' }),
      textBlock('Witcher gear is the best equipment in the game. Each set has diagrams scattered across the world and can be upgraded through four tiers.\n\n## Sets by Playstyle\n\n| Set | Playstyle | Bonus |\n|-----|-----------|-------|\n| **Cat School** | Light armor, fast attacks, critical hits | +Attack power, +Crit chance |\n| **Griffin School** | Sign intensity, medium armor | +Sign intensity, +Stamina regen |\n| **Bear School** | Heavy armor, tankiness | +Damage resist, +Adrenaline |\n| **Wolf School** | Balanced, jack-of-all-trades | +Attack power, +Sign intensity |\n| **Viper School** | Poison builds (Hearts of Stone DLC) | +Poison chance, +Attack |\n| **Manticore** (Blood & Wine) | Alchemy builds | +Toxicity, +Critical damage |\n\n> **Recommendation:** Cat School for combat builds, Griffin for Sign builds. Wolf School if you can\'t decide.\n\n## Diagram Locations\n\nUse the **Scavenger Hunt** quests from notice boards to find each set. Start with Cat School diagrams in Novigrad — they\'re the easiest to reach early.'),
    ],
  },
  // --- Witcher 3: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[4].id, title: 'Choices & Consequences Guide', slug: 'choices-consequences', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['story', 'choices', 'endings'],
    blocks: [
      titleBlock('Major Choices & Their Consequences', { textAlign: 'center' }),
      textBlock('The Witcher 3 has dozens of choices that affect the world. These are the most impactful.\n\n## Ciri\'s Ending (3 possible)\n\nFive key moments determine Ciri\'s fate:\n\n1. **Snowball fight** with Ciri (positive) vs. drinking (negative)\n2. **Encouraging Ciri** at Skjall\'s grave vs. saying "Relax"\n3. **Going with Ciri** to the Lodge vs. letting her go alone (positive)\n4. **Visiting Skjall\'s grave** together (positive)\n5. **Letting Ciri wreck** the lab vs. calming her (positive = let her)\n\n**3+ positive choices = Ciri lives.** 2 or fewer = tragic ending.\n\n## Romance Endings\n\n- Choose **Yennefer only** → Happy ending with Yen\n- Choose **Triss only** → Happy ending with Triss\n- Choose **both** → They prank you and you end up alone\n\n## The Bloody Baron\n\n- Free the tree spirit **before** meeting the Crones → Baron lives, but the orphans die\n- Kill the tree spirit → Orphans saved, but Anna goes mad and Baron hangs himself\n\n*There is no perfect outcome for the Baron questline. That\'s the point.*'),
    ],
  },

  // --- RDR2: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[5].id, title: 'Hunting & Crafting Masterclass', slug: 'hunting-crafting', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['hunting', 'crafting', 'exploration'],
    blocks: [
      titleBlock('The Art of the Hunt', { textAlign: 'center' }),
      textBlock('Hunting is one of the deepest systems in RDR2. Mastering it unlocks the best outfits and satchels in the game.\n\n## Pelt Quality\n\nPelt quality depends on two things:\n\n1. **Animal star rating** — Use binoculars to check (1-3 stars). Only hunt **3-star** animals for perfect pelts\n2. **Kill method** — Wrong weapon = ruined pelt\n\n### Weapon Rules\n\n| Animal Size | Correct Weapon | Examples |\n|-------------|----------------|----------|\n| **Small** (rabbit, squirrel) | Varmint Rifle | Rabbits, badgers, muskrats |\n| **Medium** (deer, wolf) | Repeater or Rifle | Deer, pronghorn, coyote |\n| **Large** (bear, moose, gator) | Rifle with Express ammo | Bears, elk, bison |\n| **Massive** (legendary) | Any weapon works | All legendary animals |\n\n> **Always use Dead Eye** for a clean headshot. Body shots ruin pelts.'),
      titleBlock('Must-Craft Items'),
      textBlock('### Trapper Outfits\n\nSell perfect pelts to the Trapper to unlock unique outfits. Best ones:\n\n- **Legend of the East** outfit — requires ALL legendary pelts\n- **Grizzlies Outlaw** — warm weather gear, looks amazing\n- **Cougar Cutaway Coat** — just 1 perfect cougar pelt\n\n### Satchel Upgrades (Pearson at camp)\n\nUpgrade your satchels through Pearson — they increase carry capacity:\n\n1. **Tonics Satchel** — 2 perfect deer pelts\n2. **Materials Satchel** — 1 perfect elk pelt + 1 perfect panther\n3. **Legend of the East Satchel** — Craft ALL other satchels first. Carries **99 of every item**. This is the single best upgrade in the entire game.'),
    ],
  },
  // --- RDR2: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[5].id, title: 'Treasure Map Solutions', slug: 'treasure-maps', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['treasure', 'money', 'collectibles'],
    blocks: [
      titleBlock('All Treasure Map Locations & Solutions', { textAlign: 'center' }),
      textBlock('Treasure hunts are the best way to make money in RDR2. Each chain ends with **gold bars** worth $500 each.\n\n## Jack Hall Gang Treasure\n\n1. **Map 1** — Buy from the stranger near Flatneck Station ($10)\n2. **Map 2** — Caliban\'s Seat, under a rock overhang on the east side\n3. **Treasure** — O\'Creagh\'s Run, on a small island. **2 gold bars ($1,000)**\n\n## High Stakes Treasure\n\n1. **Map 1** — Given by a stranger on a cliff near Fort Wallace\n2. **Map 2** — Cumberland Falls, behind the waterfall on a rock ledge\n3. **Map 3** — Barrow Lagoon, on the frozen lake\'s east shore\n4. **Treasure** — Inside a cave near Fort Wallace. **3 gold bars ($1,500)**\n\n## Poisonous Trail Treasure\n\n1. **Map 1** — Cairn near Cairn Lake\n2. **Map 2** — Face Rock, in a crevice\n3. **Map 3** — Southeast of Van Horn, on a rock arch\n4. **Treasure** — Cave northeast of Van Horn. **4 gold bars ($2,000)**\n\n> **Total from all treasure hunts:** 9 gold bars = **$4,500**. More than enough to buy anything in the game.'),
    ],
  },

  // --- Hollow Knight: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[6].id, title: 'All Ability Locations', slug: 'ability-locations', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['abilities', 'exploration', 'collectibles'],
    blocks: [
      titleBlock('Movement Abilities & Where to Find Them', { textAlign: 'center' }),
      textBlock('Abilities are gated behind bosses and exploration. Here\'s every movement ability and where to unlock it.\n\n| Ability | Location | Prerequisite |\n|---------|----------|-------------|\n| **Mothwing Cloak** (dash) | Greenpath — defeat Hornet | None |\n| **Mantis Claw** (wall jump) | Mantis Village | Dash |\n| **Crystal Heart** (super dash) | Crystal Peak | Mantis Claw |\n| **Isma\'s Tear** (acid swim) | Royal Waterways | Crystal Heart or Mantis Claw |\n| **Monarch Wings** (double jump) | Ancient Basin — defeat Broken Vessel | Crystal Heart |\n| **Shade Cloak** (shadow dash) | Abyss | Monarch Wings |\n| **Dream Nail** | Resting Grounds | Talk to Seer |\n\n## Recommended Order\n\n1. Dash → 2. Wall Jump → 3. Crystal Heart → 4. Isma\'s Tear → 5. Double Jump → 6. Shade Cloak\n\nThis order ensures you can access each area without excessive backtracking.\n\n> **Secret:** The Shade Cloak lets you pass through shadow barriers, unlocking the path to the true final boss.'),
    ],
  },
  // --- Hollow Knight: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[6].id, title: 'True Ending Guide', slug: 'true-ending', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['endings', 'walkthrough', 'bosses'],
    blocks: [
      titleBlock('How to Get the True Ending', { textAlign: 'center' }),
      textBlock('Hollow Knight has multiple endings. The "true" ending (Dream No More) requires specific preparation.\n\n## Requirements\n\n1. **Collect the two halves of the Kingsoul charm:**\n   - White Fragment (Queen\'s Gardens) — from the White Lady\n   - White Fragment (Palace Grounds) — from the Kingsmould corpse after completing the White Palace\n\n2. **Enter the Abyss** with the Kingsoul equipped → transforms into **Void Heart**\n\n3. **Collect 1,800 Essence** and awaken the Dream Nail\n\n4. **Dream Nail the Hollow Knight** during the final fight (when Hornet holds them down)\n\n## The White Palace\n\nThe White Palace is a brutal platforming challenge. Tips:\n\n- Equip **Hiveblood** (auto-heal) + **Grubsong** (soul on damage) + **Deep Focus**\n- The **Path of Pain** is hidden here — it\'s optional but gives unique lore\n- Use the Shade Cloak to dash through saw blades\n- It takes most players 30-60 minutes. Be patient.\n\n## Final Boss: Radiance\n\nThe true final boss. Key strategies:\n\n1. Use **Shaman Stone** + **Abyss Shriek** (upgraded Howling Wraiths) — it\'s the highest DPS spell\n2. Stay on the platforms during the ascending phase\n3. In the final phase, just keep jumping up — you can\'t die here'),
    ],
  },

  // --- God of War: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[7].id, title: 'Nornir Chest & Collectible Guide', slug: 'nornir-chests-collectibles', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['collectibles', 'exploration', 'puzzles'],
    blocks: [
      titleBlock('Finding Every Nornir Chest', { textAlign: 'center' }),
      textBlock('Nornir Chests are the only way to increase Kratos\'s max health and rage (besides leveling). There are **21 total** across all realms.\n\n## How Nornir Chests Work\n\nEach chest has **3 rune seals** nearby that must be activated:\n\n- **Bell runes** — Hit all 3 bells quickly before the first one resets\n- **Torch runes** — Light all 3 torches (use Blades of Chaos or hit a crystal)\n- **Spinner runes** — Rotate each spinner to match the symbols on the chest\n\n## Rewards\n\n| Chest Type | Reward |\n|-----------|--------|\n| **Idunn Apple** (green) | +1 Health bar segment (3 apples = 1 full upgrade) |\n| **Horn of Blood Mead** (yellow) | +1 Rage bar segment (3 horns = 1 full upgrade) |\n\n## Priority Chests\n\nThese are the easiest to miss:\n\n1. **Wildwoods** — Behind Kratos\'s house, need to backtrack\n2. **Inside the Mountain** — In the elevator shaft, easy to ride past\n3. **Helheim** — Only accessible during specific story missions\n4. **Muspelheim** — Requires completing 3 arena trials first'),
    ],
  },
  // --- God of War: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[7].id, title: 'Valkyrie Boss Guide', slug: 'valkyrie-boss-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['bosses', 'combat', 'endgame'],
    blocks: [
      titleBlock('Defeating Every Valkyrie', { textAlign: 'center' }),
      textBlock('The 8 Valkyries and their queen are the toughest fights in God of War. Here\'s how to beat them all.\n\n## Universal Valkyrie Tips\n\n- **Level 6+ recommended** for regular Valkyries, **Level 8** for the Queen\n- **Equip Sindri\'s armor** for its Realm Shift ability\n- **Keep Resurrection Stone** — buy from the Huldra shop\n- **Learn their tells** — every attack has a visual/audio cue before it lands\n\n## Attack Patterns\n\n| Attack | Tell | Counter |\n|--------|------|--------|\n| **Wing stab** | Wings pull back | Dodge right |\n| **Blinding rush** | Red flash | Block + parry |\n| **Air stomp** | Flies up | Roll away when she drops |\n| **Valhalla slam** | Shouts "Valhalla!" | Dodge at the last second |\n| **Ring projectiles** | Glowing rings | Axe throw to interrupt |\n\n## Sigrun (Valkyrie Queen)\n\nSignrun uses *every* Valkyrie attack. She\'s considered the hardest boss in the game.\n\n1. Be patient — only attack after her combos end\n2. Use **Runic attacks** immediately when available\n3. Have Atreus shoot **Light Arrows** to stun her\n4. Keep at least 1 Resurrection Stone\n5. This fight will take multiple attempts. **Learn, don\'t button mash.**'),
    ],
  },

  // --- Hades: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[8].id, title: 'Boss Strategy Guide', slug: 'boss-strategy', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['bosses', 'combat', 'strategy'],
    blocks: [
      titleBlock('Beating Every Boss', { textAlign: 'center' }),
      textBlock('Each region ends with a boss fight. Here\'s how to handle each one.\n\n## Megaera / Alecto / Tisiphone (Furies)\n\n- Focus the **main fury** — the adds die when she does\n- Dash through Meg\'s flame pillars, not away\n- Alecto\'s rage mode: stay close and circle her\n- Tisiphone: always dodge her grab (green circles)\n\n## Bone Hydra (Asphodel)\n\n- Destroy heads one at a time — don\'t split damage\n- Stay on the center platform when lava rises\n- Use ranged/AoE boons to hit multiple heads\n- **Cast** (bloodstones) lodged in heads deal continuous damage\n\n## Theseus & Asterius (Elysium)\n\n- **Kill Asterius first** — he\'s easier to isolate\n- Use pillars to block Theseus\'s spear throws\n- In phase 2, Theseus calls god powers — dash through them\n- Asterius becomes enraged when alone, but he\'s almost dead by then\n\n## Hades (Final Boss)\n\n- **Phase 1:** Learn his spin attack tell (cape swirl). Punish after his 3-hit combo\n- **Phase 2:** He gains a laser sweep — jump over it or dash through\n- **He has 2 health bars** — don\'t panic when he regenerates\n- **Stubborn Defiance** (Mirror swap) gives you a revive in every room instead of Death Defiance\'s 3 total. Useful if you consistently reach Hades but die there.'),
    ],
  },

  // --- Stardew Valley: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[9].id, title: 'Villager Gift Guide', slug: 'villager-gift-guide', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['social', 'romance', 'tips'],
    blocks: [
      titleBlock('Best Gifts for Every Villager', { textAlign: 'center' }),
      textBlock('Friendship unlocks cutscenes, recipes, and marriage candidates. Here are the **universal loves** and each villager\'s favorites.\n\n## Universal Loved Gifts\n\nThese work for (almost) everyone:\n\n- **Rabbit\'s Foot** — Loved by all except Penny\n- **Prismatic Shard** — Loved by all except Haley\n- **Golden Pumpkin** — Loved by everyone\n- **Pearl** — Loved by everyone\n- **Magic Rock Candy** — Loved by everyone\n\n## Marriage Candidates\n\n| Villager | Best Gifts | Birthday |\n|----------|-----------|----------|\n| **Abigail** | Amethyst, Pumpkin | Fall 13 |\n| **Emily** | Cloth, Jade, Wool | Spring 27 |\n| **Haley** | Sunflower, Coconut | Spring 14 |\n| **Leah** | Salad, Goat Cheese, Wine | Winter 23 |\n| **Maru** | Diamond, Strawberry | Summer 10 |\n| **Penny** | Melon, Poppy, Tom Kha Soup | Fall 2 |\n| **Alex** | Complete Breakfast | Summer 13 |\n| **Elliott** | Pomegranate, Duck Feather | Fall 5 |\n| **Harvey** | Coffee, Pickles, Wine | Winter 14 |\n| **Sam** | Pizza, Cactus Fruit | Summer 17 |\n| **Sebastian** | Frozen Tear, Pumpkin Soup | Winter 10 |\n| **Shane** | Pizza, Pepper Poppers, Beer | Spring 20 |\n\n> **Tip:** Give gifts on a villager\'s **birthday** for 8x the friendship points. Mark all birthdays on your calendar.'),
    ],
  },

  // --- Sekiro: Guide 2 ---
  {
    id: generateId(), gameId: seedGames[10].id, title: 'All Gourd Seed & Prayer Bead Locations', slug: 'gourd-seeds-prayer-beads', createdBy: seedAdminId1, author: 'vibetillidie', order: 1, published: true,
    tags: ['collectibles', 'upgrades', 'exploration'],
    blocks: [
      titleBlock('Gourd Seeds & Prayer Beads', { textAlign: 'center' }),
      textBlock('## Gourd Seeds (10 total)\n\nGourd Seeds increase your healing flask charges. Give them to Emma at the Dilapidated Temple.\n\n1. **Ashina Outskirts** — Buy from the Memorial Mob near the first Sculptor\'s Idol\n2. **Ashina Castle** — Behind the pagoda in the courtyard\n3. **Ashina Castle** — Buy from the dungeon Memorial Mob\n4. **Senpou Temple** — Near the first temple building, on a ledge\n5. **Sunken Valley** — Before the Gun Fort, in a cave\n6. **Mibu Village** — Buy from the merchant before the lake\n7. **Ashina Depths** — After the Guardian Ape fight\n8. **Fountainhead Palace** — Near the Great Sakura Sculptor\'s Idol\n9. **Ashina Outskirts (endgame)** — Return after the invasion event\n\n## Prayer Beads (40 total)\n\nCollect 4 Prayer Beads to increase your Vitality and Posture. Sources:\n\n- **Mini-bosses** — Most drop 1 Prayer Bead each (28 total from mini-bosses)\n- **Exploration** — 12 are hidden throughout the world in chests or hard-to-reach areas\n\n> **Missable!** Some Prayer Beads are tied to mini-bosses that disappear during the endgame invasion. Defeat all Ashina Castle mini-bosses before triggering the invasion.'),
    ],
  },
  // --- Sekiro: Guide 3 ---
  {
    id: generateId(), gameId: seedGames[10].id, title: 'All Endings Explained', slug: 'all-endings', createdBy: seedAdminId1, author: 'vibetillidie', order: 2, published: true,
    tags: ['endings', 'story', 'walkthrough'],
    blocks: [
      titleBlock('Sekiro\'s Four Endings', { textAlign: 'center' }),
      textBlock('Sekiro has four endings, determined by choices in the second half of the game.\n\n## 1. Shura Ending (Bad)\n\n**How:** When Owl asks you to betray Kuro on the castle rooftop, **obey the Iron Code**.\n\nYou fight Emma and Isshin as the final bosses. The game ends in Act 3 — you miss ~40% of the content. Only do this on a second playthrough for the achievement.\n\n## 2. Immortal Severance (Normal)\n\n**How:** Side with Kuro against Owl. Complete the game normally.\n\nThe "default" ending. Kuro\'s immortality is severed, Wolf sacrifices himself. Bittersweet.\n\n## 3. Purification (Good)\n\n**How:** After defeating Owl, eavesdrop on Kuro (from behind the room divider), then speak to Emma. Follow her questline:\n\n1. Talk to Emma at the Old Grave\n2. Talk to Emma at the Dilapidated Temple\n3. She gives you **Father\'s Bell Charm** — use it at the Buddha statue\n4. Defeat **Owl (Father)** in the memory\n5. Get the **Aromatic Flower** from the Divine Child\n\nSame final boss, but different cutscene. Wolf dies, but Kuro is freed more completely.\n\n## 4. Return Ending (Best)\n\n**How:** Requires the most work:\n\n1. Get the **Holy Chapter: Infested** from Senpou Temple\n2. Give it to the **Divine Child of Rejuvenation**\n3. Give her **two Serpent Viscera** (one from each Great Serpent encounter)\n4. She gives you the **Frozen Tears**\n5. Give both Frozen Tears and the Dragon Tears to Kuro\n\nWolf lives. He and the Divine Child journey to the West to return the Dragon\'s Heritage. The only ending where Wolf survives.\n\n> **Tip:** You can get endings 2, 3, and 4 in a single playthrough by making a save backup before the final boss.'),
    ],
  },
];

const initialState = {
  admins: [
    {
      id: seedAdminId1,
      username: 'vibetillidie',
      password: 'vibetillidie',
      displayName: 'Vibe Till I Die',
      email: 'vibe@gameguides.gg',
      bio: 'Passionate gamer and guide writer. I live for 100% completions and helping others discover hidden gems in every game I play.',
      profilePicture: 'https://media.licdn.com/dms/image/v2/D4E03AQFM_HH3eWFs_w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1687349818464?e=1774483200&v=beta&t=uNvbsH4wFCxNqDOLHfGyeusS33QddypwtNBene_Vwrc',
    },
  ],
  currentAdmin: null,
  games: seedGames,
  guides: seedGuides,
};

// --- Reducer ---
function appReducer(state, action) {
  switch (action.type) {
    case LOGIN: {
      const { username, password } = action.payload;
      const admin = state.admins.find(
        (a) => a.username === username && a.password === password
      );
      if (!admin) return state;
      return {
        ...state,
        currentAdmin: {
          id: admin.id,
          username: admin.username,
          displayName: admin.displayName || '',
          email: admin.email || '',
          bio: admin.bio || '',
          profilePicture: admin.profilePicture || '',
        },
      };
    }
    case LOGOUT:
      return { ...state, currentAdmin: null };

    case UPDATE_PROFILE: {
      const updates = action.payload;
      const adminId = state.currentAdmin?.id;
      if (!adminId) return state;
      return {
        ...state,
        currentAdmin: { ...state.currentAdmin, ...updates },
        admins: state.admins.map((a) =>
          a.id === adminId ? { ...a, ...updates } : a
        ),
      };
    }

    case ADD_GAME: {
      const game = {
        id: generateId(),
        published: false,
        ...action.payload,
        createdBy: state.currentAdmin?.id ?? null,
      };
      return { ...state, games: [...state.games, game] };
    }
    case UPDATE_GAME: {
      const { id, ...updates } = action.payload;
      return {
        ...state,
        games: state.games.map((g) => (g.id === id ? { ...g, ...updates } : g)),
      };
    }
    case DELETE_GAME: {
      const gameId = action.payload;
      return {
        ...state,
        games: state.games.filter((g) => g.id !== gameId),
        guides: state.guides.filter((g) => g.gameId !== gameId),
      };
    }
    case TOGGLE_GAME_PUBLISHED: {
      const gameId = action.payload;
      return {
        ...state,
        games: state.games.map((g) =>
          g.id === gameId ? { ...g, published: !g.published } : g
        ),
      };
    }

    case ADD_GUIDE: {
      const guide = {
        id: generateId(),
        published: false,
        ...action.payload,
        blocks: action.payload.blocks ?? [],
        createdBy: state.currentAdmin?.id ?? null,
        order: action.payload.order ?? state.guides.filter((g) => g.gameId === action.payload.gameId).length,
      };
      return { ...state, guides: [...state.guides, guide] };
    }
    case UPDATE_GUIDE: {
      const { id, ...updates } = action.payload;
      return {
        ...state,
        guides: state.guides.map((g) =>
          g.id === id ? { ...g, ...updates } : g
        ),
      };
    }
    case DELETE_GUIDE: {
      const guideId = action.payload;
      return {
        ...state,
        guides: state.guides.filter((g) => g.id !== guideId),
      };
    }
    case TOGGLE_GUIDE_PUBLISHED: {
      const guideId = action.payload;
      return {
        ...state,
        guides: state.guides.map((g) =>
          g.id === guideId ? { ...g, published: !g.published } : g
        ),
      };
    }
    default:
      return state;
  }
}

// --- Context ---
const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}

// --- Export action creators (dispatch these from components) ---
export const actions = {
  login: (username, password) => ({ type: LOGIN, payload: { username, password } }),
  logout: () => ({ type: LOGOUT }),
  updateProfile: (updates) => ({ type: UPDATE_PROFILE, payload: updates }),
  addGame: (payload) => ({ type: ADD_GAME, payload }),
  updateGame: (id, updates) => ({ type: UPDATE_GAME, payload: { id, ...updates } }),
  deleteGame: (id) => ({ type: DELETE_GAME, payload: id }),
  toggleGamePublished: (id) => ({ type: TOGGLE_GAME_PUBLISHED, payload: id }),
  addGuide: (payload) => ({ type: ADD_GUIDE, payload }),
  updateGuide: (id, updates) => ({ type: UPDATE_GUIDE, payload: { id, ...updates } }),
  deleteGuide: (id) => ({ type: DELETE_GUIDE, payload: id }),
  toggleGuidePublished: (id) => ({ type: TOGGLE_GUIDE_PUBLISHED, payload: id }),
};
