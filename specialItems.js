"use strict";

/*
 * Items are stored as objects: { id, names, type, source } (+ armies for shared items).
 * The per-type / per-army exports at the bottom are derived from these lists.
 */

// Arcane Compendium: common items (source "common")
const itemsCommon = [
    { "id": "vorpalBinding", "names": ["Vorpal Binding"], "type": "weapon", "source": "common" },
    { "id": "kingSlayer", "names": ["King Slayer"], "type": "weapon", "source": "common" },
    { "id": "touchOfGreatness", "names": ["Touch of Greatness"], "type": "weapon", "source": "common" },
    { "id": "giantSlayer", "names": ["Giant Slayer"], "type": "weapon", "source": "common" },
    { "id": "destinysCall", "names": ["Destiny's Call"], "type": "armour", "source": "common" },
    { "id": "basaltInfusion", "names": ["Basalt Infusion"], "type": "armour", "source": "common" },
    { "id": "wardingOfUnity", "names": ["Warding of Unity"], "type": "armour", "source": "common" },
    { "id": "wildWarding", "names": ["Wild Warding"], "type": "shield", "source": "common" },
    { "id": "talismanOfShielding", "names": ["Talisman of Shielding"], "type": "artefact", "source": "common" },
    { "id": "talismanOfTheVoid", "names": ["Talisman of the Void"], "type": "artefact", "source": "common" },
    { "id": "crownOfTheWizardKing", "names": ["Crown of the Wizard King"], "type": "artefact", "source": "common" },
    { "id": "mimicCloak", "names": ["Mimic Cloak"], "type": "artefact", "source": "common" },
    { "id": "bindingScroll", "names": ["Binding Scroll"], "type": "potion", "source": "common" },
    { "id": "potionOfPowerPreservation", "names": ["Potion of Power Preservation"], "type": "potion", "source": "common" },
    { "id": "dragonsBrew", "names": ["Dragon's Brew"], "type": "potion", "source": "common" },
    { "id": "potionOfSwiftness", "names": ["Potion of Swiftness"], "type": "potion", "source": "common" },
    { "id": "scrollOfLycanthropy", "names": ["Scroll of Lycanthropy"], "type": "potion", "source": "common" },
    { "id": "stalkersStandard", "names": ["Stalker's Standard"], "type": "banner", "source": "common" },
    { "id": "shelteringStandard", "names": ["Sheltering Standard"], "type": "banner", "source": "common" },
    { "id": "flamingStandard", "names": ["Flaming Standard"], "type": "banner", "source": "common" },
    { "id": "aetherIcon", "names": ["Aether Icon"], "type": "banner", "source": "common" },
];

// Arcane Compendium: shared items (source "shared", with the armies that have access)
const itemsShared = [
    { "id": "eldritchInscriptions", "names": ["Eldritch Inscriptions"], "type": "weapon", "source": "shared", "armies": ["he", "ok", "ong", "sa", "se", "vc", "vs"] },
    { "id": "herosHeart", "names": ["Hero's Heart"], "type": "weapon", "source": "shared", "armies": ["bh", "de", "eos", "id", "koe", "ok", "ud", "wdg"] },
    { "id": "shieldBreaker", "names": ["Shield Breaker"], "type": "weapon", "source": "shared", "armies": ["de", "id", "koe", "ok", "ong", "sa", "wdg"] },
    { "id": "supernaturalDexterity", "names": ["Supernatural Dexterity"], "type": "weapon", "source": "shared", "armies": ["bh", "de", "he", "se", "vc", "wdg"] },
    { "id": "deathCheater", "names": ["Death Cheater"], "type": "armour", "source": "shared", "armies": ["bh", "de", "ok", "ong", "sa", "vc", "vs", "wdg"] },
    { "id": "ghostlyGuard", "names": ["Ghostly Guard"], "type": "armour", "source": "shared", "armies": ["eos", "he", "id", "koe", "sa", "se", "ud", "vc"] },
    { "id": "duskForged", "names": ["Dusk Forged"], "type": "shield", "source": "shared", "armies": ["eos", "he", "id", "koe", "sa", "vc", "wdg"] },
    { "id": "sigilOfProtection", "names": ["Sigil of Protection"], "type": "shield", "source": "shared", "armies": ["eos", "he", "id", "koe", "wdg"] },
    { "id": "scrollOfAFlexibleMind", "names": ["Scroll of a Flexible Mind", "Scroll of a Free Mind", "Essence of a Free Mind"], "type": "potion", "source": "shared", "armies": ["eos", "he", "id", "sa", "se", "ud", "vc"] },
    { "id": "maskOfMindlessViolence", "names": ["Mask of Mindless Violence"], "type": "artefact", "source": "shared", "armies": ["bh", "de", "ong", "sa", "vc", "wdg"] },
    { "id": "obsidianRock", "names": ["Obsidian Rock"], "type": "artefact", "source": "shared", "armies": ["he", "id", "sa", "se", "ud", "vc", "vs"] },
    { "id": "rodOfBattle", "names": ["Rod of Battle"], "type": "artefact", "source": "shared", "armies": ["he", "ok", "se", "vc", "vs", "wdg"] },
    { "id": "potionOfHealing", "names": ["Potion of Healing"], "type": "potion", "source": "shared", "armies": ["bh", "de", "koe", "ok", "ong", "se", "vs"] },
    { "id": "scrollOfDraining", "names": ["Scroll of Draining"], "type": "potion", "source": "shared", "armies": ["eos", "koe", "ok", "ong", "se", "ud"] },
    { "id": "scrollOfPower", "names": ["Scroll of Power"], "type": "potion", "source": "shared", "armies": ["bh", "de", "eos", "he", "ok", "sa", "ud", "vs"] },
    { "id": "spellScroll", "names": ["Spell Scroll"], "type": "potion", "source": "shared", "armies": ["bh", "de", "eos", "id", "ong", "se", "ud", "vs", "wdg"] },
    { "id": "bannerOfCourage", "names": ["Banner of Courage"], "type": "banner", "source": "shared", "armies": ["bh", "de", "id", "koe", "ok", "ong", "vs"] },
    { "id": "bannerOfSpeed", "names": ["Banner of Speed"], "type": "banner", "source": "shared", "armies": ["bh", "de", "koe", "ok", "ong", "ud", "vc", "vs", "wdg"] },
    { "id": "distortionEmblem", "names": ["Distortion Emblem"], "type": "banner", "source": "shared", "armies": ["bh", "eos", "he", "koe", "ong", "ud", "vs"] },
    { "id": "rendingBanner", "names": ["Rending Banner"], "type": "banner", "source": "shared", "armies": ["eos", "id", "sa", "se"] },
];

// BH
const itemsBH = [
    { "id": "hawthorneCurse", "names": ["Hawthorne Curse"], "type": "weapon", "source": "bh" },
    { "id": "ancestralCarvings", "names": ["Ancestral Carvings"], "type": "weapon", "source": "bh" },
    { "id": "fatalFolly", "names": ["Fatal Folly"], "type": "weapon", "source": "bh" },
    { "id": "twinHungers", "names": ["Twin Hungers"], "type": "weapon", "source": "bh" },
    { "id": "aaghorsAffliction", "names": ["Aaghor's Affliction"], "type": "armour", "source": "bh" },
    { "id": "trickstersCunning", "names": ["Trickster's Cunning"], "type": "armour", "source": "bh" },
    { "id": "wildForm", "names": ["Wild Form"], "type": "armour", "source": "bh" },
    { "id": "obscuringFog", "names": ["Obscuring Fog"], "type": "shield", "source": "bh" },
    { "id": "spiritCallersCharm", "names": ["Spirit Caller's Charm"], "type": "artefact", "source": "bh" },
    { "id": "pillagerIcon", "names": ["Pillager Icon"], "type": "artefact", "source": "bh" },
    { "id": "crownOfMadness", "names": ["Crown of Madness"], "type": "artefact", "source": "bh" },
    { "id": "hornOfBragh", "names": ["Horn of Bragh"], "type": "artefact", "source": "bh" },
    { "id": "rainAugurBrew", "names": ["Rain Augur Brew"], "type": "potion", "source": "bh" },
    { "id": "seedOfTheDarkForest", "names": ["Seed of the Dark Forest"], "type": "potion", "source": "bh" },
    { "id": "bannerOfTheWildHerd", "names": ["Banner of the Wild Herd"], "type": "banner", "source": "bh" },
];

// DE
const itemsDE = [
    { "id": "masteryOfSlaughter", "names": ["Mastery of Slaughter"], "type": "weapon", "source": "de" },
    { "id": "heightOfHubris", "names": ["Height of Hubris"], "type": "weapon", "source": "de" },
    { "id": "laceratingTouch", "names": ["Lacerating Touch"], "type": "weapon", "source": "de" },
    { "id": "huntersMark", "names": ["Hunter's Mark"], "type": "weapon", "source": "de" },
    { "id": "prideOfGarDaecos", "names": ["Pride of Gar Daecos"], "type": "weapon", "source": "de" },
    { "id": "sealOfTheRepublic", "names": ["Seal of the Republic"], "type": "armour", "source": "de" },
    { "id": "ceinransScales", "names": ["Ceinran's Scales"], "type": "artefact", "source": "de" },
    { "id": "moithirsMirror", "names": ["Moithir's Mirror"], "type": "artefact", "source": "de" },
    { "id": "ringOfTheObsidianThrones", "names": ["Ring of the Obsidian Thrones", "Ring of Obsidian Thrones"], "type": "artefact", "source": "de" },
    { "id": "beastmastersVial", "names": ["Beastmaster's Vial"], "type": "potion", "source": "de" },
    { "id": "caedhrensPennon", "names": ["Caedhren's Pennon"], "type": "banner", "source": "de" },
    { "id": "bannerOfUrlain", "names": ["Banner of Urlain"], "type": "banner", "source": "de" },
    { "id": "eyeOfTheGorgon", "names": ["Eye of the Gorgon"], "type": "banner", "source": "de" },
];

// DH
const itemsDH = [
    { "id": "runeOfDestruction", "names": ["Rune of Destruction"], "type": "weapon", "source": "dh" },
    { "id": "runeOfSmashing", "names": ["Rune of Smashing"], "type": "weapon", "source": "dh" },
    { "id": "runeOfQuickening", "names": ["Rune of Quickening"], "type": "weapon", "source": "dh" },
    { "id": "runeOfMight", "names": ["Rune of Might"], "type": "weapon", "source": "dh" },
    { "id": "runeOfPenetration", "names": ["Rune of Penetration"], "type": "weapon", "source": "dh" },
    { "id": "runeOfAnger", "names": ["Rune of Anger"], "type": "weapon", "source": "dh" },
    { "id": "runeOfPrecision", "names": ["Rune of Precision"], "type": "weapon", "source": "dh" },
    { "id": "runeOfLightning", "names": ["Rune of Lightning"], "type": "weapon", "source": "dh" },
    { "id": "runeOfFire", "names": ["Rune of Fire"], "type": "weapon", "source": "dh" },
    { "id": "runeOfReturning", "names": ["Rune of Returning"], "type": "weapon", "source": "dh" },
    { "id": "runeOfSteel", "names": ["Rune of Steel"], "type": "armour", "source": "dh" },
    { "id": "runeOfResistance", "names": ["Rune of Resistance"], "type": "armour", "source": "dh" },
    { "id": "runeOfIron", "names": ["Rune of Iron"], "type": "armour", "source": "dh" },
    { "id": "runeOfRetribution", "names": ["Rune of Retribution"], "type": "armour", "source": "dh" },
    { "id": "runeOfTheForge", "names": ["Rune of the Forge"], "type": "armour", "source": "dh" },
    { "id": "runeOfDenial", "names": ["Rune of Denial"], "type": "artefact", "source": "dh" },
    { "id": "runeOfDevouring", "names": ["Rune of Devouring"], "type": "artefact", "source": "dh" },
    { "id": "runeOfGrounding", "names": ["Rune of Grounding"], "type": "artefact", "source": "dh" },
    { "id": "runeOfHarnessing", "names": ["Rune of Harnessing"], "type": "artefact", "source": "dh" },
    { "id": "runeOfChanneling", "names": ["Rune of Channeling", "Rune of Channelling"], "type": "artefact", "source": "dh" },
    { "id": "runeOfDragonsBreath", "names": ["Rune of Dragon's Breath"], "type": "artefact", "source": "dh" },
    { "id": "runeOfReadiness", "names": ["Rune of Readiness"], "type": "artefact", "source": "dh" },
    { "id": "runeOfShielding", "names": ["Rune of Shielding"], "type": "artefact", "source": "dh" },
    { "id": "runeOfCourage", "names": ["Rune of Courage"], "type": "artefact", "source": "dh" },
    { "id": "runeOfStorms", "names": ["Rune of Storms"], "type": "artefact", "source": "dh" },
    { "id": "runeOfKinship", "names": ["Rune of Kinship"], "type": "artefact", "source": "dh" },
    { "id": "runeOfMining", "names": ["Rune of Mining"], "type": "artefact", "source": "dh" },
    { "id": "runicStandardOfSwiftness", "names": ["Runic Standard of Swiftness"], "type": "banner", "source": "dh" },
    { "id": "runicStandardOfGrudges", "names": ["Runic Standard of Grudges"], "type": "banner", "source": "dh" },
    { "id": "runicStandardOfWisdom", "names": ["Runic Standard of Wisdom"], "type": "banner", "source": "dh" },
    { "id": "runicStandardOfDismay", "names": ["Runic Standard of Dismay"], "type": "banner", "source": "dh" },
    { "id": "runicStandardOfSteadiness", "names": ["Runic Standard of Steadiness"], "type": "banner", "source": "dh" },
    { "id": "runicStandardOfTheAnvil", "names": ["Runic Standard of the Anvil"], "type": "banner", "source": "dh" },
];

// DL has no items

// EoS
const itemsEOS = [
    { "id": "theLightOfSonnstahl", "names": ["The Light of Sonnstahl"], "type": "weapon", "source": "eos" },
    { "id": "hammerOfWitches", "names": ["Hammer of Witches"], "type": "weapon", "source": "eos" },
    { "id": "deathWarrant", "names": ["Death Warrant"], "type": "weapon", "source": "eos" },
    { "id": "imperialSeal", "names": ["Imperial Seal"], "type": "armour", "source": "eos" },
    { "id": "blacksteel", "names": ["Blacksteel", "Black Steel"], "type": "armour", "source": "eos" },
    { "id": "witchfireGuard", "names": ["Witchfire Guard"], "type": "shield", "source": "eos" },
    { "id": "shieldOfVolund", "names": ["Shield of Volund"], "type": "shield", "source": "eos" },
    { "id": "locketOfSunna", "names": ["Locket of Sunna"], "type": "artefact", "source": "eos" },
    { "id": "winterCloak", "names": ["Winter Cloak"], "type": "artefact", "source": "eos" },
    { "id": "exemplarsFlame", "names": ["Exemplar's Flame"], "type": "artefact", "source": "eos" },
    { "id": "ullorsHorn", "names": ["Ullor's Horn"], "type": "artefact", "source": "eos" },
    { "id": "scrollOfConquest", "names": ["Scroll of Conquest"], "type": "potion", "source": "eos" },
    { "id": "warCollegeBanner", "names": ["War College Banner"], "type": "banner", "source": "eos" },
    { "id": "bannerOfUnity", "names": ["Banner of Unity"], "type": "banner", "source": "eos" },
    { "id": "marksmansPennant", "names": ["Marksman's Pennant"], "type": "banner", "source": "eos" },
];

// HE
const itemsHE = [
    { "id": "sliverOfTheBlazingDawn", "names": ["Sliver of the Blazing Dawn"], "type": "weapon", "source": "he" },
    { "id": "novaFlare", "names": ["Nova Flare"], "type": "weapon", "source": "he" },
    { "id": "cadaronsHeartwood", "names": ["Cadaron's Heartwood", "Cadaron’s Heartwood"], "type": "weapon", "source": "he" },
    { "id": "elementalBlade", "names": ["Elemental Blade"], "type": "weapon", "source": "he" },
    { "id": "starMetalAlloy", "names": ["Star Metal Alloy"], "type": "armour", "source": "he" },
    { "id": "gleamingRobe", "names": ["Gleaming Robe"], "type": "armour", "source": "he" },
    { "id": "protectionOfDorac", "names": ["Protection of Dorac"], "type": "armour", "source": "he" },
    { "id": "daemonsBane", "names": ["Daemon's Bane"], "type": "armour", "source": "he" },
    { "id": "diademOfProtection", "names": ["Diadem of Protection"], "type": "artefact", "source": "he" },
    { "id": "amethystCrystal", "names": ["Amethyst Crystal"], "type": "artefact", "source": "he" },
    { "id": "bookOfMeladys", "names": ["Book of Meladys"], "type": "artefact", "source": "he" },
    { "id": "scrollOfThePearlThrone", "names": ["Scroll of the Pearl Throne"], "type": "potion", "source": "he" },
    { "id": "warBannerOfRyma", "names": ["War Banner of Rymâ", "War Banner of Ryma"], "type": "banner", "source": "he" },
    { "id": "navigatorsBanner", "names": ["Navigator's Banner", "Navigators Banner"], "type": "banner", "source": "he" },
    { "id": "bannerOfBecalming", "names": ["Banner of Becalming"], "type": "banner", "source": "he" },
];

// ID
const itemsID = [
    { "id": "onyxCore", "names": ["Onyx Core"], "type": "weapon", "source": "id" },
    { "id": "flameOfTheEast", "names": ["Flame of the East"], "type": "weapon", "source": "id" },
    { "id": "eyeOfTheBull", "names": ["Eye of the Bull"], "type": "weapon", "source": "id" },
    { "id": "blazeOfProtection", "names": ["Blaze of Protection"], "type": "armour", "source": "id" },
    { "id": "kadimBinding", "names": ["Kadim Binding"], "type": "shield", "source": "id" },
    { "id": "breathOfTheBrassBull", "names": ["Breath of the Brass Bull"], "type": "artefact", "source": "id" },
    { "id": "ringOfDesiccation", "names": ["Ring of Desiccation"], "type": "artefact", "source": "id" },
    { "id": "tabletOfVezodinezh", "names": ["Tablet of Vezodinezh"], "type": "artefact", "source": "id" },
    { "id": "maskOfAges", "names": ["Mask of Ages"], "type": "artefact", "source": "id" },
    { "id": "goldenIdolOfShamut", "names": ["Golden Idol of Shamut"], "type": "artefact", "source": "id" },
    { "id": "tabletOfZalamanTekash", "names": ["Tablet of Zalaman Tekash"], "type": "potion", "source": "id" },
    { "id": "lugarsDice", "names": ["Lugar's Dice"], "type": "artefact", "source": "id" },
    { "id": "bannerOfShamut", "names": ["Banner of Shamut"], "type": "banner", "source": "id" },
    { "id": "bannerOfTheTwiceBranded", "names": ["Banner of the Twice-Branded", "Banner of the Twice Branded"], "type": "banner", "source": "id" },
];

// KoE
const itemsKOE = [
    { "id": "divineJudgement", "names": ["Divine Judgement"], "type": "weapon", "source": "koe" },
    { "id": "tristansResolve", "names": ["Tristan's Resolve"], "type": "weapon", "source": "koe" },
    { "id": "mortalReminder", "names": ["Mortal Reminder"], "type": "weapon", "source": "koe" },
    { "id": "uthersMettle", "names": ["Uther's Mettle"], "type": "weapon", "source": "koe" },
    { "id": "prayerEtched", "names": ["Prayer Etched", "Prayer-Etched"], "type": "armour", "source": "koe" },
    { "id": "percivalsPanoply", "names": ["Percival's Panoply"], "type": "armour", "source": "koe" },
    { "id": "fortressOfFaith", "names": ["Fortress of Faith"], "type": "shield", "source": "koe" },
    { "id": "sacredChalice", "names": ["Sacred Chalice"], "type": "artefact", "source": "koe" },
    { "id": "blackKnightsTonic", "names": ["Black Knight's Tonic"], "type": "potion", "source": "koe" },
    { "id": "relicShroud", "names": ["Relic Shroud"], "type": "banner", "source": "koe" },
    { "id": "oriflamme", "names": ["Oriflamme"], "type": "banner", "source": "koe" },
    { "id": "bannerOfRoland", "names": ["Banner of Roland"], "type": "banner", "source": "koe" },
    { "id": "castellansCrest", "names": ["Castellan's Crest"], "type": "banner", "source": "koe" },
    { "id": "ladysFavour", "names": ["Lady's Favour"], "type": "banner", "source": "koe" },
];

// OK
const itemsOK = [
    { "id": "khagadaisLegacy", "names": ["Khagadai's Legacy"], "type": "weapon", "source": "ok" },
    { "id": "vipersCurse", "names": ["Viper's Curse"], "type": "weapon", "source": "ok" },
    { "id": "ritualBloodletter", "names": ["Ritual Bloodletter"], "type": "weapon", "source": "ok" },
    { "id": "heartRipper", "names": ["Heart-Ripper"], "type": "weapon", "source": "ok" },
    { "id": "wrestlersBelt", "names": ["Wrestler's Belt"], "type": "armour", "source": "ok" },
    { "id": "mammothHideCloak", "names": ["Mammoth-Hide Cloak"], "type": "armour", "source": "ok" },
    { "id": "aurochsResilience", "names": ["Aurochs Resilience"], "type": "armour", "source": "ok" },
    { "id": "lygursTongue", "names": ["Lygur's Tongue"], "type": "artefact", "source": "ok" },
    { "id": "yetiFurs", "names": ["Yeti Furs"], "type": "artefact", "source": "ok" },
    { "id": "rampagersChain", "names": ["Rampager's Chain"], "type": "artefact", "source": "ok" },
    { "id": "bannerOfTheGyengget", "names": ["Banner of the Gyengget"], "type": "banner", "source": "ok" },
    { "id": "pennantOfTheGreatGrassSky", "names": ["Pennant of the Great Grass Sky"], "type": "banner", "source": "ok" },
    { "id": "skullOfQenghet", "names": ["Skull of Qenghet"], "type": "banner", "source": "ok" },
];

// OnG
const itemsONG = [
    { "id": "omenOfTheApocalypse", "names": ["Omen of the Apocalypse"], "type": "weapon", "source": "ong" },
    { "id": "attackGnasher", "names": ["Attack Gnasher"], "type": "weapon", "source": "ong" },
    { "id": "tazreksGuard", "names": ["Tazrek's Guard"], "type": "armour", "source": "ong" },
    { "id": "skullFetish", "names": ["Skull Fetish"], "type": "artefact", "source": "ong" },
    { "id": "monsterMunch", "names": ["Monster Munch"], "type": "artefact", "source": "ong" },
    { "id": "panOfProtectionPinchin", "names": ["Pan of Protection Pinchin'"], "type": "artefact", "source": "ong" },
    { "id": "trollHide", "names": ["Troll Hide"], "type": "artefact", "source": "ong" },
    { "id": "moonShrooms", "names": ["Moon Shrooms"], "type": "potion", "source": "ong" },
    { "id": "gnasherBait", "names": ["Gnasher Bait"], "type": "potion", "source": "ong" },
    { "id": "gogaCauldron", "names": ["Goga Cauldron"], "type": "banner", "source": "ong" },
];

// SA
const itemsSA = [
    { "id": "gloryOfTheDawnAge", "names": ["Glory of the Dawn Age"], "type": "weapon", "source": "sa" },
    { "id": "alchemicalArrows", "names": ["Alchemical Arrows"], "type": "weapon", "source": "sa" },
    { "id": "serpentsNestCharm", "names": ["Serpent's Nest Charm"], "type": "weapon", "source": "sa" },
    { "id": "vitalEssence", "names": ["Vital Essence"], "type": "armour", "source": "sa" },
    { "id": "ancientPlaque", "names": ["Ancient Plaque"], "type": "artefact", "source": "sa" },
    { "id": "imbuedJade", "names": ["Imbued Jade"], "type": "artefact", "source": "sa" },
    { "id": "starfallLodestone", "names": ["Starfall Lodestone"], "type": "artefact", "source": "sa" },
    { "id": "carvedTablet", "names": ["Carved Tablet"], "type": "artefact", "source": "sa" },
    { "id": "stampedeResonatorTotem", "names": ["Stampede Resonator Totem"], "type": "banner", "source": "sa" },
    { "id": "teAupouriSmokestone", "names": ["Te Aupouri Smokestone"], "type": "potion", "source": "sa" },
    { "id": "koruStone", "names": ["Koru Stone"], "type": "banner", "source": "sa" },
    { "id": "obeliskOfCollaboration", "names": ["Obelisk of Collaboration"], "type": "banner", "source": "sa" },
];

// SE
const itemsSE = [
    { "id": "boughOfWyscan", "names": ["Bough Of Wyscan", "Bough of Wyscan"], "type": "weapon", "source": "se" },
    { "id": "huntersHonour", "names": ["Hunter's Honour"], "type": "weapon", "source": "se" },
    { "id": "oakenMight", "names": ["Oaken Might"], "type": "weapon", "source": "se" },
    { "id": "spiritOfTheWhirlwind", "names": ["Spirit of the Whirlwind"], "type": "weapon", "source": "se" },
    { "id": "spiritArrows", "names": ["Spirit Arrows"], "type": "weapon", "source": "se" },
    { "id": "shieldingBark", "names": ["Shielding Bark"], "type": "armour", "source": "se" },
    { "id": "hailShot", "names": ["Hail Shot"], "type": "artefact", "source": "se" },
    { "id": "mistWalkersMirror", "names": ["Mist Walker's Mirror"], "type": "artefact", "source": "se" },
    { "id": "hornOfTheWildHunt", "names": ["Horn of the Wild Hunt"], "type": "artefact", "source": "se" },
    { "id": "glyphOfAmryl", "names": ["Glyph of Amryl"], "type": "artefact", "source": "se" },
    { "id": "sacredSeeds", "names": ["Sacred Seeds"], "type": "potion", "source": "se" },
    { "id": "songOfCenyrn", "names": ["Song of Cenyrn"], "type": "potion", "source": "se" },
    { "id": "bannerOfDeception", "names": ["Banner of Deception"], "type": "banner", "source": "se" },
    { "id": "predatorPennant", "names": ["Predator Pennant"], "type": "banner", "source": "se" },
    { "id": "bannerOfSilentMist", "names": ["Banner of Silent Mist"], "type": "banner", "source": "se" },
];

// UD
const itemsUD = [
    { "id": "godslayer", "names": ["Godslayer"], "type": "weapon", "source": "ud" },
    { "id": "scourgeOfKings", "names": ["Scourge of Kings"], "type": "weapon", "source": "ud" },
    { "id": "jackalsBlessing", "names": ["Jackal's Blessing"], "type": "armour", "source": "ud" },
    { "id": "sandstormCloak", "names": ["Sandstorm Cloak"], "type": "armour", "source": "ud" },
    { "id": "sunsEmbrace", "names": ["Sun's Embrace"], "type": "shield", "source": "ud" },
    { "id": "sacredHourglass", "names": ["Sacred Hourglass"], "type": "artefact", "source": "ud" },
    { "id": "crownOfThePharaohs", "names": ["Crown of the Pharaohs"], "type": "artefact", "source": "ud" },
    { "id": "deathMaskOfTeput", "names": ["Death Mask of Teput"], "type": "artefact", "source": "ud" },
    { "id": "bookOfTheDead", "names": ["Book of the Dead"], "type": "artefact", "source": "ud" },
    { "id": "kherpSceptre", "names": ["Kherp Sceptre"], "type": "artefact", "source": "ud" },
    { "id": "blessedWrappings", "names": ["Blessed Wrappings"], "type": "artefact", "source": "ud" },
    { "id": "scrollOfDesiccation", "names": ["Scroll of Desiccation"], "type": "potion", "source": "ud" },
    { "id": "bannerOfTheGoldenLegion", "names": ["Banner of the Golden Legion"], "type": "banner", "source": "ud" },
    { "id": "sigilOfTheClosedGates", "names": ["Sigil of the Closed Gates"], "type": "banner", "source": "ud" },
    { "id": "bannerOfTheEntombed", "names": ["Banner of the Entombed"], "type": "banner", "source": "ud" },
];

// VC
const itemsVC = [
    { "id": "reapersHarvest", "names": ["Reaper's Harvest"], "type": "weapon", "source": "vc" },
    { "id": "trueThirst", "names": ["True Thirst"], "type": "weapon", "source": "vc" },
    { "id": "legendOfTheBlackKing", "names": ["Legend of the Black King"], "type": "armour", "source": "vc" },
    { "id": "necromanticStaff", "names": ["Necromantic Staff"], "type": "artefact", "source": "vc" },
    { "id": "nightsCrown", "names": ["Night's Crown"], "type": "artefact", "source": "vc" },
    { "id": "hypnoticPendant", "names": ["Hypnotic Pendant"], "type": "artefact", "source": "vc" },
    { "id": "eternityGem", "names": ["Eternity Gem"], "type": "artefact", "source": "vc" },
    { "id": "cursedMedallion", "names": ["Cursed Medallion"], "type": "artefact", "source": "vc" },
    { "id": "blackStandardOfZagvozd", "names": ["Black Standard of Zagvozd"], "type": "banner", "source": "vc" },
    { "id": "bannerOfEldritchMight", "names": ["Banner of Eldritch Might"], "type": "banner", "source": "vc" },
];

// VS
const itemsVS = [
    { "id": "secretsOfTheDoomBlade", "names": ["Secrets of the Doom Blade"], "type": "weapon", "source": "vs" },
    { "id": "stormRocket", "names": ["Storm Rocket"], "type": "weapon", "source": "vs" },
    { "id": "rodentiumBullets", "names": ["Rodentium Bullets"], "type": "weapon", "source": "vs" },
    { "id": "swarmMaster", "names": ["Swarm Master"], "type": "weapon", "source": "vs" },
    { "id": "plagueHermitsBlessing", "names": ["Plague-Hermit's Blessing"], "type": "armour", "source": "vs" },
    { "id": "crownOfHubris", "names": ["Crown of Hubris"], "type": "artefact", "source": "vs" },
    { "id": "sceptreOfTheUsurper", "names": ["Scepter of the Usurper", "Sceptre of the Usurper"], "type": "artefact", "source": "vs" },
    { "id": "darkstoneDetonator", "names": ["Darkstone Detonator"], "type": "artefact", "source": "vs" },
    { "id": "tomeOfTheRatking", "names": ["Tome of the Ratking"], "type": "artefact", "source": "vs" },
    { "id": "tarinasLyre", "names": ["Tarina's Lyre"], "type": "artefact", "source": "vs" },
    { "id": "favanitePowder", "names": ["Favanite Powder"], "type": "potion", "source": "vs" },
    { "id": "potionOfRatForm", "names": ["Potion of Rat Form"], "type": "potion", "source": "vs" },
    { "id": "sacredAquila", "names": ["Sacred Aquila"], "type": "banner", "source": "vs" },
    { "id": "bellOfTheDeepRoads", "names": ["Bell of the Deep Roads"], "type": "banner", "source": "vs" },
];

// WDG
const itemsWDG = [
    { "id": "burningPortent", "names": ["Burning Portent"], "type": "weapon", "source": "wdg" },
    { "id": "symbolOfSlaughter", "names": ["Symbol of Slaughter"], "type": "weapon", "source": "wdg" },
    { "id": "thriceForged", "names": ["Thrice-Forged"], "type": "armour", "source": "wdg" },
    { "id": "gladiatorsSpirit", "names": ["Gladiator's Spirit"], "type": "armour", "source": "wdg" },
    { "id": "veilgateOrb", "names": ["Veilgate Orb"], "type": "artefact", "source": "wdg" },
    { "id": "darkFamiliar", "names": ["Dark Familiar"], "type": "artefact", "source": "wdg" },
    { "id": "immortalGauntlets", "names": ["Immortal Gauntlets"], "type": "artefact", "source": "wdg" },
    { "id": "lordOfTheDamned", "names": ["Lord of the Damned"], "type": "artefact", "source": "wdg" },
    { "id": "wyrdStone", "names": ["Wyrd Stone"], "type": "potion", "source": "wdg" },
    { "id": "zealotsBanner", "names": ["Zealots' Banner", "Zealot's Banner"], "type": "banner", "source": "wdg" },
    { "id": "iconOfTheInfinite", "names": ["Icon of the Infinite"], "type": "banner", "source": "wdg" },
    { "id": "wastelandTorch", "names": ["Wasteland Torch"], "type": "banner", "source": "wdg" },
];

// All armies, keyed by abbreviation (DL has no items)
const itemsByArmy = {
    "bh": itemsBH,
    "de": itemsDE,
    "dh": itemsDH,
    "dl": [],
    "eos": itemsEOS,
    "he": itemsHE,
    "id": itemsID,
    "koe": itemsKOE,
    "ok": itemsOK,
    "ong": itemsONG,
    "sa": itemsSA,
    "se": itemsSE,
    "ud": itemsUD,
    "vc": itemsVC,
    "vs": itemsVS,
    "wdg": itemsWDG,
};

// Helpers: derive the per-type views from the item lists above
const typeKeys = ["weapon", "armour", "shield", "artefact", "potion", "banner"];
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const ofType = (items, type) => items.filter((item) => item.type === type);
// Groups a list of items by type, e.g. { "Weapon": [...], "Armour": [...], ... }. Every type key is always present.
const groupByType = (items) => Object.fromEntries(typeKeys.map((t) => [capitalize(t), ofType(items, t)]));

// Arcane Compendium
const sharedWeapon = ofType(itemsShared, "weapon");
const sharedArmour = ofType(itemsShared, "armour");
const sharedShield = ofType(itemsShared, "shield");
const sharedArtefact = ofType(itemsShared, "artefact");
const sharedPotion = ofType(itemsShared, "potion");
const sharedBanner = ofType(itemsShared, "banner");

const arcCompAll = itemsCommon.concat(itemsShared);
const arcCompCommon = groupByType(itemsCommon);
const arcCompShared = groupByType(itemsShared);

// Shared items by type; every item carries its "armies" list
const sharedItems = groupByType(itemsShared);

// All items, flat and by type
const allItems = arcCompAll.concat(Object.values(itemsByArmy).flat());
const allWeapon = ofType(allItems, "weapon");
const allArmour = ofType(allItems, "armour");
const allShield = ofType(allItems, "shield");
const allArtefact = ofType(allItems, "artefact");
const allPotion = ofType(allItems, "potion");
const allBanner = ofType(allItems, "banner");

// exports
module.exports = {
    itemsCommon,
    itemsShared,
    itemsByArmy,

    "arcCompAll": arcCompAll,
    "arcCompCommon": arcCompCommon,
    "arcCompShared": arcCompShared,
    "allItems": allItems,
    "sharedItems": sharedItems,
    "bh": groupByType(itemsBH),
    "de": groupByType(itemsDE),
    "dh": groupByType(itemsDH),
    "dl": groupByType(itemsByArmy.dl), // DL doesn't have items. Provide empty lists to prevent "undefined" situations when looping over all armies
    "eos": groupByType(itemsEOS),
    "he": groupByType(itemsHE),
    "id": groupByType(itemsID),
    "koe": groupByType(itemsKOE),
    "ok": groupByType(itemsOK),
    "ong": groupByType(itemsONG),
    "sa": groupByType(itemsSA),
    "se": groupByType(itemsSE),
    "ud": groupByType(itemsUD),
    "vc": groupByType(itemsVC),
    "vs": groupByType(itemsVS),
    "wdg": groupByType(itemsWDG),
    sharedWeapon,
    sharedArmour,
    sharedShield,
    sharedArtefact,
    sharedPotion,
    sharedBanner,
    allWeapon,
    allArmour,
    allShield,
    allArtefact,
    allBanner,
    allPotion
};
