(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // runtime:phaser
  var require_phaser = __commonJS({
    "runtime:phaser"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/scenes/GuideScene.ts
  var import_phaser2 = __toESM(require_phaser());

  // src/data.ts
  var TOTAL_FIGHTS = 27;
  var KICK_HIT_COUNT = 3;
  var KICK_HIT_DAMAGE = 5;
  var KICK_DAMAGE = KICK_HIT_DAMAGE * KICK_HIT_COUNT;
  var HAZARD_DAMAGE = 10;
  var PHANTOM_STORY_INTRO = "MIDNIGHT. Twenty-three women are trapped in a living castle. Break its seals through ginga, mal\xEDcia and the final roda.";
  var KICK_COMBO_STYLES = [
    {
      index: 0,
      code: "B",
      keyHint: "K / Z",
      name: "MEIA-LUA SNAP",
      color: 3718648,
      hex: "#38bdf8",
      stepDurations: [0.155, 0.155, 0.18],
      stepDamages: [4, 4, 4],
      lungeMult: 1.35,
      reachBonus: 6,
      liftPx: 42
    },
    {
      index: 1,
      code: "X",
      keyHint: "L / X",
      name: "RASTEIRA SWEEP",
      color: 3462041,
      hex: "#34d399",
      stepDurations: [0.175, 0.175, 0.2],
      stepDamages: [4, 4, 4],
      lungeMult: 1.25,
      reachBonus: 12,
      liftPx: 0,
      lowSweep: true
    },
    {
      index: 2,
      code: "Y",
      keyHint: "U / C",
      name: "CHIBATA WHIP",
      color: 16007006,
      hex: "#fb7185",
      stepDurations: [0.17, 0.17, 0.2],
      stepDamages: [4, 4, 4],
      lungeMult: 1.72,
      reachBonus: 24,
      liftPx: 28
    },
    {
      index: 3,
      code: "RB",
      keyHint: "O / E",
      name: "MARTELO CRUSHER",
      color: 16436245,
      hex: "#fde047",
      stepDurations: [0.19, 0.19, 0.22],
      stepDamages: [4, 4.5, 5],
      lungeMult: 1.5,
      reachBonus: 16,
      liftPx: 58,
      heavyFinisher: true
    }
  ];
  var JADE_FIGHTER_ID = 1;
  var FROST_FIGHTER_ID = 4;
  var TEAL_FIGHTER_ID = 5;
  var RUBY_FIGHTER_ID = 6;
  var AMBER_FIGHTER_ID = 8;
  var HOLLY_FIGHTER_ID = 9;
  var KEISHA_FIGHTER_ID = 10;
  var HEATHER_FIGHTER_ID = 11;
  var PRISMA_FIGHTER_ID = 12;
  var IVORY_FIGHTER_ID = 13;
  var ANKHARA_FIGHTER_ID = 14;
  var ZELIA_FIGHTER_ID = 16;
  var VELVET_FIGHTER_ID = 17;
  var CORA_FIGHTER_ID = 18;
  var MORRIGAN_FIGHTER_ID = 19;
  var AURELIA_FIGHTER_ID = 20;
  var LYLITH_FIGHTER_ID = 21;
  var VESPERA_FIGHTER_ID = 22;
  var CAMI_FIGHTER_ID = 23;
  var SYLVIE_FIGHTER_ID = 24;
  var BELLE_FIGHTER_ID = 25;
  var ZARA_FIGHTER_ID = 26;
  var SANAA_FIGHTER_ID = 27;
  var HOLLY_STAGE_ID = 13;
  var ANKHARA_STAGE_ID = 14;
  var KEISHA_STAGE_ID = 15;
  var VELVET_STAGE_ID = 16;
  var CORA_STAGE_ID = 17;
  var MORRIGAN_STAGE_ID = 18;
  var AURELIA_STAGE_ID = 19;
  var LYLITH_STAGE_ID = 20;
  var VESPERA_STAGE_ID = 21;
  var CAMI_STAGE_ID = 22;
  var SYLVIE_STAGE_ID = 23;
  var BELLE_STAGE_ID = 24;
  var ZARA_STAGE_ID = 25;
  var SANAA_STAGE_ID = 26;
  var CUSTOM_MOVE_FOLDER_BY_ID = {
    [HEATHER_FIGHTER_ID]: "heather",
    [PRISMA_FIGHTER_ID]: "prisma",
    [ZELIA_FIGHTER_ID]: "zelia",
    [VELVET_FIGHTER_ID]: "velvet",
    [CORA_FIGHTER_ID]: "cora",
    [MORRIGAN_FIGHTER_ID]: "morrigan",
    [AURELIA_FIGHTER_ID]: "aurelia",
    [LYLITH_FIGHTER_ID]: "lylith",
    [VESPERA_FIGHTER_ID]: "vespera",
    [CAMI_FIGHTER_ID]: "cami",
    [SYLVIE_FIGHTER_ID]: "sylvie",
    [BELLE_FIGHTER_ID]: "belle",
    [ZARA_FIGHTER_ID]: "zara",
    [SANAA_FIGHTER_ID]: "sanaa"
  };
  var FIGHTER_HOME_STAGE_ID = {
    [JADE_FIGHTER_ID]: 9,
    [FROST_FIGHTER_ID]: 4,
    [TEAL_FIGHTER_ID]: 7,
    [RUBY_FIGHTER_ID]: 6,
    [AMBER_FIGHTER_ID]: 5,
    [HEATHER_FIGHTER_ID]: 2,
    [PRISMA_FIGHTER_ID]: 10,
    [ZELIA_FIGHTER_ID]: 8,
    [KEISHA_FIGHTER_ID]: KEISHA_STAGE_ID,
    [HOLLY_FIGHTER_ID]: HOLLY_STAGE_ID,
    [IVORY_FIGHTER_ID]: HOLLY_STAGE_ID,
    [ANKHARA_FIGHTER_ID]: ANKHARA_STAGE_ID,
    [VELVET_FIGHTER_ID]: VELVET_STAGE_ID,
    [CORA_FIGHTER_ID]: CORA_STAGE_ID,
    [MORRIGAN_FIGHTER_ID]: MORRIGAN_STAGE_ID,
    [AURELIA_FIGHTER_ID]: AURELIA_STAGE_ID,
    [LYLITH_FIGHTER_ID]: LYLITH_STAGE_ID,
    [VESPERA_FIGHTER_ID]: VESPERA_STAGE_ID,
    [CAMI_FIGHTER_ID]: CAMI_STAGE_ID,
    [SYLVIE_FIGHTER_ID]: SYLVIE_STAGE_ID,
    [BELLE_FIGHTER_ID]: BELLE_STAGE_ID,
    [ZARA_FIGHTER_ID]: ZARA_STAGE_ID,
    [SANAA_FIGHTER_ID]: SANAA_STAGE_ID
  };
  function isSteampunkFighter(fighterId) {
    return fighterId === CORA_FIGHTER_ID || fighterId === AURELIA_FIGHTER_ID || fighterId === VESPERA_FIGHTER_ID;
  }
  function isGothicNewFighter(fighterId) {
    return fighterId === VELVET_FIGHTER_ID || fighterId === MORRIGAN_FIGHTER_ID || fighterId === LYLITH_FIGHTER_ID || fighterId === CAMI_FIGHTER_ID || fighterId === SYLVIE_FIGHTER_ID || fighterId === BELLE_FIGHTER_ID || fighterId === ZARA_FIGHTER_ID || fighterId === SANAA_FIGHTER_ID;
  }
  function isWinterTwin(fighterId) {
    return fighterId === HOLLY_FIGHTER_ID || fighterId === IVORY_FIGHTER_ID;
  }
  function isAnkhara(fighterId) {
    return fighterId === ANKHARA_FIGHTER_ID;
  }
  function isKeisha(fighterId) {
    return fighterId === KEISHA_FIGHTER_ID;
  }
  function isHeather(fighterId) {
    return fighterId === HEATHER_FIGHTER_ID;
  }
  function isPrisma(fighterId) {
    return fighterId === PRISMA_FIGHTER_ID;
  }
  function isZelia(fighterId) {
    return fighterId === ZELIA_FIGHTER_ID;
  }
  function isCustomMoveFighter(fighterId) {
    return fighterId in CUSTOM_MOVE_FOLDER_BY_ID;
  }
  function isRuby(fighterId) {
    return fighterId === RUBY_FIGHTER_ID;
  }
  function isAmber(fighterId) {
    return fighterId === AMBER_FIGHTER_ID;
  }
  function getWinterAtlasPrefix(fighterId) {
    return fighterId === IVORY_FIGHTER_ID ? "ivory" : "holly";
  }
  function getCustomMoveFolder(fighterId) {
    return CUSTOM_MOVE_FOLDER_BY_ID[fighterId] ?? "zelia";
  }
  var KEISHA_CELL_SIZE = 384;
  var KEISHA_ORIGIN_X = 0.5;
  var KEISHA_ORIGIN_Y = 368 / 384;
  var KEISHA_SCALE_FACTOR = 196 / 336;
  var KEISHA_WALK_SCALE = 1;
  var KEISHA_COMBO_SCALE = 1;
  var KEISHA_DODGE_SCALE = 1;
  var DODGE_CELL_SIZE = 256;
  var DODGE_ORIGIN_X = 0.5;
  var DODGE_ORIGIN_Y = 248 / 256;
  var FIGHTER_DODGE_ATLASES = {
    [JADE_FIGHTER_ID]: { textureKey: "fighter_01_dodge", assetPath: "assets/sprites/dodge/fighter_01_dodge.webp" },
    [KEISHA_FIGHTER_ID]: { textureKey: "keisha_dodge", assetPath: "assets/sprites/dodge/keisha_dodge.webp" },
    [FROST_FIGHTER_ID]: { textureKey: "fighter_04_dodge", assetPath: "assets/sprites/dodge/fighter_04_dodge.webp" },
    [TEAL_FIGHTER_ID]: { textureKey: "fighter_05_dodge", assetPath: "assets/sprites/dodge/fighter_05_dodge.webp" },
    [RUBY_FIGHTER_ID]: { textureKey: "fighter_06_dodge", assetPath: "assets/sprites/dodge/fighter_06_dodge.webp" },
    [AMBER_FIGHTER_ID]: { textureKey: "fighter_08_dodge", assetPath: "assets/sprites/dodge/fighter_08_dodge.webp" },
    [HOLLY_FIGHTER_ID]: { textureKey: "holly_dodge", assetPath: "assets/sprites/dodge/holly_dodge.webp" },
    [IVORY_FIGHTER_ID]: { textureKey: "ivory_dodge", assetPath: "assets/sprites/dodge/ivory_dodge.webp" },
    [ANKHARA_FIGHTER_ID]: { textureKey: "ankhara_dodge", assetPath: "assets/sprites/dodge/ankhara_dodge.webp" },
    [HEATHER_FIGHTER_ID]: { textureKey: "heather_dodge", assetPath: "assets/sprites/dodge/heather_dodge.webp" },
    [PRISMA_FIGHTER_ID]: { textureKey: "prisma_dodge", assetPath: "assets/sprites/dodge/prisma_dodge.webp" },
    [ZELIA_FIGHTER_ID]: { textureKey: "zelia_dodge", assetPath: "assets/sprites/dodge/zelia_dodge.webp" },
    [VELVET_FIGHTER_ID]: { textureKey: "velvet_dodge", assetPath: "assets/sprites/dodge/velvet_dodge.webp" },
    [CORA_FIGHTER_ID]: { textureKey: "cora_dodge", assetPath: "assets/sprites/dodge/cora_dodge.webp" },
    [MORRIGAN_FIGHTER_ID]: { textureKey: "morrigan_dodge", assetPath: "assets/sprites/dodge/morrigan_dodge.webp" },
    [AURELIA_FIGHTER_ID]: { textureKey: "aurelia_dodge", assetPath: "assets/sprites/dodge/aurelia_dodge.webp" },
    [LYLITH_FIGHTER_ID]: { textureKey: "lylith_dodge", assetPath: "assets/sprites/dodge/lylith_dodge.webp" },
    [VESPERA_FIGHTER_ID]: { textureKey: "vespera_dodge", assetPath: "assets/sprites/dodge/vespera_dodge.webp" },
    [CAMI_FIGHTER_ID]: { textureKey: "cami_dodge", assetPath: "assets/sprites/dodge/cami_dodge.webp" },
    [SYLVIE_FIGHTER_ID]: { textureKey: "sylvie_dodge", assetPath: "assets/sprites/dodge/sylvie_dodge.webp" },
    [BELLE_FIGHTER_ID]: { textureKey: "belle_dodge", assetPath: "assets/sprites/dodge/belle_dodge.webp" },
    [ZARA_FIGHTER_ID]: { textureKey: "zara_dodge", assetPath: "assets/sprites/dodge/zara_dodge.webp" },
    [SANAA_FIGHTER_ID]: { textureKey: "sanaa_dodge", assetPath: "assets/sprites/dodge/sanaa_dodge.webp" }
  };
  var FIGHTER_DODGE_ATLAS_LIST = Object.values(FIGHTER_DODGE_ATLASES);
  function getDodgeAtlasConfig(fighterId) {
    return FIGHTER_DODGE_ATLASES[fighterId] ?? null;
  }
  var COMBO_CELL_SIZE = 256;
  var COMBO_ORIGIN_X = 0.5;
  var COMBO_ORIGIN_Y = 248 / 256;
  var FIGHTER_COMBO_ATLASES = {
    [JADE_FIGHTER_ID]: { textureKey: "fighter_01_combos", assetPath: "assets/sprites/combos/fighter_01_combos.webp" },
    [KEISHA_FIGHTER_ID]: { textureKey: "keisha_combos", assetPath: "assets/sprites/combos/keisha_combos.webp" },
    [FROST_FIGHTER_ID]: { textureKey: "fighter_04_combos", assetPath: "assets/sprites/combos/fighter_04_combos.webp" },
    [TEAL_FIGHTER_ID]: { textureKey: "fighter_05_combos", assetPath: "assets/sprites/combos/fighter_05_combos.webp" },
    [RUBY_FIGHTER_ID]: { textureKey: "fighter_06_combos", assetPath: "assets/sprites/combos/fighter_06_combos.webp" },
    [AMBER_FIGHTER_ID]: { textureKey: "fighter_08_combos", assetPath: "assets/sprites/combos/fighter_08_combos.webp" },
    [HOLLY_FIGHTER_ID]: { textureKey: "holly_combos", assetPath: "assets/sprites/combos/holly_combos.webp" },
    [IVORY_FIGHTER_ID]: { textureKey: "ivory_combos", assetPath: "assets/sprites/combos/ivory_combos.webp" },
    [ANKHARA_FIGHTER_ID]: { textureKey: "ankhara_combos", assetPath: "assets/sprites/combos/ankhara_combos.webp" },
    [HEATHER_FIGHTER_ID]: { textureKey: "heather_combos", assetPath: "assets/sprites/combos/heather_combos.webp" },
    [PRISMA_FIGHTER_ID]: { textureKey: "prisma_combos", assetPath: "assets/sprites/combos/prisma_combos.webp" },
    [ZELIA_FIGHTER_ID]: { textureKey: "zelia_combos", assetPath: "assets/sprites/combos/zelia_combos.webp" },
    [VELVET_FIGHTER_ID]: { textureKey: "velvet_combos", assetPath: "assets/sprites/combos/velvet_combos.webp" },
    [CORA_FIGHTER_ID]: { textureKey: "cora_combos", assetPath: "assets/sprites/combos/cora_combos.webp" },
    [MORRIGAN_FIGHTER_ID]: { textureKey: "morrigan_combos", assetPath: "assets/sprites/combos/morrigan_combos.webp" },
    [AURELIA_FIGHTER_ID]: { textureKey: "aurelia_combos", assetPath: "assets/sprites/combos/aurelia_combos.webp" },
    [LYLITH_FIGHTER_ID]: { textureKey: "lylith_combos", assetPath: "assets/sprites/combos/lylith_combos.webp" },
    [VESPERA_FIGHTER_ID]: { textureKey: "vespera_combos", assetPath: "assets/sprites/combos/vespera_combos.webp" },
    [CAMI_FIGHTER_ID]: { textureKey: "cami_combos", assetPath: "assets/sprites/combos/cami_combos.webp" },
    [SYLVIE_FIGHTER_ID]: { textureKey: "sylvie_combos", assetPath: "assets/sprites/combos/sylvie_combos.webp" },
    [BELLE_FIGHTER_ID]: { textureKey: "belle_combos", assetPath: "assets/sprites/combos/belle_combos.webp" },
    [ZARA_FIGHTER_ID]: { textureKey: "zara_combos", assetPath: "assets/sprites/combos/zara_combos.webp" },
    [SANAA_FIGHTER_ID]: { textureKey: "sanaa_combos", assetPath: "assets/sprites/combos/sanaa_combos.webp" }
  };
  var FIGHTER_COMBO_ATLAS_LIST = Object.values(FIGHTER_COMBO_ATLASES);
  function getComboAtlasConfig(fighterId) {
    return FIGHTER_COMBO_ATLASES[fighterId] ?? null;
  }
  var WALK_CELL_SIZE = 256;
  var WALK_ORIGIN_X = 0.5;
  var WALK_ORIGIN_Y = 248 / 256;
  var FIGHTER_WALK_ATLASES = {
    [JADE_FIGHTER_ID]: {
      fwdKey: "fighter_01_walk",
      fwdPath: "assets/sprites/fighter_01_walk.webp",
      fwdFrames: 8,
      fwdRowOffset: 0,
      backKey: "fighter_01_walk_back",
      backPath: "assets/sprites/walk/fighter_01_walk_back.webp",
      backFrames: 4,
      backRowOffset: 0
    },
    [KEISHA_FIGHTER_ID]: {
      fwdKey: "keisha_walk",
      fwdPath: "assets/sprites/walk/keisha_walk.webp",
      fwdFrames: 4,
      fwdRowOffset: 0,
      backKey: "keisha_walk",
      backPath: "assets/sprites/walk/keisha_walk.webp",
      backFrames: 4,
      backRowOffset: 4
    },
    [FROST_FIGHTER_ID]: {
      fwdKey: "fighter_04_walk",
      fwdPath: "assets/sprites/fighter_04_walk.webp",
      fwdFrames: 8,
      fwdRowOffset: 0,
      backKey: "fighter_04_walk_back",
      backPath: "assets/sprites/walk/fighter_04_walk_back.webp",
      backFrames: 4,
      backRowOffset: 0
    },
    [TEAL_FIGHTER_ID]: {
      fwdKey: "fighter_05_walk",
      fwdPath: "assets/sprites/fighter_05_walk.webp",
      fwdFrames: 8,
      fwdRowOffset: 0,
      backKey: "fighter_05_walk_back",
      backPath: "assets/sprites/walk/fighter_05_walk_back.webp",
      backFrames: 4,
      backRowOffset: 0
    },
    [RUBY_FIGHTER_ID]: {
      fwdKey: "fighter_06_walk",
      fwdPath: "assets/sprites/fighter_06_walk.webp",
      fwdFrames: 8,
      fwdRowOffset: 0,
      backKey: "fighter_06_walk_back",
      backPath: "assets/sprites/walk/fighter_06_walk_back.webp",
      backFrames: 4,
      backRowOffset: 0
    },
    [AMBER_FIGHTER_ID]: {
      fwdKey: "fighter_08_walk",
      fwdPath: "assets/sprites/fighter_08_walk.webp",
      fwdFrames: 8,
      fwdRowOffset: 0,
      backKey: "fighter_08_walk_back",
      backPath: "assets/sprites/walk/fighter_08_walk_back.webp",
      backFrames: 4,
      backRowOffset: 0
    },
    [HEATHER_FIGHTER_ID]: {
      fwdKey: "heather_walk",
      fwdPath: "assets/sprites/walk/heather_walk.webp",
      fwdFrames: 4,
      fwdRowOffset: 0,
      backKey: "heather_walk",
      backPath: "assets/sprites/walk/heather_walk.webp",
      backFrames: 4,
      backRowOffset: 4
    },
    [PRISMA_FIGHTER_ID]: {
      fwdKey: "prisma_walk",
      fwdPath: "assets/sprites/walk/prisma_walk.webp",
      fwdFrames: 4,
      fwdRowOffset: 0,
      backKey: "prisma_walk",
      backPath: "assets/sprites/walk/prisma_walk.webp",
      backFrames: 4,
      backRowOffset: 4
    },
    [ZELIA_FIGHTER_ID]: {
      fwdKey: "zelia_walk",
      fwdPath: "assets/sprites/walk/zelia_walk.webp",
      fwdFrames: 4,
      fwdRowOffset: 0,
      backKey: "zelia_walk",
      backPath: "assets/sprites/walk/zelia_walk.webp",
      backFrames: 4,
      backRowOffset: 4
    },
    ...Object.fromEntries(
      [
        [VELVET_FIGHTER_ID, "velvet"],
        [CORA_FIGHTER_ID, "cora"],
        [MORRIGAN_FIGHTER_ID, "morrigan"],
        [AURELIA_FIGHTER_ID, "aurelia"],
        [LYLITH_FIGHTER_ID, "lylith"],
        [VESPERA_FIGHTER_ID, "vespera"],
        [CAMI_FIGHTER_ID, "cami"],
        [SYLVIE_FIGHTER_ID, "sylvie"],
        [BELLE_FIGHTER_ID, "belle"],
        [ZARA_FIGHTER_ID, "zara"],
        [SANAA_FIGHTER_ID, "sanaa"]
      ].map(([id, slug]) => [
        id,
        {
          fwdKey: `${slug}_walk`,
          fwdPath: `assets/sprites/walk/${slug}_walk.webp`,
          fwdFrames: 4,
          fwdRowOffset: 0,
          backKey: `${slug}_walk`,
          backPath: `assets/sprites/walk/${slug}_walk.webp`,
          backFrames: 4,
          backRowOffset: 4
        }
      ])
    )
  };
  var FIGHTER_WALK_ATLAS_LIST = Object.values(FIGHTER_WALK_ATLASES);
  function getWalkAtlasConfig(fighterId) {
    return FIGHTER_WALK_ATLASES[fighterId] ?? null;
  }
  var ANKHARA_CELL_SIZE = 512;
  var ANKHARA_ORIGIN_X = 0.5;
  var ANKHARA_ORIGIN_Y = 496 / 512;
  var ANKHARA_SCALE_FACTOR = 212 / 380;
  var ANKHARA_AIR_EYE_LEVEL = 76;
  var ANKHARA_LAUNCH_MS = 90;
  var ANKHARA_SPIN_MS = 160;
  var ANKHARA_LAND_MS = 110;
  var RUBY_KICK_TIMELINE = [
    { frame: 0, durationMs: 13, strikeIndex: -1, airLift: 0 },
    { frame: 1, durationMs: 14, strikeIndex: -1, airLift: 0 },
    { frame: 2, durationMs: 15, strikeIndex: -1, airLift: 0 },
    { frame: 3, durationMs: 15, strikeIndex: -1, airLift: 0 },
    { frame: 4, durationMs: 23, strikeIndex: 0, airLift: 0.25, whoosh: true },
    { frame: 5, durationMs: 23, strikeIndex: 0, airLift: 0.65 },
    { frame: 6, durationMs: 20, strikeIndex: -1, airLift: 0.88 },
    { frame: 7, durationMs: 23, strikeIndex: 1, airLift: 1, whoosh: true },
    { frame: 8, durationMs: 22, strikeIndex: 1, airLift: 1 },
    { frame: 9, durationMs: 20, strikeIndex: -1, airLift: 0.96 },
    { frame: 10, durationMs: 23, strikeIndex: 2, airLift: 0.85, whoosh: true },
    { frame: 11, durationMs: 22, strikeIndex: 2, airLift: 0.68 },
    { frame: 12, durationMs: 19, strikeIndex: -1, airLift: 0.45 },
    { frame: 13, durationMs: 19, strikeIndex: -1, airLift: 0.18 },
    { frame: 14, durationMs: 18, strikeIndex: -1, airLift: 0 },
    { frame: 15, durationMs: 18, strikeIndex: -1, airLift: 0 },
    { frame: 16, durationMs: 17, strikeIndex: -1, airLift: 0 },
    { frame: 17, durationMs: 14, strikeIndex: -1, airLift: 0 }
  ];
  var RUBY_KICK_TOTAL_MS = RUBY_KICK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
  var RUBY_KICK_ARC_PEAK_LOGICAL = 48;
  var RUBY_KICK_REACH = 248;
  function makeSigKick(cfg) {
    return {
      ...cfg,
      totalMs: cfg.timeline.reduce((acc, s) => acc + s.durationMs, 0)
    };
  }
  var SIGNATURE_KICKS = {
    // 1. Jade Viper — Emerald Crescent Axe Kick (13 frames, 256x512)
    [JADE_FIGHTER_ID]: makeSigKick({
      fighterId: JADE_FIGHTER_ID,
      textureKey: "fighter_01_kick",
      assetPath: "assets/sprites/fighter_01_kick.webp",
      cellWidth: 256,
      cellHeight: 512,
      originX: 0.5,
      originY: 0.9922,
      arcPeakLogical: 38,
      reach: 252,
      hitboxTopFrac: 1.18,
      hitboxBottomFrac: 0.64,
      fxKind: "emerald_crescent",
      fxColors: [2278750, 8843180, 16707722],
      timeline: [
        { frame: 0, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 110 },
        { frame: 1, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 165 },
        { frame: 2, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 195 },
        { frame: 3, durationMs: 36, strikeIndex: -1, airLift: 0.36, vx: 255 },
        { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.86, vx: 275, whoosh: true, fxBurst: true },
        { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 1, vx: 255, fxBurst: true },
        { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.68, vx: 245, whoosh: true, fxBurst: true },
        { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.24, vx: 185, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 80 },
        { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 30 },
        { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 12, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 2. Keisha Ellis — Toledo Split-Kick (12 frames, 384x384, grounded handstand/cartwheel split-kick, 3 hits = 15% total!)
    [KEISHA_FIGHTER_ID]: makeSigKick({
      fighterId: KEISHA_FIGHTER_ID,
      textureKey: "keisha_kick",
      assetPath: "assets/sprites/keisha/keisha_kick.webp",
      cellWidth: KEISHA_CELL_SIZE,
      cellHeight: KEISHA_CELL_SIZE,
      originX: KEISHA_ORIGIN_X,
      originY: KEISHA_ORIGIN_Y,
      arcPeakLogical: 0,
      reach: 248,
      hitboxTopFrac: 1.04,
      hitboxBottomFrac: 0.34,
      fxKind: "toledo_gold",
      fxColors: [16436245, 3900150, 16707722],
      timeline: [
        { frame: 0, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 110 },
        { frame: 1, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 180 },
        { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 225 },
        { frame: 3, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 285, whoosh: true, fxBurst: true },
        { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 300, fxBurst: true },
        { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0, vx: 310, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 56, strikeIndex: 1, airLift: 0, vx: 305, fxBurst: true },
        { frame: 7, durationMs: 54, strikeIndex: 2, airLift: 0, vx: 290, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 160 },
        { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 75 },
        { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 25 },
        { frame: 11, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 3. Frost Jacket — Glacial Handspring Kick (14 frames, 256x512)
    [FROST_FIGHTER_ID]: makeSigKick({
      fighterId: FROST_FIGHTER_ID,
      textureKey: "fighter_04_kick",
      assetPath: "assets/sprites/fighter_04_kick.webp",
      cellWidth: 256,
      cellHeight: 512,
      originX: 0.5,
      originY: 0.9922,
      arcPeakLogical: 30,
      reach: 262,
      hitboxTopFrac: 1.18,
      hitboxBottomFrac: 0.64,
      fxKind: "frost_glacial",
      fxColors: [3718648, 12248829, 16777215],
      timeline: [
        { frame: 0, durationMs: 20, strikeIndex: -1, airLift: 0, vx: 120 },
        { frame: 1, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 165 },
        { frame: 2, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 195 },
        { frame: 3, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 215 },
        { frame: 4, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 230 },
        { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 0, vx: 270, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 54, strikeIndex: 1, airLift: 0.45, vx: 325, whoosh: true, fxBurst: true },
        { frame: 7, durationMs: 58, strikeIndex: 2, airLift: 0.65, vx: 340, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 48, strikeIndex: 2, airLift: 0.35, vx: 245, fxBurst: true },
        { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 110 },
        { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 40 },
        { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 12, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 13, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 4. Teal Tempest — 360° Advancing Cyclone Hook Kick (14 frames, 256x256)
    [TEAL_FIGHTER_ID]: makeSigKick({
      fighterId: TEAL_FIGHTER_ID,
      textureKey: "fighter_05_kick",
      assetPath: "assets/sprites/fighter_05_kick.webp",
      cellWidth: 256,
      cellHeight: 256,
      originX: 0.5,
      originY: 0.9844,
      arcPeakLogical: 26,
      reach: 256,
      hitboxTopFrac: 1.06,
      hitboxBottomFrac: 0.65,
      fxKind: "teal_cyclone",
      fxColors: [1357990, 6220500, 16777215],
      timeline: [
        { frame: 0, durationMs: 22, strikeIndex: -1, airLift: 0, vx: 140 },
        { frame: 1, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 200 },
        { frame: 2, durationMs: 32, strikeIndex: -1, airLift: 0.08, vx: 245 },
        { frame: 3, durationMs: 34, strikeIndex: -1, airLift: 0.22, vx: 265 },
        { frame: 4, durationMs: 38, strikeIndex: -1, airLift: 0.45, vx: 280 },
        { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 0.82, vx: 295, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 50, strikeIndex: 1, airLift: 1, vx: 300, whoosh: true, fxBurst: true },
        { frame: 7, durationMs: 48, strikeIndex: 1, airLift: 0.96, vx: 280, fxBurst: true },
        { frame: 8, durationMs: 52, strikeIndex: 2, airLift: 0.72, vx: 230, whoosh: true, fxBurst: true },
        { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0.34, vx: 110 },
        { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0.08, vx: 45 },
        { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 12, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 },
        { frame: 13, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 5. Heather (1998 Brasil) — Star-Spangled Aú Split (12 frames, 256x256)
    [HEATHER_FIGHTER_ID]: makeSigKick({
      fighterId: HEATHER_FIGHTER_ID,
      textureKey: "heather_kick",
      assetPath: "assets/sprites/heather/heather_kick.webp",
      cellWidth: 256,
      cellHeight: 256,
      originX: COMBO_ORIGIN_X,
      originY: COMBO_ORIGIN_Y,
      arcPeakLogical: 0,
      reach: 250,
      hitboxTopFrac: 1.08,
      hitboxBottomFrac: 0.34,
      fxKind: "crimson_tornado",
      fxColors: [15680580, 16777215, 3900150],
      timeline: [
        { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 120 },
        { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 185 },
        { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 230 },
        { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0, vx: 280, whoosh: true, fxBurst: true },
        { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 295, fxBurst: true },
        { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0, vx: 305, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0, vx: 290, fxBurst: true },
        { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0, vx: 265, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 150 },
        { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 70 },
        { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
        { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 6. Prisma — Prism Aú Flash (12 frames, 256x256)
    [PRISMA_FIGHTER_ID]: makeSigKick({
      fighterId: PRISMA_FIGHTER_ID,
      textureKey: "prisma_kick",
      assetPath: "assets/sprites/prisma/prisma_kick.webp",
      cellWidth: 256,
      cellHeight: 256,
      originX: COMBO_ORIGIN_X,
      originY: COMBO_ORIGIN_Y,
      arcPeakLogical: 10,
      reach: 250,
      hitboxTopFrac: 1.08,
      hitboxBottomFrac: 0.36,
      fxKind: "frost_glacial",
      fxColors: [15235577, 3718648, 16638023],
      timeline: [
        { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 125 },
        { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 190 },
        { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0.2, vx: 235 },
        { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0.5, vx: 285, whoosh: true, fxBurst: true },
        { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.6, vx: 295, fxBurst: true },
        { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0.4, vx: 305, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.3, vx: 290, fxBurst: true },
        { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.2, vx: 260, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 145 },
        { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 65 },
        { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
        { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 7. Zelia Brass (Steampunk) — Clockwork Aú Steam-Kick (12 frames, 256x256)
    [ZELIA_FIGHTER_ID]: makeSigKick({
      fighterId: ZELIA_FIGHTER_ID,
      textureKey: "zelia_kick",
      assetPath: "assets/sprites/zelia/zelia_kick.webp",
      cellWidth: 256,
      cellHeight: 256,
      originX: COMBO_ORIGIN_X,
      originY: COMBO_ORIGIN_Y,
      arcPeakLogical: 8,
      reach: 250,
      hitboxTopFrac: 1.08,
      hitboxBottomFrac: 0.34,
      fxKind: "teal_cyclone",
      fxColors: [14251782, 16498468, 16708551],
      timeline: [
        { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 120 },
        { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 185 },
        { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0.15, vx: 230 },
        { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0.35, vx: 285, whoosh: true, fxBurst: true },
        { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.4, vx: 295, fxBurst: true },
        { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0.25, vx: 305, whoosh: true, fxBurst: true },
        { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.2, vx: 295, fxBurst: true },
        { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.1, vx: 270, whoosh: true, fxBurst: true },
        { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 150 },
        { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 70 },
        { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 25 },
        { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 }
      ]
    }),
    // 8-18. 11 New Playable Fighters (6 Steampunk/Gothic + 4 Street/Manor + Sanaa)
    ...Object.fromEntries(
      [
        [VELVET_FIGHTER_ID, "velvet", 22, 254, "crimson_tornado", [12456508, 16007006, 14870768]],
        [CORA_FIGHTER_ID, "cora", 14, 258, "toledo_gold", [15357964, 16096779, 16708551]],
        [MORRIGAN_FIGHTER_ID, "morrigan", 32, 256, "frost_glacial", [8490232, 13095678, 3223169]],
        [AURELIA_FIGHTER_ID, "aurelia", 36, 254, "teal_cyclone", [440020, 16436245, 15531775]],
        [LYLITH_FIGHTER_ID, "lylith", 16, 256, "emerald_crescent", [1096065, 3462041, 413243]],
        [VESPERA_FIGHTER_ID, "vespera", 24, 254, "crimson_tornado", [12616956, 16436245, 16109822]],
        [CAMI_FIGHTER_ID, "cami", 20, 252, "emerald_crescent", [5078031, 8702998, 15531211]],
        [SYLVIE_FIGHTER_ID, "sylvie", 28, 252, "frost_glacial", [9741240, 14870768, 3718648]],
        [BELLE_FIGHTER_ID, "belle", 30, 250, "frost_glacial", [3718648, 16777215, 12248829]],
        [ZARA_FIGHTER_ID, "zara", 26, 256, "toledo_gold", [16096779, 16638023, 7877903]],
        [SANAA_FIGHTER_ID, "sanaa", 34, 256, "teal_cyclone", [2282478, 11032055, 14870768]]
      ].map(([fighterId, slug, arcPeakLogical, reach, fxKind, fxColors]) => [
        fighterId,
        makeSigKick({
          fighterId,
          textureKey: `${slug}_kick`,
          assetPath: `assets/sprites/${slug}/${slug}_kick.webp`,
          cellWidth: 256,
          cellHeight: 256,
          originX: COMBO_ORIGIN_X,
          originY: COMBO_ORIGIN_Y,
          arcPeakLogical,
          reach,
          hitboxTopFrac: 1.1,
          hitboxBottomFrac: 0.34,
          fxKind,
          fxColors,
          timeline: [
            { frame: 0, durationMs: 25, strikeIndex: -1, airLift: 0, vx: 120 },
            { frame: 1, durationMs: 29, strikeIndex: -1, airLift: 0.12, vx: 190 },
            { frame: 2, durationMs: 34, strikeIndex: -1, airLift: 0.35, vx: 240 },
            { frame: 3, durationMs: 46, strikeIndex: 0, airLift: 0.72, vx: 285, whoosh: true, fxBurst: true },
            { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.92, vx: 300, fxBurst: true },
            { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 1, vx: 310, whoosh: true, fxBurst: true },
            { frame: 6, durationMs: 50, strikeIndex: 1, airLift: 0.86, vx: 290, fxBurst: true },
            { frame: 7, durationMs: 54, strikeIndex: 2, airLift: 0.56, vx: 260, whoosh: true, fxBurst: true },
            { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0.22, vx: 140 },
            { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 65 },
            { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
            { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 }
          ]
        })
      ])
    )
  };
  var SIGNATURE_KICK_LIST = Object.values(SIGNATURE_KICKS);
  function getSignatureKickConfig(fighterId) {
    return SIGNATURE_KICKS[fighterId] ?? null;
  }
  function getSignatureKickStep(cfg, elapsedMs) {
    let acc = 0;
    for (let i = 0; i < cfg.timeline.length; i++) {
      acc += cfg.timeline[i].durationMs;
      if (elapsedMs < acc) {
        return { index: i, step: cfg.timeline[i], totalMs: cfg.totalMs };
      }
    }
    const lastIdx = cfg.timeline.length - 1;
    return { index: lastIdx, step: cfg.timeline[lastIdx], totalMs: cfg.totalMs };
  }
  var AMBER_CARTWHEEL_CELL_W = 896;
  var AMBER_CARTWHEEL_CELL_H = 448;
  var AMBER_CARTWHEEL_FLOOR_Y = 426;
  var AMBER_CARTWHEEL_ANCHOR_X = 168;
  var AMBER_CARTWHEEL_STAND_H = 320;
  var AMBER_CARTWHEEL_END_OFFSET = 560;
  var AMBER_CARTWHEEL_DURATIONS_MS = [
    30,
    19,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    19,
    19,
    19,
    19,
    19,
    19,
    24,
    19,
    19,
    19,
    19,
    19,
    19,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    30
  ];
  var AMBER_CARTWHEEL_OFFSETS_PX = [
    0,
    7,
    6,
    -3,
    -9,
    38,
    82,
    97,
    110,
    123,
    172,
    167,
    176,
    205,
    239,
    258,
    277,
    303,
    321,
    355,
    384,
    392,
    388,
    437,
    450,
    463,
    478,
    523,
    569,
    563,
    554,
    553,
    554,
    556,
    554,
    560
  ];
  var AMBER_CARTWHEEL_SHOE_HITBOXES = {
    15: { strikeIndex: 0, boxes: [{ x0: 480, y0: 56, x1: 536, y1: 108 }] },
    16: {
      strikeIndex: 0,
      boxes: [
        { x0: 550, y0: 96, x1: 622, y1: 148 },
        { x0: 256, y0: 100, x1: 326, y1: 148 }
      ],
      whoosh: true
    },
    17: { strikeIndex: 0, boxes: [{ x0: 588, y0: 178, x1: 664, y1: 232 }] },
    18: { strikeIndex: 1, boxes: [{ x0: 608, y0: 228, x1: 678, y1: 294 }], whoosh: true },
    19: {
      strikeIndex: 1,
      boxes: [
        { x0: 626, y0: 306, x1: 678, y1: 376 },
        { x0: 538, y0: 46, x1: 608, y1: 108 }
      ]
    },
    20: { strikeIndex: 2, boxes: [{ x0: 618, y0: 70, x1: 692, y1: 126 }], whoosh: true },
    21: { strikeIndex: 2, boxes: [{ x0: 668, y0: 134, x1: 744, y1: 182 }] },
    22: { strikeIndex: 2, boxes: [{ x0: 680, y0: 148, x1: 754, y1: 202 }] },
    23: { strikeIndex: 2, boxes: [{ x0: 768, y0: 232, x1: 822, y1: 294 }] }
  };
  var AMBER_CARTWHEEL_TIMELINE = AMBER_CARTWHEEL_DURATIONS_MS.map((durationMs, frame) => {
    const hit = AMBER_CARTWHEEL_SHOE_HITBOXES[frame];
    return {
      frame,
      durationMs,
      offsetPx: AMBER_CARTWHEEL_OFFSETS_PX[frame],
      strikeIndex: hit ? hit.strikeIndex : -1,
      shoeBoxes: hit ? hit.boxes : [],
      whoosh: hit?.whoosh
    };
  });
  var AMBER_CARTWHEEL_TOTAL_MS = AMBER_CARTWHEEL_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
  var HOLLY_CELL_SIZE = 627;
  var HOLLY_ORIGIN_X = 400 / 800;
  var HOLLY_ORIGIN_Y = 656 / 672;
  var HOLLY_SCALE_FACTOR = 212 / 607;
  var HOLLY_SPEED_MULT = 1.03;
  var HOLLY_KICK_HIT_DAMAGE = 3;
  var HOLLY_SPIN_HIT_COUNT = 6;
  var HOLLY_ARC_START_MS = 150;
  var HOLLY_ARC_END_MS = 2360;
  var HOLLY_MAX_FORWARD_TRAVEL = 780;
  var IVORY_SPIN_HIT_DAMAGES = [5.3, 5.3, 5.4];
  var IVORY_LAUNCH_END_MS = 270;
  var IVORY_SPIN_END_MS = 1830;
  var IVORY_CHAIN_WINDOW_START_MS = 860;
  var IVORY_MAX_EXTRA_CHAINS = 4;
  function buildHollySpinCycle(strikeIndex) {
    return [
      { name: "SpinA0", atlas: "holly_spin_a", frame: 0, durationMs: 70, invertFlip: false, strikeIndex, whoosh: true },
      { name: "SpinA1", atlas: "holly_spin_a", frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinA2", atlas: "holly_spin_a", frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinA3", atlas: "holly_spin_a", frame: 3, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB0", atlas: "holly_spin_b", frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB1", atlas: "holly_spin_b", frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB2", atlas: "holly_spin_b", frame: 3, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB3", atlas: "holly_spin_b", frame: 0, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC0", atlas: "holly_spin_a", frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC1", atlas: "holly_spin_b", frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 }
    ];
  }
  var HOLLY_ATTACK_TIMELINE = [
    { name: "Launch0", atlas: "holly_launch", frame: 0, durationMs: 65, invertFlip: false, strikeIndex: -1 },
    { name: "Launch1", atlas: "holly_launch", frame: 1, durationMs: 65, invertFlip: false, strikeIndex: -1 },
    { name: "Launch2", atlas: "holly_launch", frame: 2, durationMs: 55, invertFlip: false, strikeIndex: -1 },
    { name: "Launch3", atlas: "holly_launch", frame: 3, durationMs: 65, invertFlip: false, strikeIndex: -1 },
    ...buildHollySpinCycle(0),
    ...buildHollySpinCycle(1),
    ...buildHollySpinCycle(2),
    ...buildHollySpinCycle(3),
    ...buildHollySpinCycle(4),
    ...buildHollySpinCycle(5),
    { name: "Land0", atlas: "holly_land", frame: 0, durationMs: 65, invertFlip: false, strikeIndex: -1 },
    { name: "Land1", atlas: "holly_land", frame: 1, durationMs: 55, invertFlip: false, strikeIndex: -1 },
    { name: "Land2", atlas: "holly_land", frame: 2, durationMs: 70, invertFlip: false, strikeIndex: -1 },
    { name: "Land3", atlas: "holly_land", frame: 3, durationMs: 80, invertFlip: false, strikeIndex: -1 }
  ];
  var HOLLY_ATTACK_TOTAL_MS = HOLLY_ATTACK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
  function buildIvorySpinCycle(strikeIndex) {
    return [
      { name: "SpinA0", atlas: "ivory_spin_a", frame: 0, durationMs: 80, invertFlip: false, strikeIndex, whoosh: true },
      { name: "SpinA1", atlas: "ivory_spin_a", frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinA2", atlas: "ivory_spin_a", frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinA3", atlas: "ivory_spin_a", frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB0", atlas: "ivory_spin_b", frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB1", atlas: "ivory_spin_b", frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB2", atlas: "ivory_spin_b", frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinB3", atlas: "ivory_spin_b", frame: 0, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC0", atlas: "ivory_spin_a", frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC1", atlas: "ivory_spin_a", frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC2", atlas: "ivory_spin_b", frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
      { name: "SpinC3", atlas: "ivory_spin_b", frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 }
    ];
  }
  var IVORY_ATTACK_TIMELINE = [
    { name: "Launch0", atlas: "ivory_launch", frame: 0, durationMs: 70, invertFlip: false, strikeIndex: -1 },
    { name: "Launch1", atlas: "ivory_launch", frame: 1, durationMs: 70, invertFlip: false, strikeIndex: -1 },
    { name: "Launch2", atlas: "ivory_launch", frame: 2, durationMs: 60, invertFlip: false, strikeIndex: -1 },
    { name: "Launch3", atlas: "ivory_launch", frame: 3, durationMs: 70, invertFlip: false, strikeIndex: -1 },
    ...buildIvorySpinCycle(0),
    ...buildIvorySpinCycle(1),
    ...buildIvorySpinCycle(2),
    { name: "Land0", atlas: "ivory_land", frame: 0, durationMs: 70, invertFlip: false, strikeIndex: -1 },
    { name: "Land1", atlas: "ivory_land", frame: 1, durationMs: 60, invertFlip: false, strikeIndex: -1 },
    { name: "Land2", atlas: "ivory_land", frame: 2, durationMs: 80, invertFlip: false, strikeIndex: -1 },
    { name: "Land3", atlas: "ivory_land", frame: 3, durationMs: 90, invertFlip: false, strikeIndex: -1 }
  ];
  var IVORY_ATTACK_TOTAL_MS = IVORY_ATTACK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
  var IVORY_ARC_START_MS = 160;
  var IVORY_ARC_END_MS = 1920;
  var IVORY_ARC_PEAK_LOGICAL = 112;
  var IVORY_MAX_FORWARD_TRAVEL = 760;
  var FIGHTERS = [
    {
      id: JADE_FIGHTER_ID,
      key: "fighter_01",
      name: "JADE VIPER",
      title: "Emerald Angola Capoeirista",
      accentColor: 2278750,
      accentHex: "#22c55e",
      bio: "Swift Angola Capoeirista whose low ginga explodes into a rising-and-falling Emerald Crescent Axe Power Move.",
      kickName: "EMERALD CRESCENT AXE!",
      kickLunge: 76
    },
    {
      id: KEISHA_FIGHTER_ID,
      key: "keisha_move",
      name: "KEISHA ELLIS",
      title: "Toledo Angola Capoeirista",
      accentColor: 16436245,
      accentHex: "#facc15",
      bio: "Toledo, Ohio Angola Capoeirista setting the stage for kicking combos\u2014flowing from low ginga into a 3-hit handstand split-kick Power Move!",
      kickName: "TOLEDO SPLIT-KICK!",
      kickLunge: 84
    },
    {
      id: FROST_FIGHTER_ID,
      key: "fighter_04",
      name: "FROST JACKET",
      title: "Cobalt Angola Capoeirista",
      accentColor: 3900150,
      accentHex: "#3b82f6",
      bio: "Cool-headed Angola Capoeirista who vaults from the ground into an advancing 3-hit Glacial Handspring Power Move.",
      kickName: "GLACIAL HANDSPRING!",
      kickLunge: 86
    },
    {
      id: TEAL_FIGHTER_ID,
      key: "fighter_05",
      name: "TEAL TEMPEST",
      title: "Braided Angola Capoeirista",
      accentColor: 1357990,
      accentHex: "#14b8a6",
      bio: "Fluid Angola Capoeirista who rides the berimbau tempo through a full 360\xB0 Advancing Cyclone Hook Power Move.",
      kickName: "360\xB0 CYCLONE HOOK!",
      kickLunge: 82
    },
    {
      id: RUBY_FIGHTER_ID,
      key: "fighter_06",
      name: "RUBY SWEEP",
      title: "Angola Rasteira Capoeirista",
      accentColor: 12456508,
      accentHex: "#be123c",
      bio: "Disciplined Angola Capoeirista famous for her low negativa footwork and blistering somersault flash-kick Power Move.",
      kickName: "CRIMSON SWEEP!",
      kickLunge: 86
    },
    {
      id: AMBER_FIGHTER_ID,
      key: "fighter_08",
      name: "AMBER BRAWLER",
      title: "Angola A\xFA Capoeirista",
      accentColor: 16347926,
      accentHex: "#f97316",
      bio: "Fearless Angola Capoeirista whose sweeping a\xFA cartwheel split-kick Power Move crashes across the roda floor.",
      kickName: "A\xDA CARTWHEEL CRUSH!",
      kickLunge: 92
    },
    {
      id: HOLLY_FIGHTER_ID,
      key: "fighter_09",
      name: "HOLLY",
      title: "Winter Angola Capoeirista",
      accentColor: 14753096,
      accentHex: "#fb7185",
      bio: "Razor-fast winter Angola Capoeirista who launches into a blistering six-hit 360\xB0 airborne spinning heel Power Move.",
      kickName: "CRIMSON SPIN HEEL!",
      kickLunge: 0
    },
    {
      id: IVORY_FIGHTER_ID,
      key: "fighter_13",
      name: "IVORY",
      title: "Frost Angola Capoeirista",
      accentColor: 14870768,
      accentHex: "#f8fafc",
      bio: "Holly\u2019s all-white Angola Capoeirista twin\u2014whirling into a blistering three-hit Chute Girat\xF3rio spinning Power Move.",
      kickName: "CHUTE GIRAT\xD3RIO!",
      kickLunge: 0
    },
    {
      id: ANKHARA_FIGHTER_ID,
      key: "fighter_14",
      name: "ANKHARA",
      title: "Capoeira Roda Mestre",
      accentColor: 1357990,
      accentHex: "#2dd4bf",
      bio: "Capoeira Roda Mestre of Dark RODA\u2014hovering inverted at eye level for relentless spinning split-kick Power Moves.",
      kickName: "RODA HELICOPTER!",
      kickLunge: 72
    },
    {
      id: HEATHER_FIGHTER_ID,
      key: "heather_move",
      name: "HEATHER",
      title: "1998 Brasil Angola Capoeirista",
      accentColor: 15680580,
      accentHex: "#f87171",
      bio: "1998 Brasil Angola Capoeirista bringing late-90s roda fire into Dark RODA\u2014vaulting into a 3-hit Star-Spangled A\xFA split-kick Power Move!",
      kickName: "STAR-SPANGLED A\xDA!",
      kickLunge: 84
    },
    {
      id: PRISMA_FIGHTER_ID,
      key: "prisma_move",
      name: "PRISMA",
      title: "Iridescent Angola Capoeirista",
      accentColor: 15235577,
      accentHex: "#f0abfc",
      bio: "Dazzling Angola Capoeirista who refracts every tempo change into a blistering 3-hit Prism A\xFA Flash Power Move!",
      kickName: "PRISM A\xDA FLASH!",
      kickLunge: 86
    },
    {
      id: ZELIA_FIGHTER_ID,
      key: "zelia_move",
      name: "ZELIA BRASS",
      title: "Steampunk Angola Capoeirista",
      accentColor: 14251782,
      accentHex: "#fbbf24",
      bio: "Goggle-wearing steampunk Angola Capoeirista whose brass-geared boots ignite a pressurized 3-hit Clockwork A\xFA Steam-Kick Power Move!",
      kickName: "CLOCKWORK A\xDA STEAM!",
      kickLunge: 85
    },
    {
      id: VELVET_FIGHTER_ID,
      key: "velvet_move",
      name: "VELVET VEX",
      title: "Victorian Gothic Capoeirista",
      accentColor: 12456508,
      accentHex: "#fb7185",
      bio: "Crimson-corseted Victorian gothic aristocrat whose inverted Velvet Bat-Wing A\xFA tears across the parlor floor!",
      kickName: "VELVET BAT-WING A\xDA!",
      kickLunge: 86
    },
    {
      id: CORA_FIGHTER_ID,
      key: "cora_move",
      name: "COGWHEEL CORA",
      title: "Steampunk Boiler Capoeirista",
      accentColor: 15357964,
      accentHex: "#fb923c",
      bio: "Copper-riveted steampunk engineer who drives pressurized Boilermaker Piston Kicks through every haunted hall!",
      kickName: "BOILERMAKER PISTON!",
      kickLunge: 88
    },
    {
      id: MORRIGAN_FIGHTER_ID,
      key: "morrigan_move",
      name: "MORRIGAN NOIR",
      title: "Cathedral Goth Capoeirista",
      accentColor: 8490232,
      accentHex: "#a5b4fc",
      bio: "Raven-mantled cathedral goth whose soaring Ravenwing Meia-Lua slices through midnight shadows!",
      kickName: "RAVENWING MEIA-LUA!",
      kickLunge: 84
    },
    {
      id: AURELIA_FIGHTER_ID,
      key: "aurelia_move",
      name: "AURELIA AETHER",
      title: "Celestial Steampunk Aviator",
      accentColor: 440020,
      accentHex: "#22d3ee",
      bio: "Astrolabe-crowned steampunk aviator who rides the stars in a 360\xB0 Aether Compass Spin!",
      kickName: "AETHER COMPASS SPIN!",
      kickLunge: 85
    },
    {
      id: LYLITH_FIGHTER_ID,
      key: "lylith_move",
      name: "LYLITH THORN",
      title: "Botanical Goth Capoeirista",
      accentColor: 1096065,
      accentHex: "#34d399",
      bio: "Black-rose gothic sorceress whose serpentine Thorned Rasteira Whip sweeps rivals straight off their feet!",
      kickName: "THORNED RASTEIRA!",
      kickLunge: 86
    },
    {
      id: VESPERA_FIGHTER_ID,
      key: "vespera_move",
      name: "VESPERA VOLT",
      title: "Electro-Baroque Capoeirista",
      accentColor: 12616956,
      accentHex: "#e879f9",
      bio: "Tesla-cuffed gothic-steampunk countess discharging crackling 3-hit Baroque Volt Flash split-kicks!",
      kickName: "BAROQUE VOLT FLASH!",
      kickLunge: 86
    },
    {
      id: CAMI_FIGHTER_ID,
      key: "cami_move",
      name: "CAMI CAMO",
      title: "Tactical Angola Capoeirista",
      accentColor: 6660877,
      accentHex: "#a3e635",
      bio: "Camo-clad street Capoeirista defending the Gargoyle Ochre Parlor with rapid Camo Cyclone Snap combos!",
      kickName: "CAMO CYCLONE SNAP!",
      kickLunge: 84
    },
    {
      id: SYLVIE_FIGHTER_ID,
      key: "sylvie_move",
      name: "SYLVIE SLATE",
      title: "Gymnast Angola Capoeirista",
      accentColor: 9741240,
      accentHex: "#cbd5e1",
      bio: "Razor-conditioned acrobat who vaults from the Shadow Gymnasium into a blistering Slate Handspring Flash!",
      kickName: "SLATE HANDSPRING!",
      kickLunge: 86
    },
    {
      id: BELLE_FIGHTER_ID,
      key: "belle_move",
      name: "BELLE AZURE",
      title: "Porcelain Goth Capoeirista",
      accentColor: 3718648,
      accentHex: "#7dd3fc",
      bio: "Blue-and-white ruffled hurricane whose deceivingly fierce Azure Ruffle Tornado sweeps the gallery clean!",
      kickName: "AZURE RUFFLE TORNADO!",
      kickLunge: 84
    },
    {
      id: ZARA_FIGHTER_ID,
      key: "zara_move",
      name: "ZARA LEOPARD",
      title: "Feral Angola Capoeirista",
      accentColor: 16096779,
      accentHex: "#fbbf24",
      bio: "Leopard-clad predator of the Jungle Trophy Lounge who unleashes explosive Leopard Pounce A\xFA split-kicks!",
      kickName: "LEOPARD POUNCE A\xDA!",
      kickLunge: 88
    },
    {
      id: SANAA_FIGHTER_ID,
      key: "sanaa_move",
      name: "SANAA",
      title: "Amethyst Cyan Capoeirista",
      accentColor: 2282478,
      accentHex: "#67e8f9",
      bio: "Silver-booted Angola Capoeirista with cyan-and-purple braids whose Amethyst Cyan Spin shatters the haunted atrium!",
      kickName: "AMETHYST CYAN SPIN!",
      kickLunge: 86
    }
  ];
  var STAGES = [
    {
      id: 1,
      key: "stage_01",
      name: "PUMPKIN FOYER",
      paletteHex: "#fb923c",
      accentColor: 16486972,
      hazardColor: 3718648,
      phantomWhisper: "The oak gates slam shut. Step into the roda with pure kicking rhythm.",
      hazardIntervalMs: 7600,
      wallSeamFrac: 0.83
    },
    {
      id: 2,
      key: "stage_02",
      name: "PORTRAIT GALLERY",
      paletteHex: "#34d399",
      accentColor: 3462041,
      hazardColor: 4906624,
      phantomWhisper: "Painted eyes follow every ginga. Evade cleanly or fall.",
      hazardIntervalMs: 7300,
      wallSeamFrac: 0.84
    },
    {
      id: 3,
      key: "stage_03",
      name: "CURSED LIBRARY",
      paletteHex: "#fbbf24",
      accentColor: 16498468,
      hazardColor: 3718648,
      phantomWhisper: "Ancient tomes foretold twenty-three Angola Capoeiristas bound by Dark RODA.",
      hazardIntervalMs: 7100,
      wallSeamFrac: 0.75
    },
    {
      id: 4,
      key: "stage_04",
      name: "ALCHEMY CORRIDOR",
      paletteHex: "#a3e635",
      accentColor: 10741301,
      hazardColor: 2282478,
      phantomWhisper: "Volatile coils crackle beneath the stone. Leap or evade before the spark!",
      hazardIntervalMs: 6800,
      wallSeamFrac: 0.79
    },
    {
      id: 5,
      key: "stage_05",
      name: "SHADOW ARMORY",
      paletteHex: "#60a5fa",
      accentColor: 6333946,
      hazardColor: 9684477,
      phantomWhisper: "Hollow knights stand silent\u2014only your kicks and ginga speak here.",
      hazardIntervalMs: 6600,
      wallSeamFrac: 0.79
    },
    {
      id: 6,
      key: "stage_06",
      name: "IRON CELLBLOCK",
      paletteHex: "#f97316",
      accentColor: 16347926,
      hazardColor: 3718648,
      phantomWhisper: "No continues in these chains. Every loss is etched into stone.",
      hazardIntervalMs: 6400,
      wallSeamFrac: 0.82
    },
    {
      id: 7,
      key: "stage_07",
      name: "PIPE ORGAN HALL",
      paletteHex: "#e879f9",
      accentColor: 15235577,
      hazardColor: 15772668,
      phantomWhisper: "The organ plays for the undefeated. Match its rhythm with 3-hit combos.",
      hazardIntervalMs: 6200,
      wallSeamFrac: 0.77
    },
    {
      id: 8,
      key: "stage_08",
      name: "CLOCKWORK TOWER",
      paletteHex: "#f59e0b",
      accentColor: 16096779,
      hazardColor: 3718648,
      phantomWhisper: "No clock ticks here\u2014only the emerald skull watches your roda.",
      hazardIntervalMs: 6e3,
      wallSeamFrac: 0.78
    },
    {
      id: 9,
      key: "stage_09",
      name: "CURSED BRIAR VAULT",
      paletteHex: "#2dd4bf",
      accentColor: 3003583,
      hazardColor: 6809849,
      phantomWhisper: "Thorny vines choke the vault. Strike true when feet touch stone.",
      hazardIntervalMs: 5800,
      wallSeamFrac: 0.82
    },
    {
      id: 10,
      key: "stage_10",
      name: "SPECTRAL BANQUET",
      paletteHex: "#38bdf8",
      accentColor: 3718648,
      hazardColor: 8246268,
      phantomWhisper: "Blue flames roar in the hearth. The Roda Mestre draws near.",
      hazardIntervalMs: 5600,
      wallSeamFrac: 0.76
    },
    {
      id: 11,
      key: "stage_11",
      name: "BONE CATACOMB",
      paletteHex: "#4ade80",
      accentColor: 4906624,
      hazardColor: 4906624,
      phantomWhisper: "Glowing runes pulse in the crypt. Break the seal with your Power Move!",
      hazardIntervalMs: 5400,
      wallSeamFrac: 0.82
    },
    {
      id: 12,
      key: "stage_12",
      name: "CURSED THRONE HALL",
      paletteHex: "#f43f5e",
      accentColor: 16007006,
      hazardColor: 3462041,
      phantomWhisper: "The heart of Dark RODA! Victory here shatters the castle curse!",
      hazardIntervalMs: 5200,
      wallSeamFrac: 0.79
    },
    {
      id: HOLLY_STAGE_ID,
      key: "stage_13",
      name: "FROSTED BALLROOM",
      paletteHex: "#7dd3fc",
      accentColor: 3718648,
      hazardColor: 12248829,
      phantomWhisper: "Frost coats the grand stairs of Holly\u2019s ballroom. Watch for the Crimson Heel!",
      hazardIntervalMs: 5900,
      wallSeamFrac: 0.74
    },
    {
      id: ANKHARA_STAGE_ID,
      key: "stage_14",
      name: "EGYPTIAN TEMPLE HALL",
      paletteHex: "#2dd4bf",
      accentColor: 1357990,
      hazardColor: 16436245,
      phantomWhisper: "The sacred temple of Capoeira Roda Mestre Ankhara! Feel the berimbau call!",
      hazardIntervalMs: 6e3,
      wallSeamFrac: 0.74
    },
    {
      id: KEISHA_STAGE_ID,
      key: "stage_15",
      name: "KEISHA'S LIVING ROOM \xB7 TOLEDO, OHIO",
      paletteHex: "#facc15",
      accentColor: 16436245,
      hazardColor: 3718648,
      phantomWhisper: "Golden sunset over Toledo! Berimbaus line the wall\u2014step into Keisha\u2019s roda!",
      hazardIntervalMs: 6500,
      wallSeamFrac: 0.69
    },
    {
      id: VELVET_STAGE_ID,
      key: "stage_16",
      name: "CRIMSON VELVET PARLOR",
      paletteHex: "#fb7185",
      accentColor: 12456508,
      hazardColor: 16007006,
      phantomWhisper: "Candlelight flickers over velvet drapes\u2014Velvet Vex owns this Victorian floor!",
      hazardIntervalMs: 6400,
      wallSeamFrac: 0.76
    },
    {
      id: CORA_STAGE_ID,
      key: "stage_17",
      name: "COPPER BOILER CONSERVATORY",
      paletteHex: "#fb923c",
      accentColor: 15357964,
      hazardColor: 16498468,
      phantomWhisper: "Steam hisses from copper valves\u2014watch out for Cogwheel Cora\u2019s piston kicks!",
      hazardIntervalMs: 6200,
      wallSeamFrac: 0.76
    },
    {
      id: MORRIGAN_STAGE_ID,
      key: "stage_18",
      name: "RAVEN BELFRY GALLERY",
      paletteHex: "#a5b4fc",
      accentColor: 8490232,
      hazardColor: 13095678,
      phantomWhisper: "Stone ravens perch under the rose window\u2014Morrigan Noir strikes from shadow!",
      hazardIntervalMs: 6200,
      wallSeamFrac: 0.76
    },
    {
      id: AURELIA_STAGE_ID,
      key: "stage_19",
      name: "AETHERIUM ORRERY HALL",
      paletteHex: "#22d3ee",
      accentColor: 440020,
      hazardColor: 16436245,
      phantomWhisper: "Celestial brass rings spin overhead\u2014Aurelia Aether\u2019s compass never misses!",
      hazardIntervalMs: 6100,
      wallSeamFrac: 0.76
    },
    {
      id: LYLITH_STAGE_ID,
      key: "stage_20",
      name: "OBSIDIAN ROSE SOLARIUM",
      paletteHex: "#34d399",
      accentColor: 1096065,
      hazardColor: 4906624,
      phantomWhisper: "Black roses coil around emerald lanterns\u2014mind Lylith Thorn\u2019s low sweep!",
      hazardIntervalMs: 6100,
      wallSeamFrac: 0.76
    },
    {
      id: VESPERA_STAGE_ID,
      key: "stage_21",
      name: "TESLA BAROQUE BALLROOM",
      paletteHex: "#e879f9",
      accentColor: 12616956,
      hazardColor: 16436245,
      phantomWhisper: "Violet arcs dance between gilded pillars\u2014Vespera Volt commands the storm!",
      hazardIntervalMs: 5900,
      wallSeamFrac: 0.76
    },
    {
      id: CAMI_STAGE_ID,
      key: "stage_22",
      name: "GARGOYLE PARLOR \xB7 OCHRE ROOM",
      paletteHex: "#a3e635",
      accentColor: 6660877,
      hazardColor: 4906624,
      phantomWhisper: "A glowing stone gargoyle watches over the berimbaus and pride flag\u2014step up!",
      hazardIntervalMs: 6400,
      wallSeamFrac: 0.75
    },
    {
      id: SYLVIE_STAGE_ID,
      key: "stage_23",
      name: "SHADOW GYMNASIUM",
      paletteHex: "#cbd5e1",
      accentColor: 9741240,
      hazardColor: 4906624,
      phantomWhisper: "Iron rings sway in emerald torchlight\u2014Sylvie Slate\u2019s handsprings never tire!",
      hazardIntervalMs: 6200,
      wallSeamFrac: 0.76
    },
    {
      id: BELLE_STAGE_ID,
      key: "stage_24",
      name: "PORCELAIN GALLERY",
      paletteHex: "#7dd3fc",
      accentColor: 3718648,
      hazardColor: 12248829,
      phantomWhisper: "Chandeliers chime over checkerboard marble\u2014Belle Azure\u2019s tornado spins fast!",
      hazardIntervalMs: 6300,
      wallSeamFrac: 0.76
    },
    {
      id: ZARA_STAGE_ID,
      key: "stage_25",
      name: "JUNGLE TROPHY LOUNGE",
      paletteHex: "#fbbf24",
      accentColor: 16096779,
      hazardColor: 16638023,
      phantomWhisper: "Stone panthers guard the hearth\u2014Zara Leopard pounces without warning!",
      hazardIntervalMs: 6100,
      wallSeamFrac: 0.76
    },
    {
      id: SANAA_STAGE_ID,
      key: "stage_26",
      name: "AMETHYST CYAN ATRIUM",
      paletteHex: "#67e8f9",
      accentColor: 2282478,
      hazardColor: 11032055,
      phantomWhisper: "Cyan crystals blaze beneath amethyst glass\u2014Sanaa\u2019s silver boots rule the floor!",
      hazardIntervalMs: 6e3,
      wallSeamFrac: 0.76
    }
  ];
  function getBestOfForFight(fightIndex, mode) {
    if (mode === "bo31") return 31;
    if (mode === "bo3") return 3;
    if (mode === "bo5") return 5;
    if (mode === "bo7") return 7;
    if (mode === "bo9") return 9;
    if (fightIndex < 7) return 3;
    if (fightIndex < 14) return 5;
    if (fightIndex < 21) return 7;
    return 9;
  }
  function getFighterDefById(fighterId) {
    return FIGHTERS.find((f) => f.id === fighterId) ?? FIGHTERS[0];
  }
  function getOpponentForFight(fightIndex, playerFighterId, finalChallengerId) {
    if (fightIndex === TOTAL_FIGHTS - 1) {
      const bossId = finalChallengerId && finalChallengerId !== playerFighterId ? finalChallengerId : playerFighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
      return getFighterDefById(bossId);
    }
    const boss = finalChallengerId && finalChallengerId !== playerFighterId ? finalChallengerId : playerFighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
    const rivals = FIGHTERS.filter((f) => f.id !== playerFighterId && f.id !== boss).sort((a, b) => FIGHTER_HOME_STAGE_ID[a.id] - FIGHTER_HOME_STAGE_ID[b.id] || a.id - b.id);
    return rivals[fightIndex % rivals.length];
  }
  function getStageForFight(i, _player, _opponent) {
    return i === TOTAL_FIGHTS - 1 ? STAGES.find((s) => s.id === 12) : STAGES[i % STAGES.length];
  }
  var CONFESSIONS = {
    1: "It promised me perfect technique. I nearly gave it my shadow.",
    4: "For a while, I thought that terrible stillness was peace.",
    5: "I answered the call first. I heard two bows playing in the dark.",
    6: "I broke that floor on my first escape. Stay low with me.",
    8: "I tore down a gate. I let something out with us.",
    9: "A mirror promised me Ivory. I followed it straight into the glass.",
    10: "The first crack opened under my Rockets pennants in Toledo.",
    11: "I\u2019ve lived this midnight before. In Brazil it was 1998.",
    12: "One of my reflections has been whispering orders for the skull.",
    13: "I promised the glass I\u2019d guard it forever. I lied.",
    14: "I wanted our roda to outlive us. I made it a prison.",
    16: "Somebody broke the latch once. I was the one who fixed it.",
    17: "I knew a passage out. I was afraid to share it.",
    18: "Those traps run on steam from my boilers.",
    19: "My name is fading from the book. Say it back to me.",
    20: "Ankhara found the ritual on my first chart.",
    21: "One of those roses holds the night I accepted the invitation.",
    22: "My cuffs feed the current that seals these doors.",
    23: "I mapped a way out for one. I\u2019ll redraw it for all of us.",
    24: "It offered to give me back the night my injury cost me.",
    25: "I know that face. They cast the first mask from mine.",
    26: "The thing in the walls has been hunting through my memories.",
    27: "I sang one note and the crystals locked us in."
  };
  var HALL_LINES = [
    "The doors just vanished. Who else heard the bow?",
    "The women in those portraits are still breathing.",
    "Someone tore the last verse out of every book.",
    "Blood on the floor. The ice stops just short of it.",
    "Put the blades down. Let\u2019s see what our feet can do.",
    "A rasteira rattles the bars. Give me room.",
    "Listen between the organ notes. There\u2019s a voice down there.",
    "Twenty-three hands on that clock, all pointing to midnight.",
    "The briars draw blood each time we repeat a step.",
    "There\u2019s a place set for each of us. The food turned to ash.",
    "Our names are carved on the bones. They\u2019re still wet.",
    "The throne is empty. Who gave the skull its orders?",
    "Two sets of prints in the ice. One leads into the mirror.",
    "Here\u2019s the pact. The Mestre asked for a roda without end.",
    "That clock is ticking. Toledo still has a tomorrow.",
    "The bats found a gap in the seal behind the velvet.",
    "The pressure drops each time we answer one another.",
    "The ravens are calling our names. Answer while we still can.",
    "A star just moved. The spell can lose its grip.",
    "Those roses have our memories. Don\u2019t give them more blood.",
    "The copper runs to the throne. We can ground the current.",
    "Keep the circle moving. The stone eyes can\u2019t follow us all.",
    "Test the floor with your toes before you commit.",
    "The masks have learned our faces. Change the rhythm.",
    "Something in the walls wants us to run. Slow your ginga.",
    "One shared note will carry through to the throne."
  ];
  function getStageComment(fighterId, stageId) {
    return HALL_LINES[stageId - 1] ?? FIGHTER_STORIES[fighterId].clue;
  }
  function getCastleStoryIntroLines(p1, p2, stageId, fightIndex) {
    const chapter = getStageComment(p1.id, stageId);
    const answer = fightIndex >= FIGHTERS.length - 2 ? CONFESSIONS[p2.id] : FIGHTER_STORIES[p2.id].clue;
    if (fightIndex === 0) {
      return { p1Line: CONFESSIONS[p1.id], p2Line: "Twenty-three of us inside. The gate vanished at midnight." };
    }
    if (stageId === KEISHA_STAGE_ID) {
      const keisha = "That\u2019s my floor in Toledo. I can hold the doorway open.";
      const visitor = "Keisha\u2019s clock is ticking. This room can get us home.";
      return {
        p1Line: isKeisha(p1.id) ? keisha : visitor,
        p2Line: isKeisha(p2.id) ? keisha : "Mark the way back. We\u2019re bringing everybody."
      };
    }
    if (stageId === ANKHARA_STAGE_ID) {
      return {
        p1Line: isAnkhara(p1.id) ? CONFESSIONS[p1.id] : chapter,
        p2Line: "We never agreed to this. The Mestre must give up her claim."
      };
    }
    return { p1Line: chapter, p2Line: answer };
  }
  function getFinalBossIntroLines(player, opponent) {
    if (isAnkhara(player.id)) {
      return {
        playerLine: "I bound you to my roda. I\u2019m ready to let you choose.",
        opponentLine: "Then listen, Ankhara. This time the answer belongs to us."
      };
    }
    return {
      playerLine: isKeisha(player.id) ? "My door is open in Toledo. Let them choose to walk through it." : "We came back for every woman you bound here. Give us our choice.",
      opponentLine: isAnkhara(opponent.id) ? "One last game. I swear to accept the answer you give me." : "Then let the circle answer together. No one stays behind."
    };
  }
  var EXCHANGES = {
    hit_landed: ["That shook the seal.", "Your shoulder gave you away.", "A little closer.", "Look at the floor. Another crack."],
    hit_taken: ["Clever. I watched the wrong foot.", "Still with you.", "I felt that one.", "You changed the rhythm."],
    evade: ["Saw the weight shift.", "Down here.", "Let the kick pass.", "I left that opening for you."]
  };
  function getStoryMidFightLine(speakerId, opponentId, trigger, seed) {
    const lines = EXCHANGES[trigger];
    return lines[Math.abs(seed + speakerId + opponentId) % lines.length];
  }
  var RESPONSES = [
    "The door moved.",
    "Stay with me.",
    "That was close.",
    "Hear the lock turn?",
    "One more step.",
    "Your answer broke the seal.",
    "I\u2019ll help you up.",
    "The walls are giving way."
  ];
  function getStoryPostMatchLines(p1Id, p2Id, p1Won, seed) {
    const winner = p1Won ? p1Id : p2Id;
    const loser = p1Won ? p2Id : p1Id;
    const replies = ["Go on. I\u2019ll follow.", "I\u2019m coming with you.", "I can walk.", "Give me your hand."];
    return {
      winnerLine: RESPONSES[Math.abs(seed + winner) % RESPONSES.length],
      loserLine: replies[Math.abs(seed + loser) % replies.length]
    };
  }
  function getEndingDialogue(hero, finalOpponent, _wins = 0, _losses = 0) {
    return {
      title: "THE CIRCLE WALKS FREE",
      rivalLine: isAnkhara(finalOpponent.id) ? "I had no right to keep you. I\u2019ll ask before I enter your roda." : "You let us answer freely. Now let us decide whether to return.",
      heroLine: isAnkhara(hero.id) ? "I\u2019ll wait at the foot of the bow until you invite me." : isKeisha(hero.id) ? "My door stays open. Come to Toledo when you\u2019re ready." : "When we meet again, we\u2019ll choose the place and the hour.",
      summary: FIGHTER_STORIES[hero.id].ending + " All twenty-three women leave through the doorway in Toledo."
    };
  }
  function getEndingComicPanels(hero, rival) {
    const mestre = isAnkhara(hero.id) ? hero : rival;
    return [
      {
        textureKey: "ending_comic_1",
        assetPath: "assets/comic/ending_panel_1.webp",
        chapterTitle: "I   THE LAST ANSWER",
        caption: "THE MESTRE ACCEPTS THE ANSWER. THE PACT SPLITS ACROSS THE EMERALD SKULL.",
        speaker: mestre.name,
        speech: "I release my claim. Every woman here may walk away.",
        sfxWord: "KRAAAK!",
        accentColor: 2278750
      },
      {
        textureKey: "ending_comic_2",
        assetPath: "assets/comic/ending_panel_2.webp",
        chapterTitle: "II   THE OPEN GATE",
        caption: "THE CLOCK STRIKES ONE. ALL TWENTY-THREE WOMEN CROSS THE THRESHOLD.",
        speaker: hero.name,
        speech: isKeisha(hero.id) ? "There\u2019s daylight on my living room floor. Follow me!" : "I see the Rockets pennants. Keisha held the way open!",
        sfxWord: "FWOOSH!",
        accentColor: 16096779
      },
      {
        textureKey: "ending_comic_3",
        assetPath: "assets/comic/ending_panel_3.webp",
        chapterTitle: "III   A FREE RODA",
        caption: "AT DAWN IN THE COURTYARD, ANKHARA WAITS AT THE FOOT OF THE BERIMBAU.",
        speaker: isAnkhara(hero.id) ? rival.name : hero.name,
        speech: "Come play, Ankhara. We have questions for you.",
        sfxWord: "GINGA!",
        accentColor: 1357990
      },
      {
        textureKey: "ending_comic_4",
        assetPath: "assets/comic/ending_panel_4.webp",
        chapterTitle: "IV   TOLEDO, OHIO",
        caption: "DAYS LATER, THE WOMEN GATHER IN KEISHA\u2019S LIVING ROOM. THIS TIME EACH ONE CAME BY CHOICE.",
        speaker: "KEISHA ELLIS",
        speech: "I left the floor clear. Who\u2019s playing first?",
        sfxWord: "THE END!",
        accentColor: 16436245
      }
    ];
  }
  var SKULL_INTRO_LINE = "Welcome to Dark RODA! Hands forbidden\u2014ginga, evade, 3-hit combos & Power Moves to break Mestre Ankhara's curse!";
  var SKULL_WIN_LINES = {
    [JADE_FIGHTER_ID]: "JADE VIPER WINS! Emerald Crescent Axe slices through the Roda Sombria!",
    [FROST_FIGHTER_ID]: "FROST JACKET WINS! Glacial Handspring freezes the midnight roda!",
    [TEAL_FIGHTER_ID]: "TEAL TEMPEST WINS! Riding the berimbau with a 360\xB0 Cyclone Hook!",
    [RUBY_FIGHTER_ID]: "RUBY SWEEP WINS! Low negativa & Crimson Sweep claim the Dark RODA!",
    [AMBER_FIGHTER_ID]: "AMBER BRAWLER WINS! A\xFA Cartwheel Crush shakes Mestre Ankhara's hall!",
    [HOLLY_FIGHTER_ID]: "HOLLY WINS! Six-hit Crimson Spin Heel tears through the cursed roda!",
    [KEISHA_FIGHTER_ID]: "KEISHA ELLIS WINS! Toledo Angola rhythm & Split-Kick shake the spell!",
    [HEATHER_FIGHTER_ID]: "HEATHER WINS! 1998 Brasil fire & Star-Spangled A\xFA own the roda!",
    [PRISMA_FIGHTER_ID]: "PRISMA WINS! Prism A\xFA Flash blinds the shadows of Dark RODA!",
    [IVORY_FIGHTER_ID]: "IVORY WINS! Frost Angola Chute Girat\xF3rio chills the midnight roda!",
    [ANKHARA_FIGHTER_ID]: "MESTRE ANKHARA WINS! The Capoeira Roda Mestre's midnight curse holds strong!",
    [ZELIA_FIGHTER_ID]: "ZELIA BRASS WINS! Clockwork A\xFA Steam-Kick rattles the cursed castle!",
    [VELVET_FIGHTER_ID]: "VELVET VEX WINS! Velvet Bat-Wing A\xFA tears through the crimson parlor!",
    [CORA_FIGHTER_ID]: "COGWHEEL CORA WINS! Boilermaker Piston Kick shakes the haunted mansion!",
    [MORRIGAN_FIGHTER_ID]: "MORRIGAN NOIR WINS! Ravenwing Meia-Lua claims the cursed roda!",
    [AURELIA_FIGHTER_ID]: "AURELIA AETHER WINS! Aether Compass Spin rules the midnight observatory!",
    [LYLITH_FIGHTER_ID]: "LYLITH THORN WINS! Thorned Rasteira Whip ensnares the Dark RODA!",
    [VESPERA_FIGHTER_ID]: "VESPERA VOLT WINS! Baroque Volt Flash lights up the haunted ballroom!",
    [CAMI_FIGHTER_ID]: "CAMI CAMO WINS! Camo Cyclone Snap rules the gargoyle parlor!",
    [SYLVIE_FIGHTER_ID]: "SYLVIE SLATE WINS! Slate Handspring Flash dominates the shadow roda!",
    [BELLE_FIGHTER_ID]: "BELLE AZURE WINS! Azure Ruffle Tornado sweeps the haunted gallery!",
    [ZARA_FIGHTER_ID]: "ZARA LEOPARD WINS! Leopard Pounce A\xFA tears through the Dark RODA!",
    [SANAA_FIGHTER_ID]: "SANAA WINS! Amethyst Cyan Spin shatters the haunted atrium!"
  };
  function getSkullWinLine(fighterId, fallbackName) {
    return SKULL_WIN_LINES[fighterId] ?? `${fallbackName ?? "CAPOEIRISTA"} WINS THE RODA!`;
  }
  var STORY_DETAILS = {
    1: [29, "Jade reads the living portraits and their shadows.", "She once accepted the promise of perfect technique.", "Recover her rhythm and expose the false doors.", "A true exit casts no second shadow.", "Jade returns the stolen shadows to their owners."],
    4: [28, "Frost follows frozen footprints through the alchemy wing.", "She mistook the castle\u2019s stillness for peace.", "Thaw the passages before the circle freezes.", "The ice preserves the steps of the first failed escape.", "Frost opens the frozen passages so no one is left behind."],
    5: [27, "Teal hears a second pulse beneath the castle\u2019s organ.", "She heard and answered the summons first.", "Separate the living rhythm from the skull\u2019s command.", "The organ repeats a borrowed note after each roda.", "Teal silences the false note."],
    6: [30, "Ruby tests the prison floors for a safe passage.", "Her first escape attempt weakened the floor.", "Find a low route through the cellblock.", "The floor answers grounded movement.", "Ruby leads the group beneath the collapsing bars."],
    8: [31, "Amber guards the wounded at the armory gate.", "She broke a gate that contained part of the curse.", "Hold the circle together and repair her mistake.", "The chain slackens when rivals move in answer.", "Amber holds the gate while every woman crosses."],
    9: [27, "Holly searches the mirrors for her twin, Ivory.", "She trusted a reflection that promised to reveal her sister.", "Bring Ivory through the gate alive.", "A false reflection moves before its owner.", "Holly follows Ivory\u2019s real voice into morning."],
    10: [26, "Keisha Ellis, an Angola student and former cheerleader from Toledo, Ohio, recognizes the rhythm connecting the halls.", "The first crack in the pact appeared in her empty, Rockets-filled living room.", "Bring all twenty-three women through the one room the castle cannot claim.", "The Toledo room keeps real time and can anchor the exit.", "Keisha opens her living room for a freely chosen roda."],
    11: [25, "Heather was summoned from a roda in Brazil in 1998.", "She has lived the same midnight more than once.", "Recover the missing response in the old song.", "The forgotten verse names the pact\u2019s release.", "Heather carries the recovered verse into her own new day."],
    12: [28, "Prisma reveals false doors in the stained-glass library.", "One reflection has been speaking for the skull.", "Expose her double and reveal the true route.", "The genuine exit holds one clear beam.", "Prisma lights the path toward Toledo."],
    13: [27, "Ivory sends her voice through the ballroom mirrors to guide Holly.", "She pretended she would guard the glass forever.", "Free her sister and the others.", "Glass cannot hold a voice answered by another woman.", "Ivory answers Holly and steps through the final mirror."],
    14: [38, "Mestre Ankhara made a pact to preserve a roda beyond time. It became captivity.", "The pact requires her willing authority, and most of the women resent her methods.", "Accept an answer she cannot command and surrender control.", "The binding fails when the Mestre freely accepts the circle\u2019s answer.", "Ankhara releases her claim and joins the circle as an equal."],
    16: [32, "Zelia Brass built the latch that measures the impossible midnight.", "She repaired it after an earlier prisoner tried to stop it.", "Make her mechanism count toward freedom.", "A completed roda supplies the missing tooth\u2019s beat.", "Zelia lets the clock pass midnight and leaves the key behind."],
    17: [29, "Velvet follows the bats through hidden passages.", "She once concealed an escape route to protect herself.", "Earn the women\u2019s trust by sharing her route.", "Bats fall silent near an opening seal.", "Velvet waits until the final woman leaves the passage."],
    18: [34, "Cora knows the boilers powering the castle\u2019s movement.", "Her engines also power the traps.", "Stop the traps while keeping the exit working.", "Each answered roda drops the binding gear\u2019s pressure.", "Cora spends the final pressure on opening the gate."],
    19: [33, "Morrigan hears the ravens repeat names erased from the records.", "The pact has begun erasing her name too.", "Keep every woman\u2019s identity intact.", "Saying a lost name in the circle restores its voice.", "Morrigan calls every name at the gate and hears every answer."],
    20: [35, "Aurelia charts stars fixed since the pact began.", "Her first chart guided Ankhara to the binding ritual.", "Find a route beyond the fixed sky.", "The stars move when a woman freely changes the expected answer.", "Aurelia charts the castle\u2019s first real sunrise."],
    21: [30, "Lylith tends roses rooted in stolen memories.", "One rose holds her memory of accepting the invitation.", "Restore the memories without feeding the thorns blood.", "A rose releases its memory when its owner speaks freely.", "Lylith plants the freed roses outside the gate."],
    22: [31, "Vespera traces the current between the ballroom and the skull\u2019s seal.", "Her cuffs conduct the current sealing the doors.", "Ground the binding without harming the women.", "The current weakens when the circle answers together.", "Vespera grounds the final arc through an empty copper line."],
    23: [28, "Cami maps the gargoyles\u2019 patrols between the wings.", "She marked a private route out on the first night.", "Turn her solitary route into an exit for everyone.", "The gargoyles lose track of a moving circle.", "Cami burns her private map after guiding everyone home."],
    24: [26, "Sylvie tests landings where the floor disappears.", "The skull promised to restore a performance lost to injury.", "Trust her present body and find safe ground.", "The floor returns beneath a controlled landing.", "Sylvie lands on real ground and chooses her own future."],
    25: [29, "Belle identifies masks holding pieces of the captives\u2019 faces.", "The oldest mask was made from her likeness.", "Return each woman\u2019s face before it is replaced.", "A mask cracks when its owner rejects the assigned role.", "Belle leaves her porcelain double on the floor."],
    26: [28, "Zara tracks a hunter moving inside the trophy-room walls.", "It has been following her memories.", "Lead it away from the women approaching the gate.", "The hunter follows panic and loses a measured ginga.", "Zara leads the hunt into an empty wing and returns calmly."],
    27: [24, "Sanaa hears the crystals amplifying the skull\u2019s voice.", "Her first answer completed their binding resonance.", "Break the false harmony and return the women\u2019s voices.", "One clear, shared note cracks the atrium\u2019s resonance.", "Sanaa gives a clear note and the women answer around her."]
  };
  var FIGHTER_STORIES = Object.fromEntries(FIGHTERS.map((f) => {
    const [age, role, secret, goal, clue, ending] = STORY_DETAILS[f.id];
    return [f.id, { age, role, secret, goal, clue, ending }];
  }));
  var COMBO_WORDS = {
    1: ["Emerald Question", "Viper Thread", "Jade Double Answer", "Shadow Axe Return"],
    4: ["Glacial Step", "Ice Vein Sweep", "Frost False Entry", "Cobalt Breaker"],
    5: ["Tide Question", "Undertow Circle", "Teal Crosswind", "Cyclone Answer"],
    6: ["Ruby Short Game", "Red Earth Thread", "Cellblock Turn", "Ruby Heel Return"],
    8: ["Amber Gatekeeper", "Low Brass Thread", "Armory Feint", "Cartwheel Answer"],
    9: ["Holly Glass Step", "Winter Thread", "Mirror Side Game", "Sixth Bell Return"],
    10: ["Toledo Call", "Rockets Floor Game", "Living Room Feint", "Ellis Split Return"],
    11: ["Ninety-Eight Call", "Brasil Low Thread", "Missing Verse", "Star-Spangled Reply"],
    12: ["Prism Question", "Spectrum Sweep", "False Reflection", "White Light Return"],
    13: ["Ivory Echo", "Frosted Floor Thread", "Twin Mirror Game", "Giratorio Answer"],
    14: ["Mestre Question", "Temple Root Sweep", "Midnight Authority", "Unbound Circle"],
    16: ["Brass Escapement", "Clockwork Thread", "Missing Tooth Feint", "Steam Heel Reply"],
    17: ["Velvet Question", "Batwing Low Game", "Hidden Passage", "Night Wing Return"],
    18: ["Piston Entry", "Boiler Floor Thread", "Pressure Release", "Cogwheel Breaker"],
    19: ["Raven Call", "Belfry Low Thread", "Nameless Shadow", "Noir Wing Answer"],
    20: ["Aether Question", "Orbit Floor Game", "False Constellation", "Compass Reply"],
    21: ["Black Rose Entry", "Thorn Root Sweep", "Memory Vine Feint", "Lylith Return"],
    22: ["Volt Question", "Copper Ground Game", "Blue Arc Feint", "Baroque Discharge"],
    23: ["Camo Entry", "Gargoyle Low Thread", "Hidden Route", "Ochre Heel Return"],
    24: ["Slate First Step", "Shadow Floor Thread", "False Landing", "Gymnasium Reply"],
    25: ["Azure Question", "Porcelain Sweep", "Mask Exchange", "Ruffle Heel Return"],
    26: ["Leopard Stalk", "Trophy Floor Game", "Hunter Feint", "Pounce Return"],
    27: ["Cyan Clear Note", "Amethyst Thread", "Crystal False Answer", "Sanaa Resonance"]
  };
  function getFighterComboStyle(fighterId, buttonIndex, step = 0) {
    const n = Math.max(0, FIGHTERS.findIndex((f) => f.id === fighterId));
    const fighter = FIGHTERS[n];
    const b = Math.max(0, Math.min(3, Math.floor(buttonIndex)));
    const rowByStep = [(n + b) % 4, (Math.floor(n / 4) + b + 1) % 4, (Math.floor(n / 8) + b + 2) % 4];
    const base = KICK_COMBO_STYLES[rowByStep[Math.max(0, Math.min(2, Math.floor(step)))]];
    const speed = 0.91 + n % 7 * 0.027 + b * 9e-3;
    const force = 0.96 + n % 5 * 0.012;
    const stepDurations = rowByStep.map((r, i) => Number((KICK_COMBO_STYLES[r].stepDurations[i] * speed).toFixed(3)));
    const stepDamages = rowByStep.map((r, i) => Number((KICK_COMBO_STYLES[r].stepDamages[i] * force).toFixed(1)));
    return {
      ...base,
      index: b,
      code: KICK_COMBO_STYLES[b].code,
      keyHint: KICK_COMBO_STYLES[b].code,
      name: COMBO_WORDS[fighter.id][b],
      color: fighter.accentColor,
      hex: fighter.accentHex,
      stepDurations,
      stepDamages,
      rowByStep
    };
  }

  // src/input.ts
  var UnifiedInputManager = class {
    constructor() {
      __publicField(this, "prevState", {
        left: false,
        right: false,
        up: false,
        down: false,
        kick: false,
        confirm: false,
        back: false,
        pause: false,
        skill1: false,
        skill2: false,
        skill3: false,
        skill4: false,
        skill5: false
      });
      __publicField(this, "ltHeld", false);
      __publicField(this, "initialized", false);
      __publicField(this, "onFirstGestureCallbacks", []);
      __publicField(this, "gestureFired", false);
    }
    init() {
      if (this.initialized) return;
      this.initialized = true;
      window.addEventListener("gamepadconnected", () => this.fireGesture());
    }
    onFirstGesture(cb) {
      if (this.gestureFired) {
        cb();
        return;
      }
      this.onFirstGestureCallbacks.push(cb);
    }
    fireGesture() {
      if (this.gestureFired) return;
      this.gestureFired = true;
      for (const cb of this.onFirstGestureCallbacks) {
        try {
          cb();
        } catch {
        }
      }
      this.onFirstGestureCallbacks = [];
    }
    readGamepad() {
      const merged = {
        connected: false,
        name: "",
        left: false,
        right: false,
        up: false,
        down: false,
        a: false,
        b: false,
        x: false,
        y: false,
        lb: false,
        rb: false,
        lt: false,
        rt: false,
        back: false,
        start: false
      };
      if (typeof navigator === "undefined" || !navigator.getGamepads) return merged;
      let pads = [];
      try {
        pads = navigator.getGamepads();
      } catch {
        return merged;
      }
      let anyActive = false;
      for (let i = 0; i < pads.length; i++) {
        const pad = pads[i];
        if (!pad || !pad.connected) continue;
        if (!merged.connected || pad.mapping === "standard") {
          merged.connected = true;
          if (!merged.name || pad.mapping === "standard") {
            merged.name = pad.id || "Controller";
          }
        }
        const btn = (idx) => {
          const b = pad.buttons[idx];
          return !!(b && (b.pressed || b.value > 0.45));
        };
        const trigger = (idx) => {
          const b = pad.buttons[idx];
          return !!(b && (b.pressed || b.value > 0.3));
        };
        const ax0 = pad.axes[0] ?? 0;
        const ax1 = pad.axes[1] ?? 0;
        const stickDeadzone = 0.26;
        const isNonStandard = pad.mapping !== "standard";
        const isLogitechDirectInput = isNonStandard && /logitech|046d|dual action|rumblepad|f310|f510|f710/i.test(pad.id || "");
        const axes = isLogitechDirectInput && pad.axes.length === 6 ? 4 : 6;
        const hatX = isNonStandard ? pad.axes[axes] ?? 0 : 0;
        const hatY = isNonStandard ? pad.axes[axes + 1] ?? 0 : 0;
        let dpadUp = btn(12) || hatY < -0.5;
        let dpadDown = btn(13) || hatY > 0.5;
        let dpadLeft = btn(14) || hatX < -0.5;
        let dpadRight = btn(15) || hatX > 0.5;
        if (isNonStandard && pad.axes.length >= 10) {
          const pos = (pad.axes[9] + 1) * 3.5;
          const hat = Math.round(pos);
          if (hat >= 0 && hat < 8 && Math.abs(hat - pos) < 0.18) {
            dpadUp || (dpadUp = hat === 7 || hat <= 1);
            dpadRight || (dpadRight = hat >= 1 && hat <= 3);
            dpadDown || (dpadDown = hat >= 3 && hat <= 5);
            dpadLeft || (dpadLeft = hat >= 5);
          }
        }
        const pLeft = ax0 < -stickDeadzone || dpadLeft;
        const pRight = ax0 > stickDeadzone || dpadRight;
        const pUp = ax1 < -stickDeadzone || dpadUp;
        const pDown = ax1 > stickDeadzone || dpadDown;
        const pA = isLogitechDirectInput ? btn(1) : btn(0);
        const pB = isLogitechDirectInput ? btn(2) : btn(1);
        const pX = isLogitechDirectInput ? btn(0) : btn(2);
        const pY = btn(3);
        const pLb = btn(4);
        const pRb = btn(5);
        const pLt = trigger(6);
        const pRt = trigger(7);
        const pBack = btn(8);
        const pStart = btn(9);
        if (pLeft) merged.left = true;
        if (pRight) merged.right = true;
        if (pUp) merged.up = true;
        if (pDown) merged.down = true;
        if (pA) merged.a = true;
        if (pB) merged.b = true;
        if (pX) merged.x = true;
        if (pY) merged.y = true;
        if (pLb) merged.lb = true;
        if (pRb) merged.rb = true;
        if (pLt) merged.lt = true;
        if (pRt) merged.rt = true;
        if (pBack) merged.back = true;
        if (pStart) merged.start = true;
        if (pLeft || pRight || pUp || pDown || pA || pB || pX || pY || pLb || pRb || pLt || pRt || pBack || pStart) {
          anyActive = true;
        }
      }
      if (anyActive) this.fireGesture();
      return merged;
    }
    poll() {
      const gp = this.readGamepad();
      const { left, right, up, down, a: kick, b: skill1, x: skill2, y: skill3, lb: skill4, rb: skill5 } = gp;
      const confirm = gp.a || gp.start;
      const back = gp.b || gp.back;
      const pause = gp.start;
      const prompt = document.getElementById("controller");
      if (prompt && prompt.hidden !== gp.connected) prompt.hidden = gp.connected;
      const kickJustPressed = kick && !this.prevState.kick;
      const evadeJustPressed = skill4 && !this.prevState.skill4;
      let comboJustPressed = -1;
      if (skill1 && !this.prevState.skill1) comboJustPressed = 0;
      else if (skill2 && !this.prevState.skill2) comboJustPressed = 1;
      else if (skill3 && !this.prevState.skill3) comboJustPressed = 2;
      else if (skill5 && !this.prevState.skill5) comboJustPressed = 3;
      const snap = {
        left,
        right,
        up,
        down,
        kick,
        kickJustPressed,
        jumpJustPressed: up && !this.prevState.up,
        upJustPressed: up && !this.prevState.up,
        downJustPressed: down && !this.prevState.down,
        leftJustPressed: left && !this.prevState.left,
        rightJustPressed: right && !this.prevState.right,
        confirmJustPressed: confirm && !this.prevState.confirm,
        backJustPressed: back && !this.prevState.back,
        pauseJustPressed: pause && !this.prevState.pause,
        feintJustPressed: gp.lt && !this.ltHeld,
        evadeJustPressed,
        comboJustPressed,
        gamepadConnected: gp.connected,
        gamepadName: gp.name
      };
      this.ltHeld = gp.lt;
      this.prevState = {
        left,
        right,
        up,
        down,
        kick,
        confirm,
        back,
        pause,
        skill1,
        skill2,
        skill3,
        skill4,
        skill5
      };
      return snap;
    }
    resetEdges() {
      this.ltHeld = true;
      this.prevState = {
        left: true,
        right: true,
        up: true,
        down: true,
        kick: true,
        confirm: true,
        back: true,
        pause: true,
        skill1: true,
        skill2: true,
        skill3: true,
        skill4: true,
        skill5: true
      };
    }
  };
  var inputManager = new UnifiedInputManager();

  // src/display.ts
  var import_phaser = __toESM(require_phaser());
  var activeDpr = computeDpr();
  var textPatchInstalled = false;
  function computeDpr() {
    const raw = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    return Math.min(Math.max(raw, 1), 2);
  }
  function updateActiveDpr() {
    activeDpr = computeDpr();
    return activeDpr;
  }
  function getLogicalSize(scene) {
    const dpr = activeDpr;
    return {
      width: scene.scale.width / dpr,
      height: scene.scale.height / dpr,
      dpr
    };
  }
  function getLogicalSizeFromResize(size) {
    const dpr = activeDpr;
    return {
      width: size.width / dpr,
      height: size.height / dpr
    };
  }
  function applyHiDpiCamera(scene) {
    const cam = scene.cameras?.main;
    if (!cam) return;
    cam.setOrigin(0, 0);
    cam.setZoom(activeDpr);
  }
  function installHiDpiTextPatch() {
    if (textPatchInstalled) return;
    textPatchInstalled = true;
    const proto = import_phaser.default.GameObjects.GameObjectFactory.prototype;
    const origText = proto.text;
    proto.text = function(x, y, text, style) {
      const res = Math.max(activeDpr, 2);
      const mergedStyle = style ? style.resolution !== void 0 ? style : { ...style, resolution: res } : { resolution: res };
      return origText.call(this, x, y, text, mergedStyle);
    };
  }

  // src/scenes/GuideScene.ts
  var TABS = ["THE STORY", "FIGHTERS", "MOVES", "CONTROLS", "THE CASTLE", "OPTIONS"];
  var TECHNIQUES = ["Meia-lua", "Rasteira", "Chibata", "Martelo"];
  var GuideScene = class extends import_phaser2.default.Scene {
    constructor() {
      super({ key: "GuideScene" });
      __publicField(this, "tab", 0);
      __publicField(this, "fighterIndex", 0);
      __publicField(this, "scrollY", 0);
      __publicField(this, "maxScroll", 0);
      __publicField(this, "artwork");
      __publicField(this, "title");
      __publicField(this, "tabs");
      __publicField(this, "sectionTitle");
      __publicField(this, "body");
      __publicField(this, "footer");
      __publicField(this, "scrollHint");
      __publicField(this, "portrait");
      __publicField(this, "portraitCaption");
      __publicField(this, "portraitName");
      __publicField(this, "maskShape");
      __publicField(this, "contentTop", 0);
      __publicField(this, "contentHeight", 0);
      __publicField(this, "closing", false);
    }
    init(data) {
      this.fighterIndex = Math.max(0, FIGHTERS.findIndex((f) => f.id === data?.fighterId));
      this.tab = 0;
      this.scrollY = 0;
      this.closing = false;
    }
    create() {
      this.cameras.main.setBackgroundColor("#0c0913");
      this.artwork = this.add.graphics();
      this.title = this.add.text(0, 0, "THE RODA FIELD GUIDE", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "34px",
        color: "#ffd663"
      });
      this.tabs = TABS.map((label) => this.add.text(0, 0, label, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "14px",
        color: "#d5cbdc"
      }).setOrigin(0.5));
      this.sectionTitle = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "30px",
        color: "#ffdc78"
      });
      this.body = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "18px",
        color: "#f2e9e2",
        lineSpacing: 8,
        padding: { right: 8, bottom: 18 }
      });
      this.maskShape = this.add.graphics().setVisible(false);
      this.body.setMask(this.maskShape.createGeometryMask());
      const fighter = FIGHTERS[this.fighterIndex];
      this.portrait = this.add.sprite(0, 0, "ginga_" + fighter.id, 0).setOrigin(0.5, 240 / 256);
      this.portraitName = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "30px",
        color: "#ffffff",
        align: "center"
      }).setOrigin(0.5, 0);
      this.portraitCaption = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "14px",
        color: "#d8c9de",
        align: "center",
        lineSpacing: 4
      }).setOrigin(0.5, 0);
      this.footer = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "13px",
        color: "#f3dfa7",
        align: "center"
      }).setOrigin(0.5);
      this.scrollHint = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#d5b9e5",
        align: "right"
      }).setOrigin(1, 0.5);
      inputManager.resetEdges();
      this.scale.on("resize", this.layout, this);
      this.events.once("shutdown", () => this.scale.off("resize", this.layout, this));
      this.layout();
    }
    voicesEnabled() {
      try {
        return localStorage.getItem("roda_fighter_voices") !== "off";
      } catch {
        return true;
      }
    }
    toggleVoices() {
      try {
        localStorage.setItem("roda_fighter_voices", this.voicesEnabled() ? "off" : "on");
      } catch {
      }
      this.layout();
    }
    bodyCopy() {
      const f = FIGHTERS[this.fighterIndex];
      const story = FIGHTER_STORIES[f.id];
      const home = STAGES.find((s) => s.id === FIGHTER_HOME_STAGE_ID[f.id]);
      if (this.tab === 0) return {
        heading: "MIDNIGHT. ONE CASTLE. ONE RODA.",
        text: `Mestre Ankhara's summons pulls ${FIGHTERS.length} women from different places and eras into a castle caught at midnight. Its doors open to a game of questions, feints and answers. Every rival has a piece of the truth.

Keisha Ellis follows the broken rhythm from Toledo, Ohio. The castle's memory has reached her living room. She has to bring the women together before the spell makes them permanent inhabitants.

Choose any fighter and carry her story through the same ${TOTAL_FIGHTS}-bout journey. Her identity, techniques and reasons for entering the roda follow her into the confrontation with the Mestre.

THE ANGOLA FOUNDATION
Ginga keeps the body in motion. Negativa brings the game close to the floor. Rol\xEA carries a low escape into a new angle. Finta invites a false answer, opening the way for a counter.

This supernatural fighting game pairs those foundations with fantasy powers. Pay attention to distance, rhythm and the other woman's intention. The circle is a conversation.`
      };
      if (this.tab === 1) return {
        heading: f.name + "  /  " + String(this.fighterIndex + 1).padStart(2, "0") + " OF " + FIGHTERS.length,
        text: `${f.title}
${story?.age ? "Age " + story.age + "  \u2022  " : ""}${home?.name ?? "The castle roda"}

${f.bio}

HER PLACE IN THE STORY
${story?.role ?? "A summoned capoeirista seeking a way through the haunted castle."}

WHAT SHE WANTS
${story?.goal ?? "Free the women trapped inside the castle."}

WHAT SHE KNOWS
${story?.clue ?? "The curse responds to the rhythm of the roda."}

WHAT SHE HIDES
${story?.secret ?? "The castle has found something from her past."}

HER SIGNATURE
${f.kickName}

LB / RB opens the previous or next fighter's dossier.`
      };
      if (this.tab === 2) {
        const buttons = ["B", "X", "Y", "RB"];
        const combos = buttons.map((button, index) => {
          const style = getFighterComboStyle(f.id, index);
          const route = style.rowByStep?.map((row) => TECHNIQUES[row] ?? "Kick").join(" \u2192 ");
          const duration = style.stepDurations.reduce((sum, seconds) => sum + seconds, 0).toFixed(2);
          const damage = style.stepDamages.reduce((sum, value) => sum + value, 0);
          return `${button}  ${style.name}
${route ?? "Three linked strikes"}
${duration}s sequence  \u2022  up to ${damage}% damage before stage effects`;
        }).join("\n\n");
        return {
          heading: f.name + "  /  MOVE LIST",
          text: `A  ${f.kickName}
Her individual signature power move.

${combos}

DEFENSE INTO ATTACK
DOWN lowers you into negativa. LB performs an esquiva. DOWN + LB flows into a low rol\xEA. LT makes a finta.

A clean dodge of an incoming strike opens a short counter opportunity. Press A or a combo button promptly to answer before it closes. You still have to be close enough to hit.

High attacks can pass over low positions. A low sweep still threatens a crouching opponent. Use distance and esquiva to vary your answer.

LB / RB changes the fighter whose moves you are reading.`
        };
      }
      if (this.tab === 3) return {
        heading: "XBOX & LOGITECH CONTROLLERS",
        text: `D-PAD / LEFT STICK
Left and right move through the ginga. Up jumps. Down enters the low negativa.

A
Confirm a selection or perform the selected fighter's signature power move.

B / X / Y / RB
Four fighter-specific three-strike combinations. See MOVES for the selected fighter's exact list.

LB
Esquiva. Combine with DOWN for a grounded rol\xEA. Hold left or right as you press LB to choose your travel direction.

LT
Finta. Draw a reaction with a short false entry. Follow up with movement or an attack.

START
Pause during any fight. Resume, change fighter, or return to character select. Changing fighter preserves health, position, round score and castle progress.

CHARACTER SELECT
D-pad chooses fighters and settings. LB / RB turns roster pages. A / Start begins the campaign. X opens this guide.

CONNECTION
The game pauses if the controller disconnects. Reconnect an Xbox or Logitech pad, then confirm Resume. Logitech XInput and DirectInput mappings are supported.`
      };
      if (this.tab === 4) return {
        heading: `${TOTAL_FIGHTS} BOUTS THROUGH THE CASTLE`,
        text: `ONE MAIN CAMPAIGN
All ${FIGHTERS.length} fighters can enter the same castle journey. Choose your difficulty and round format in character select.

ROUND FORMATS
Auto increases from Best of 3 to Best of 5, 7 and 9 as you climb. Fixed Best of 3, 5, 7, 9 and 31 options keep the same format throughout the campaign. Best of 31 requires 16 round wins.

THE CASTLE HALLS
${STAGES.map((s, i) => String(i + 1).padStart(2, "0") + "  " + s.name).join("\n")}

Every hall belongs to the same haunted castle journey. The final roda settles the curse and leads into a comic epilogue.

CHANGING FIGHTER
Open Pause at any point in a bout and choose Change Fighter. Your new fighter inherits the current health and position. The opponent and story progress continue.`
      };
      return {
        heading: "THE OFFICIAL RODA GAME",
        text: `DARK RODA
${FIGHTERS.length} adult women. One supernatural Capoeira Angola campaign.

17+
Bloody violence, occult horror, supernatural peril and unsettling imagery. This age guidance is supplied by the creator.

FIGHTER VOICES  ${this.voicesEnabled() ? "ON" : "OFF"}
Press A to turn the fighter dialogue on or off. This preference is saved in this browser. The skull announcer, music and game effects retain their own behavior.

ART & AUDIO
Character art, stages, music and effects come from the creator's Dark RODA game materials. Additional movement art and dialogue support the official edition.

GAME ENGINE
Phaser. Engine and asset license notices are supplied with the game package.

OFFLINE PLAY
Use the official launch page's Download offline ZIP button. Extract the complete package and open Play RODA.html. Connect your controller before entering the castle.`
      };
    }
    layout() {
      if (!this.body) return;
      applyHiDpiCamera(this);
      const { width: w, height: h } = getLogicalSize(this);
      const compact = w < 900 || h < 620;
      const margin = Math.max(16, Math.min(34, w * 0.035));
      const top = compact ? 98 : 122;
      const bottom = h - (compact ? 45 : 54);
      const showPortrait = (this.tab === 1 || this.tab === 2) && w >= 680;
      const portraitWidth = showPortrait ? Math.min(275, w * 0.27) : 0;
      const contentX = margin + 24 + portraitWidth;
      const contentW = w - contentX - margin - 24;
      this.artwork.clear();
      this.artwork.fillStyle(1248542).fillRect(0, 0, w, h);
      this.artwork.lineStyle(1, 6637130).lineBetween(margin, compact ? 83 : 100, w - margin, compact ? 83 : 100);
      this.artwork.fillStyle(1774375).fillRoundedRect(margin, top, w - margin * 2, bottom - top, 9);
      this.artwork.lineStyle(1, 6175843).strokeRoundedRect(margin, top, w - margin * 2, bottom - top, 9);
      this.title.setPosition(margin, 15).setFontSize(compact ? 26 : 34);
      const tabY = compact ? 65 : 78;
      const tabW = (w - margin * 2) / TABS.length;
      for (let i = 0; i < this.tabs.length; i++) {
        const cx = margin + tabW * (i + 0.5);
        this.tabs[i].setPosition(cx, tabY).setFontSize(compact ? 11 : 14).setColor(i === this.tab ? "#ffe08a" : "#bbacc9");
        if (i === this.tab) this.artwork.fillStyle(15249980).fillRoundedRect(cx - tabW * 0.43, tabY + 13, tabW * 0.86, 3, 1);
      }
      const copy = this.bodyCopy();
      this.sectionTitle.setText(copy.heading).setFontSize(compact ? 23 : 29).setPosition(contentX, top + 17);
      this.sectionTitle.setScale(Math.min(1, contentW / Math.max(1, this.sectionTitle.width)));
      this.contentTop = top + (compact ? 58 : 66);
      this.contentHeight = Math.max(60, bottom - this.contentTop - 18);
      this.body.setFontSize(compact ? 15 : 18).setLineSpacing(compact ? 6 : 8).setWordWrapWidth(contentW).setText(copy.text);
      this.maxScroll = Math.max(0, this.body.height - this.contentHeight);
      this.scrollY = import_phaser2.default.Math.Clamp(this.scrollY, 0, this.maxScroll);
      this.body.setPosition(contentX, this.contentTop - this.scrollY);
      this.maskShape.clear().fillStyle(16777215).fillRect(contentX - 1, this.contentTop, contentW + 2, this.contentHeight);
      const f = FIGHTERS[this.fighterIndex];
      this.portrait.setVisible(showPortrait);
      this.portraitName.setVisible(showPortrait);
      this.portraitCaption.setVisible(showPortrait);
      if (showPortrait) {
        const cx = margin + portraitWidth * 0.5 + 10;
        const lowHeight = Math.min(255, Math.max(130, (bottom - top) * 0.57));
        this.portrait.setPosition(cx, top + 30 + lowHeight).setScale(lowHeight / 185);
        this.portraitName.setText(f.name).setPosition(cx, top + 48 + lowHeight).setFontSize(compact ? 22 : 28);
        this.portraitName.setScale(Math.min(1, (portraitWidth - 18) / Math.max(1, this.portraitName.width)));
        this.portraitCaption.setText(`${f.title}

LB / RB  CHANGE FIGHTER`).setPosition(cx, top + 84 + lowHeight).setFontSize(compact ? 12 : 14).setWordWrapWidth(portraitWidth - 16);
        this.artwork.lineStyle(1, 5978204).lineBetween(contentX - 15, top + 18, contentX - 15, bottom - 18);
      }
      const footer = "LEFT / RIGHT  TABS     UP / DOWN  SCROLL     B  RETURN" + (this.tab === 5 ? "     A  VOICES" : "");
      this.footer.setText(footer).setFontSize(compact ? 11 : 13).setPosition(w / 2, h - 23);
      this.footer.setScale(Math.min(1, (w - 24) / Math.max(1, this.footer.width)));
      this.scrollHint.setPosition(w - margin - 15, bottom - 9).setText(this.maxScroll > 0 ? this.scrollY < this.maxScroll ? "\u25BC MORE" : "\u25B2 TOP" : "");
    }
    close() {
      if (this.closing) return;
      this.closing = true;
      inputManager.resetEdges();
      this.scene.resume("MenuScene");
      this.scene.stop();
    }
    update(time, delta) {
      const input = inputManager.poll();
      if (this.closing || !input.gamepadConnected) return;
      if (input.backJustPressed || input.pauseJustPressed) {
        this.close();
        return;
      }
      if (input.leftJustPressed || input.rightJustPressed) {
        this.tab = (this.tab + (input.rightJustPressed ? 1 : -1) + TABS.length) % TABS.length;
        this.scrollY = 0;
        this.layout();
      }
      if ((this.tab === 1 || this.tab === 2) && (input.evadeJustPressed || input.comboJustPressed === 3)) {
        this.fighterIndex = (this.fighterIndex + (input.evadeJustPressed ? -1 : 1) + FIGHTERS.length) % FIGHTERS.length;
        this.scrollY = 0;
        this.layout();
      }
      if (this.tab === 5 && input.kickJustPressed) this.toggleVoices();
      if (input.up || input.down) {
        this.scrollY = import_phaser2.default.Math.Clamp(this.scrollY + (input.down ? 1 : -1) * Math.min(delta, 40) * 0.42, 0, this.maxScroll);
        this.body.y = this.contentTop - this.scrollY;
        this.scrollHint.setText(this.maxScroll > 0 ? this.scrollY < this.maxScroll ? "\u25BC MORE" : "\u25B2 TOP" : "");
      }
      const f = FIGHTERS[this.fighterIndex];
      const key = "ginga_" + f.id;
      if (this.portrait.visible && this.textures.exists(key)) {
        this.portrait.setTexture(key, Math.floor(time / 390) % 4);
      }
    }
  };

  // src/scenes/EndingComicScene.ts
  var import_phaser4 = __toESM(require_phaser());

  // src/audio.ts
  var import_phaser3 = __toESM(require_phaser());
  if (typeof window !== "undefined") {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx?.prototype?.close) {
      const closeFn = AudioCtx.prototype.close;
      if (!closeFn._pfGuarded) {
        const origClose = closeFn;
        const guardedClose = function() {
          if (this.state === "closed") {
            return Promise.resolve();
          }
          return origClose.call(this).catch((err) => {
            if (err instanceof DOMException && err.name === "InvalidStateError") {
              return;
            }
            throw err;
          });
        };
        guardedClose._pfGuarded = true;
        AudioCtx.prototype.close = guardedClose;
      }
    }
  }
  var ENVELOPE_FPS = 30;
  var AudioController = class {
    constructor() {
      __publicField(this, "bgm", null);
      __publicField(this, "currentBgmKey", "bgm");
      __publicField(this, "unlocked", false);
      __publicField(this, "kickVariantIdx", 0);
      __publicField(this, "muted", false);
      // Skull announcer real-time voice lip-sync state
      __publicField(this, "skullVoiceSound", null);
      __publicField(this, "skullVoiceEnvelope", null);
      __publicField(this, "skullEnvelopeCache", /* @__PURE__ */ new Map());
      __publicField(this, "skullVoiceElapsed", 0);
      __publicField(this, "skullVoiceDuration", 0);
      __publicField(this, "skullVoiceRate", 1.06);
      __publicField(this, "skullMouthSmoothed", 0);
      // Active fighter voice clips (e.g. Ivory's Chute Giratório) tracked so stage transitions never cut them off
      __publicField(this, "activeVoiceSounds", /* @__PURE__ */ new Set());
    }
    setBgmTrack(scene, trackKey) {
      const resolvedKey = scene.cache.audio.exists(trackKey) ? trackKey : "bgm";
      if (this.currentBgmKey === resolvedKey && this.bgm) {
        if (this.unlocked && !this.bgm.isPlaying && !this.muted) {
          this.bgm.play();
        }
        return;
      }
      this.currentBgmKey = resolvedKey;
      if (this.bgm) {
        try {
          this.bgm.stop();
          this.bgm.destroy();
        } catch {
        }
        this.bgm = null;
      }
      if (this.unlocked && scene.cache.audio.exists(resolvedKey)) {
        try {
          const vol = resolvedKey === "bgm" ? 0.28 : 0.34;
          this.bgm = scene.sound.add(resolvedKey, { loop: true, volume: vol });
          if (!this.muted) {
            this.bgm.play();
          }
        } catch {
        }
      }
    }
    unlockAndStartBgm(scene) {
      if (this.unlocked) {
        if (this.bgm && !this.bgm.isPlaying && !this.muted) {
          this.bgm.play();
        } else if (!this.bgm && scene.cache.audio.exists(this.currentBgmKey)) {
          this.setBgmTrack(scene, this.currentBgmKey);
        }
        return;
      }
      this.unlocked = true;
      try {
        const sm = scene.sound;
        if (sm?.context && sm.context.state === "suspended") {
          sm.context.resume().catch(() => {
          });
        }
        const key = scene.cache.audio.exists(this.currentBgmKey) ? this.currentBgmKey : "bgm";
        if (!this.bgm && scene.cache.audio.exists(key)) {
          const vol = key === "bgm" ? 0.28 : 0.34;
          this.bgm = scene.sound.add(key, { loop: true, volume: vol });
          if (!this.muted) {
            this.bgm.play();
          }
        }
      } catch {
      }
    }
    playSfx(scene, key, volume = 0.72, rate = 1) {
      if (this.muted) return;
      try {
        if (!scene.cache.audio.exists(key)) return;
        scene.sound.play(key, { volume, rate });
      } catch {
      }
    }
    /**
     * Plays a tracked voice SFX clip (e.g. fighter callout) so stage transitions can wait until it completes.
     */
    playVoiceSfx(scene, key, volume = 1, rate = 1) {
      if (this.muted) return;
      try {
        if (!scene.cache.audio.exists(key)) return;
        const snd = scene.sound.add(key, { volume, rate });
        this.activeVoiceSounds.add(snd);
        const cleanup = () => {
          this.activeVoiceSounds.delete(snd);
          try {
            snd.destroy();
          } catch {
          }
        };
        snd.once("complete", cleanup);
        snd.once("stop", cleanup);
        snd.play();
      } catch {
      }
    }
    /**
     * Plays a skull announcer voice clip and extracts its real-time AudioBuffer RMS amplitude envelope
     * so the skull's jaw opens/closes strictly in sync with every spoken syllable & cackle.
     * Returns the effective clip duration in seconds.
     */
    playSkullVoice(scene, key, fallbackText, volume = 0.94, rate = 1.06) {
      this.stopSkullVoice();
      this.skullVoiceRate = rate;
      this.skullVoiceElapsed = 0;
      this.skullMouthSmoothed = 0;
      let env = this.skullEnvelopeCache.get(key) ?? null;
      if (!env && scene.cache.audio.exists(key)) {
        const cached = scene.cache.audio.get(key);
        if (cached && typeof cached.getChannelData === "function" && cached.length > 0) {
          env = this.buildAmplitudeEnvelope(cached);
          this.skullEnvelopeCache.set(key, env);
        }
      }
      if (env && env.length > 0) {
        this.skullVoiceEnvelope = env;
        this.skullVoiceDuration = env.length / ENVELOPE_FPS / rate;
      } else {
        const fb = this.buildTextSyllableEnvelope(fallbackText);
        this.skullVoiceEnvelope = fb;
        this.skullVoiceDuration = fb.length / ENVELOPE_FPS;
      }
      if (!this.muted) {
        try {
          if (scene.cache.audio.exists(key)) {
            const snd = scene.sound.add(key, { volume, rate });
            this.skullVoiceSound = snd;
            const finish = () => {
              if (this.skullVoiceSound === snd) {
                this.skullVoiceSound = null;
                this.skullVoiceElapsed = this.skullVoiceDuration;
              }
              try {
                snd.destroy();
              } catch {
              }
            };
            snd.once("complete", finish);
            snd.once("stop", finish);
            snd.play();
          }
        } catch {
        }
      }
      return this.skullVoiceDuration;
    }
    stopSkullVoice() {
      if (this.skullVoiceSound) {
        try {
          this.skullVoiceSound.stop();
          this.skullVoiceSound.destroy();
        } catch {
        }
        this.skullVoiceSound = null;
      }
      this.skullVoiceEnvelope = null;
      this.skullVoiceElapsed = 0;
      this.skullVoiceDuration = 0;
      this.skullMouthSmoothed = 0;
    }
    pauseVoices(paused) {
      for (const snd of [this.skullVoiceSound, ...this.activeVoiceSounds]) {
        if (paused && snd?.isPlaying) snd.pause();
        if (!paused && snd?.isPaused) snd.resume();
      }
    }
    stopAllVoices() {
      this.stopSkullVoice();
      for (const snd of Array.from(this.activeVoiceSounds)) {
        try {
          snd.stop();
          snd.destroy();
        } catch {
        }
      }
      this.activeVoiceSounds.clear();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            window.speechSynthesis.cancel();
          }
        } catch {
        }
      }
    }
    isSkullSpeaking() {
      if (this.skullVoiceSound && this.skullVoiceSound.isPlaying) return true;
      return this.skullVoiceEnvelope !== null && this.skullVoiceElapsed < this.skullVoiceDuration;
    }
    /**
     * Returns true while any Skull Announcer clip, tracked fighter voice SFX,
     * or browser SpeechSynthesis utterance is still actively playing.
     */
    isAnyVoicePlaying() {
      if (this.isSkullSpeaking()) return true;
      for (const snd of Array.from(this.activeVoiceSounds)) {
        if (snd.isPlaying) return true;
        this.activeVoiceSounds.delete(snd);
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
            return true;
          }
        } catch {
        }
      }
      return false;
    }
    /**
     * Samples the real-time voice loudness envelope (0..1) for the skull's jaw open/close animation.
     */
    getSkullMouthOpenness(dt) {
      if (!this.skullVoiceEnvelope || this.skullVoiceDuration <= 0) {
        this.skullMouthSmoothed = Math.max(0, this.skullMouthSmoothed - dt * 14);
        return this.skullMouthSmoothed;
      }
      this.skullVoiceElapsed += dt;
      let sampleTimeSec = this.skullVoiceElapsed * this.skullVoiceRate;
      if (this.skullVoiceSound && this.skullVoiceSound.isPlaying) {
        const seek = this.skullVoiceSound.seek;
        if (typeof seek === "number" && seek >= 0) {
          sampleTimeSec = seek;
        }
      }
      const idx = Math.floor(sampleTimeSec * ENVELOPE_FPS);
      let target = 0;
      if (idx >= 0 && idx < this.skullVoiceEnvelope.length) {
        target = this.skullVoiceEnvelope[idx];
      } else if (!this.skullVoiceSound || !this.skullVoiceSound.isPlaying) {
        this.skullVoiceEnvelope = null;
      }
      const speed = target > this.skullMouthSmoothed ? 28 : 18;
      this.skullMouthSmoothed = import_phaser3.default.Math.Linear(this.skullMouthSmoothed, target, Math.min(1, dt * speed));
      return this.skullMouthSmoothed;
    }
    buildAmplitudeEnvelope(buffer) {
      const data = buffer.getChannelData(0);
      const hop = Math.max(1, Math.floor(buffer.sampleRate / ENVELOPE_FPS));
      const numFrames = Math.max(1, Math.ceil(data.length / hop));
      const raw = new Float32Array(numFrames);
      let maxRms = 1e-4;
      for (let i = 0; i < numFrames; i++) {
        const start = i * hop;
        const end = Math.min(data.length, start + hop);
        let sumSq = 0;
        for (let j = start; j < end; j++) {
          const v = data[j];
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / Math.max(1, end - start));
        raw[i] = rms;
        if (rms > maxRms) maxRms = rms;
      }
      const out = new Float32Array(numFrames);
      for (let i = 0; i < numFrames; i++) {
        const norm = raw[i] / maxRms;
        if (norm < 0.09) {
          out[i] = 0;
        } else {
          out[i] = Math.min(1, Math.pow((norm - 0.09) / 0.72, 0.72));
        }
      }
      return out;
    }
    buildTextSyllableEnvelope(text) {
      const clean = text.toUpperCase();
      const samples = [];
      const vowels = /* @__PURE__ */ new Set(["A", "E", "I", "O", "U", "Y"]);
      for (let i = 0; i < clean.length; i++) {
        const ch = clean[i];
        if (ch === " " || ch === "," || ch === "!" || ch === "." || ch === "\u2014") {
          samples.push(0, 0, 0);
        } else if (vowels.has(ch)) {
          samples.push(0.95, 0.75);
        } else {
          samples.push(0.28);
        }
      }
      return new Float32Array(samples.length > 0 ? samples : [0]);
    }
    playSwordSlash(scene, stepNumber = 1, isHit = false) {
      if (this.muted) return;
      const keys = ["sword_slash_1", "sword_slash_2", "sword_slash_3"];
      const key = keys[Math.max(0, Math.min(2, stepNumber - 1))];
      const rate = stepNumber === 2 ? 1.08 : stepNumber >= 3 ? 0.92 : 1;
      try {
        if (scene.cache.audio.exists(key)) {
          scene.sound.play(key, { volume: isHit ? 0.95 : 0.72, rate });
        }
        if (isHit && scene.cache.audio.exists("crunch_hit")) {
          scene.sound.play("crunch_hit", { volume: stepNumber >= 3 ? 0.78 : 0.55, rate: 1.08 });
        }
      } catch {
      }
    }
    playKungFuKick(scene, hitNumber = 1) {
      if (this.muted) return;
      const keys = ["kungfu_kick_1", "kungfu_kick_2", "kungfu_kick_3"];
      const idx = (this.kickVariantIdx + Math.max(0, hitNumber - 1)) % keys.length;
      if (hitNumber === 1) {
        this.kickVariantIdx = (this.kickVariantIdx + 1) % keys.length;
      }
      const key = keys[idx];
      let rate = import_phaser3.default.Math.FloatBetween(0.96, 1.03);
      let volumeScale = 1.35;
      if (hitNumber === 2) {
        rate = import_phaser3.default.Math.FloatBetween(1.06, 1.13);
        volumeScale = 1.48;
      } else if (hitNumber >= 3) {
        rate = import_phaser3.default.Math.FloatBetween(0.88, 0.94);
        volumeScale = 1.65;
      }
      try {
        const chosenKey = scene.cache.audio.exists(key) ? key : "crunch_hit";
        if (!scene.cache.audio.exists(chosenKey)) return;
        const isWebAudio = "context" in scene.sound;
        scene.sound.play(chosenKey, { volume: isWebAudio ? volumeScale : 1, rate });
        if (!isWebAudio) {
          scene.sound.play(chosenKey, { volume: 0.85, rate: rate * 0.98 });
        }
        if (hitNumber >= 3 && chosenKey !== "crunch_hit" && scene.cache.audio.exists("crunch_hit")) {
          scene.sound.play("crunch_hit", { volume: isWebAudio ? 0.68 : 0.6, rate: 0.92 });
        }
      } catch {
      }
    }
    getWebAudioContext(scene) {
      if (this.muted) return null;
      try {
        const sm = scene.sound;
        const ctx = sm?.context;
        if (!ctx || ctx.state === "closed") return null;
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {
          });
        }
        return ctx;
      } catch {
        return null;
      }
    }
    /**
     * Synthesized Web Audio sci-fi purple plasma blade deploy sound (ignition whoosh + energy hum).
     */
    playPlasmaBladeDeploy(scene, robotic = false) {
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.36, now);
        master.connect(ctx.destination);
        const noiseLen = Math.floor(ctx.sampleRate * 0.2);
        const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < noiseLen; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.45));
        }
        const noiseSrc = ctx.createBufferSource();
        noiseSrc.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.Q.setValueAtTime(2.6, now);
        bp.frequency.setValueAtTime(850, now);
        bp.frequency.exponentialRampToValueAtTime(3400, now + 0.065);
        bp.frequency.exponentialRampToValueAtTime(1250, now + 0.19);
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(1e-3, now);
        noiseGain.gain.linearRampToValueAtTime(0.75, now + 0.015);
        noiseGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.19);
        noiseSrc.connect(bp).connect(noiseGain).connect(master);
        noiseSrc.start(now);
        noiseSrc.stop(now + 0.2);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.Q.setValueAtTime(4.2, now);
        lp.frequency.setValueAtTime(320, now);
        lp.frequency.exponentialRampToValueAtTime(2100, now + 0.09);
        lp.frequency.exponentialRampToValueAtTime(760, now + 0.3);
        const humGain = ctx.createGain();
        humGain.gain.setValueAtTime(1e-3, now);
        humGain.gain.linearRampToValueAtTime(0.46, now + 0.028);
        humGain.gain.setValueAtTime(0.36, now + 0.14);
        humGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.32);
        lp.connect(humGain).connect(master);
        const osc1 = ctx.createOscillator();
        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(robotic ? 112 : 96, now);
        osc1.frequency.exponentialRampToValueAtTime(robotic ? 196 : 168, now + 0.11);
        osc1.frequency.exponentialRampToValueAtTime(robotic ? 156 : 138, now + 0.3);
        const osc2 = ctx.createOscillator();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(robotic ? 168 : 144, now);
        osc2.frequency.exponentialRampToValueAtTime(robotic ? 294 : 252, now + 0.11);
        osc2.frequency.exponentialRampToValueAtTime(robotic ? 234 : 207, now + 0.3);
        osc1.connect(lp);
        osc2.connect(lp);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.33);
        osc2.stop(now + 0.33);
        const chirp = ctx.createOscillator();
        chirp.type = "sine";
        chirp.frequency.setValueAtTime(robotic ? 1480 : 1120, now + 0.01);
        chirp.frequency.exponentialRampToValueAtTime(robotic ? 760 : 580, now + 0.13);
        const chirpGain = ctx.createGain();
        chirpGain.gain.setValueAtTime(1e-3, now + 0.01);
        chirpGain.gain.linearRampToValueAtTime(robotic ? 0.28 : 0.18, now + 0.025);
        chirpGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.14);
        chirp.connect(chirpGain).connect(master);
        chirp.start(now + 0.01);
        chirp.stop(now + 0.15);
      } catch {
      }
    }
    /**
     * Synthesized Web Audio cybernetic repulsor Kinetic Push shockwave SFX (combo breaker / pushback pulse).
     */
    playKineticPush(scene, robotic = true) {
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.46, now);
        master.connect(ctx.destination);
        const sub = ctx.createOscillator();
        sub.type = "sine";
        sub.frequency.setValueAtTime(195, now);
        sub.frequency.exponentialRampToValueAtTime(42, now + 0.28);
        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(1e-3, now);
        subGain.gain.linearRampToValueAtTime(0.95, now + 0.012);
        subGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.3);
        sub.connect(subGain).connect(master);
        sub.start(now);
        sub.stop(now + 0.31);
        const wave = ctx.createOscillator();
        wave.type = robotic ? "sawtooth" : "triangle";
        wave.frequency.setValueAtTime(robotic ? 880 : 680, now);
        wave.frequency.exponentialRampToValueAtTime(165, now + 0.32);
        const lfo = ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(34, now);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(65, now);
        lfo.connect(lfoGain).connect(wave.frequency);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.Q.setValueAtTime(3.2, now);
        bp.frequency.setValueAtTime(1050, now);
        bp.frequency.exponentialRampToValueAtTime(260, now + 0.32);
        const waveGain = ctx.createGain();
        waveGain.gain.setValueAtTime(1e-3, now);
        waveGain.gain.linearRampToValueAtTime(0.58, now + 0.02);
        waveGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.34);
        wave.connect(bp).connect(waveGain).connect(master);
        lfo.start(now);
        wave.start(now);
        lfo.stop(now + 0.35);
        wave.stop(now + 0.35);
        const len = Math.floor(ctx.sampleRate * 0.24);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.42));
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(3e3, now);
        lp.frequency.exponentialRampToValueAtTime(340, now + 0.23);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(1e-3, now);
        nGain.gain.linearRampToValueAtTime(0.52, now + 0.014);
        nGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.24);
        src.connect(lp).connect(nGain).connect(master);
        src.start(now);
        src.stop(now + 0.25);
      } catch {
      }
    }
    /**
     * Synthesized robotic servo motor whirr + metallic boot footstep clank for Chrome-7 walking.
     */
    playMechaServoStep(scene, stepIdx = 0) {
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const alt = stepIdx % 2 === 0 ? 1 : 1.09;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.24, now);
        master.connect(ctx.destination);
        const servo = ctx.createOscillator();
        servo.type = "sawtooth";
        servo.frequency.setValueAtTime(240 * alt, now);
        servo.frequency.exponentialRampToValueAtTime(410 * alt, now + 0.045);
        servo.frequency.exponentialRampToValueAtTime(190 * alt, now + 0.095);
        const servoFilter = ctx.createBiquadFilter();
        servoFilter.type = "bandpass";
        servoFilter.Q.setValueAtTime(4.5, now);
        servoFilter.frequency.setValueAtTime(620 * alt, now);
        servoFilter.frequency.exponentialRampToValueAtTime(1150 * alt, now + 0.05);
        const servoGain = ctx.createGain();
        servoGain.gain.setValueAtTime(1e-3, now);
        servoGain.gain.linearRampToValueAtTime(0.45, now + 0.015);
        servoGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.1);
        servo.connect(servoFilter).connect(servoGain).connect(master);
        servo.start(now);
        servo.stop(now + 0.11);
        const clank = ctx.createOscillator();
        clank.type = "triangle";
        clank.frequency.setValueAtTime(155 * alt, now + 0.03);
        clank.frequency.exponentialRampToValueAtTime(68, now + 0.09);
        const clankGain = ctx.createGain();
        clankGain.gain.setValueAtTime(1e-3, now + 0.03);
        clankGain.gain.linearRampToValueAtTime(0.65, now + 0.036);
        clankGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.1);
        clank.connect(clankGain).connect(master);
        clank.start(now + 0.03);
        clank.stop(now + 0.11);
      } catch {
      }
    }
    /**
     * Subtle robotic synthesized vocoder/telemetry chirp for Chrome-7 combat actions.
     */
    playMechaVoiceChirp(scene, kind = "attack") {
      const ctx = this.getWebAudioContext(scene);
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.18, now);
        master.connect(ctx.destination);
        const osc = ctx.createOscillator();
        osc.type = "square";
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.Q.setValueAtTime(6, now);
        if (kind === "attack") {
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + 0.065);
          bp.frequency.setValueAtTime(1200, now);
        } else if (kind === "block") {
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.exponentialRampToValueAtTime(990, now + 0.055);
          bp.frequency.setValueAtTime(1600, now);
        } else {
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(190, now + 0.11);
          bp.frequency.setValueAtTime(800, now);
        }
        const g = ctx.createGain();
        g.gain.setValueAtTime(1e-3, now);
        g.gain.linearRampToValueAtTime(0.5, now + 0.012);
        g.gain.exponentialRampToValueAtTime(1e-3, now + (kind === "hit" ? 0.12 : 0.08));
        osc.connect(bp).connect(g).connect(master);
        osc.start(now);
        osc.stop(now + 0.13);
      } catch {
      }
    }
    toggleMute(scene) {
      this.muted = !this.muted;
      scene.sound.mute = this.muted;
      return this.muted;
    }
  };
  var audio = new AudioController();

  // src/scenes/EndingComicScene.ts
  var EndingComicScene = class extends import_phaser4.default.Scene {
    constructor() {
      super({ key: "EndingComicScene" });
      __publicField(this, "run");
      __publicField(this, "heroDef");
      __publicField(this, "rivalDef");
      __publicField(this, "panels", []);
      __publicField(this, "panelIdx", 0);
      __publicField(this, "transitionLock", false);
      // Display objects
      __publicField(this, "bgPaper");
      __publicField(this, "headerBar");
      __publicField(this, "issueTitleTxt");
      __publicField(this, "pageCounterTxt");
      __publicField(this, "panelShadow");
      __publicField(this, "panelFrame");
      __publicField(this, "panelImage");
      __publicField(this, "captionGfx");
      __publicField(this, "captionTxt");
      __publicField(this, "speechGfx");
      __publicField(this, "speechSpeakerTxt");
      __publicField(this, "speechBodyTxt");
      __publicField(this, "sfxBurstGfx");
      __publicField(this, "sfxBurstTxt");
      __publicField(this, "prevBtn");
      __publicField(this, "prevBtnTxt");
      __publicField(this, "nextBtn");
      __publicField(this, "nextBtnTxt");
      __publicField(this, "skipBtn");
      __publicField(this, "skipBtnTxt");
      __publicField(this, "hintTxt");
      __publicField(this, "dotIndicators", []);
      __publicField(this, "onResizeBound");
    }
    init(data) {
      this.run = data?.run ? { ...data.run } : {
        playerFighterId: 10,
        difficulty: "normal",
        seriesMode: "auto",
        fightIndex: TOTAL_FIGHTS,
        wins: TOTAL_FIGHTS,
        losses: 0,
        totalKicksLanded: TOTAL_FIGHTS * 10,
        totalBlocks: 0,
        finalChallengerId: ANKHARA_FIGHTER_ID
      };
      this.heroDef = getFighterDefById(this.run.playerFighterId);
      const defaultRivalId = this.heroDef.id === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
      const rivalId = this.run.finalChallengerId && this.run.finalChallengerId !== this.heroDef.id ? this.run.finalChallengerId : defaultRivalId;
      this.rivalDef = getFighterDefById(rivalId);
      this.panels = getEndingComicPanels(this.heroDef, this.rivalDef);
      this.panelIdx = 0;
      this.transitionLock = false;
      this.dotIndicators = [];
    }
    preload() {
      let queued = 0;
      for (const p of this.panels) {
        if (!this.textures.exists(p.textureKey)) {
          this.load.image(p.textureKey, p.assetPath);
          queued++;
        }
      }
      if (queued > 0) {
        applyHiDpiCamera(this);
        const { width: w, height: h } = getLogicalSize(this);
        const bg = this.add.rectangle(w / 2, h / 2, w, h, 591377);
        const txt = this.add.text(w / 2, h / 2, "INKING FINAL ISSUE...", {
          fontFamily: "Bangers, Georgia, serif",
          fontSize: "38px",
          color: "#fde047",
          stroke: "#090611",
          strokeThickness: 7
        }).setOrigin(0.5);
        this.load.once("complete", () => {
          bg.destroy();
          txt.destroy();
        });
      }
    }
    create() {
      inputManager.init();
      inputManager.resetEdges();
      audio.playSfx(this, "victory_fanfare", 0.72);
      if (window.game) {
        window.game.state.screen = "gameover";
        window.game.state.wins = this.run.wins;
        window.game.state.losses = this.run.losses;
      }
      this.bgPaper = this.add.rectangle(0, 0, 1280, 720, 1445924).setDepth(0);
      this.headerBar = this.add.rectangle(0, 0, 1280, 52, 591377, 0.96).setDepth(10);
      this.issueTitleTxt = this.add.text(0, 0, "DARK RODA \u2022 FINAL ISSUE #27 \u2014 EPILOGUE", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "28px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 6
      }).setOrigin(0, 0.5).setDepth(12);
      this.pageCounterTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "14px",
        color: "#fef3c7"
      }).setOrigin(1, 0.5).setDepth(12);
      this.panelShadow = this.add.rectangle(0, 0, 960, 480, 262664, 0.95).setDepth(2);
      this.panelFrame = this.add.rectangle(0, 0, 960, 480, 16708551, 1).setStrokeStyle(6, 591377, 1).setDepth(3);
      const firstKey = this.panels[0]?.textureKey ?? "stage_12";
      this.panelImage = this.add.image(0, 0, this.textures.exists(firstKey) ? firstKey : "stage_12").setOrigin(0.5).setDepth(5);
      this.captionGfx = this.add.graphics().setDepth(18);
      this.captionTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "13.5px",
        color: "#090611",
        align: "left",
        wordWrap: { width: 520 }
      }).setOrigin(0, 0).setDepth(19);
      this.speechGfx = this.add.graphics().setDepth(20);
      this.speechSpeakerTxt = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "16px",
        color: "#090611"
      }).setOrigin(0.5).setDepth(21);
      this.speechBodyTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12.5px",
        color: "#0f172a",
        align: "center",
        wordWrap: { width: 420 }
      }).setOrigin(0.5).setDepth(21);
      this.sfxBurstGfx = this.add.graphics().setDepth(22);
      this.sfxBurstTxt = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "26px",
        color: "#090611",
        stroke: "#fef08a",
        strokeThickness: 4
      }).setOrigin(0.5).setAngle(-8).setDepth(23);
      for (let i = 0; i < this.panels.length; i++) {
        const dot = this.add.circle(0, 0, 6, 4674921).setStrokeStyle(2, 591377).setDepth(25);
        this.dotIndicators.push(dot);
      }
      this.prevBtn = this.add.rectangle(0, 0, 150, 44, 3359061).setStrokeStyle(3, 591377).setDepth(24);
      this.prevBtnTxt = this.add.text(0, 0, "< PREV", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "20px",
        color: "#f8fafc"
      }).setOrigin(0.5).setDepth(25);
      this.nextBtn = this.add.rectangle(0, 0, 240, 44, 16436245).setStrokeStyle(3.5, 591377).setDepth(24);
      this.nextBtnTxt = this.add.text(0, 0, "NEXT PANEL >", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "21px",
        color: "#090611"
      }).setOrigin(0.5).setDepth(25);
      this.skipBtn = this.add.rectangle(0, 0, 150, 44, 1976635).setStrokeStyle(3, 591377).setDepth(24);
      this.skipBtnTxt = this.add.text(0, 0, "Y   SUMMARY", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "18px",
        color: "#cbd5e1"
      }).setOrigin(0.5).setDepth(25);
      this.hintTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "10.5px",
        color: "#cbd5e1",
        align: "center"
      }).setOrigin(0.5).setDepth(25);
      applyHiDpiCamera(this);
      const { width: initW, height: initH } = getLogicalSize(this);
      this.renderPanel(initW, initH);
      this.onResizeBound = (size) => {
        applyHiDpiCamera(this);
        const { width, height } = getLogicalSizeFromResize(size);
        this.renderPanel(width, height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
    }
    previousPanel() {
      if (this.transitionLock || this.panelIdx <= 0) return;
      this.panelIdx--;
      audio.playSfx(this, "menu_move", 0.65);
      const { width, height } = getLogicalSize(this);
      this.renderPanel(width, height);
    }
    advancePanel() {
      if (this.transitionLock) return;
      if (this.panelIdx < this.panels.length - 1) {
        this.panelIdx++;
        audio.playSfx(this, "menu_confirm", 0.65);
        const { width, height } = getLogicalSize(this);
        this.renderPanel(width, height);
      } else {
        this.proceedToSummary();
      }
    }
    proceedToSummary() {
      if (this.transitionLock) return;
      this.transitionLock = true;
      audio.playSfx(this, "menu_confirm", 0.78);
      this.scene.start("EndingScene", { run: this.run });
    }
    renderPanel(w, h) {
      const compact = h < 500 || w < 860;
      const panel = this.panels[this.panelIdx] ?? this.panels[0];
      if (!panel) return;
      this.bgPaper.setPosition(w / 2, h / 2).setSize(w, h);
      const headerH = compact ? 38 : 48;
      this.headerBar.setPosition(w / 2, headerH / 2).setSize(w, headerH);
      this.issueTitleTxt.setPosition(compact ? 14 : 24, headerH / 2).setFontSize(compact ? 17 : 25).setText(`DARK RODA \u2022 FINAL ISSUE #27 \u2014 ${panel.chapterTitle}`);
      this.pageCounterTxt.setPosition(w - (compact ? 14 : 24), headerH / 2).setFontSize(compact ? 11 : 13.5).setText(`PANEL ${this.panelIdx + 1} / ${this.panels.length}`);
      const bottomReserve = compact ? 74 : 92;
      const availW = Math.min(w - (compact ? 24 : 56), 1120);
      const availH = Math.max(160, h - headerH - bottomReserve - (compact ? 16 : 26));
      const aspect = 16 / 9;
      let frameW = availW;
      let frameH = frameW / aspect;
      if (frameH > availH) {
        frameH = availH;
        frameW = frameH * aspect;
      }
      const panelCx = Math.round(w / 2);
      const panelCy = Math.round(headerH + (compact ? 10 : 14) + availH / 2);
      const borderPad = compact ? 6 : 10;
      this.panelShadow.setPosition(panelCx + 7, panelCy + 7).setSize(frameW + borderPad * 2, frameH + borderPad * 2);
      this.panelFrame.setPosition(panelCx, panelCy).setSize(frameW + borderPad * 2, frameH + borderPad * 2);
      const texKey = this.textures.exists(panel.textureKey) ? panel.textureKey : "stage_12";
      this.panelImage.setTexture(texKey).setPosition(panelCx, panelCy).setDisplaySize(frameW, frameH);
      const capWrapW = Math.min(frameW * 0.56, compact ? 290 : 480);
      this.captionTxt.setText(panel.caption).setFontSize(compact ? 10 : 13).setWordWrapWidth(capWrapW);
      const capPadX = compact ? 10 : 14;
      const capPadY = compact ? 6 : 9;
      const capW = this.captionTxt.width + capPadX * 2;
      const capH = this.captionTxt.height + capPadY * 2;
      const capX = Math.round(panelCx - frameW / 2 + (compact ? 10 : 16));
      const capY = Math.round(panelCy - frameH / 2 + (compact ? 10 : 16));
      this.captionTxt.setPosition(capX + capPadX, capY + capPadY);
      this.captionGfx.clear();
      this.captionGfx.fillStyle(591377, 0.92);
      this.captionGfx.fillRect(capX + 4, capY + 4, capW, capH);
      this.captionGfx.fillStyle(16707722, 0.98);
      this.captionGfx.lineStyle(3, 591377, 1);
      this.captionGfx.fillRect(capX, capY, capW, capH);
      this.captionGfx.strokeRect(capX, capY, capW, capH);
      const sfxCx = Math.round(panelCx + frameW / 2 - (compact ? 64 : 96));
      const sfxCy = Math.round(panelCy - frameH / 2 + (compact ? 38 : 54));
      this.sfxBurstTxt.setText(panel.sfxWord).setFontSize(compact ? 18 : 26).setPosition(sfxCx, sfxCy);
      this.sfxBurstGfx.clear();
      const spikes = 12;
      const outerRx = Math.max(compact ? 42 : 62, this.sfxBurstTxt.width * 0.68);
      const outerRy = compact ? 24 : 34;
      this.sfxBurstGfx.fillStyle(panel.accentColor, 0.96);
      this.sfxBurstGfx.lineStyle(3, 591377, 1);
      this.sfxBurstGfx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const a = i / (spikes * 2) * Math.PI * 2;
        const mult = i % 2 === 0 ? 1 : 0.72;
        const px = sfxCx + Math.cos(a) * outerRx * mult;
        const py = sfxCy + Math.sin(a) * outerRy * mult;
        if (i === 0) this.sfxBurstGfx.moveTo(px, py);
        else this.sfxBurstGfx.lineTo(px, py);
      }
      this.sfxBurstGfx.closePath();
      this.sfxBurstGfx.fillPath();
      this.sfxBurstGfx.strokePath();
      const spWrapW = Math.min(frameW * 0.54, compact ? 260 : 440);
      this.speechSpeakerTxt.setText(panel.speaker).setFontSize(compact ? 12 : 15);
      this.speechBodyTxt.setText(panel.speech).setFontSize(compact ? 10 : 12.5).setWordWrapWidth(spWrapW);
      const spPadX = compact ? 12 : 16;
      const spPadY = compact ? 7 : 10;
      const nameGap = compact ? 16 : 20;
      const spW = Math.max(this.speechSpeakerTxt.width, this.speechBodyTxt.width) + spPadX * 2;
      const spH = nameGap + this.speechBodyTxt.height + spPadY * 2;
      const spCx = Math.round(panelCx + frameW / 2 - spW / 2 - (compact ? 12 : 18));
      const spCy = Math.round(panelCy + frameH / 2 - spH / 2 - (compact ? 10 : 16));
      this.speechSpeakerTxt.setPosition(spCx, spCy - spH / 2 + spPadY + 6);
      this.speechBodyTxt.setPosition(spCx, spCy + nameGap * 0.45);
      this.speechGfx.clear();
      this.speechGfx.fillStyle(591377, 0.9);
      this.speechGfx.fillRoundedRect(spCx - spW / 2 + 4, spCy - spH / 2 + 4, spW, spH, 14);
      this.speechGfx.fillStyle(16776171, 0.98);
      this.speechGfx.lineStyle(3, 591377, 1);
      this.speechGfx.fillRoundedRect(spCx - spW / 2, spCy - spH / 2, spW, spH, 14);
      this.speechGfx.strokeRoundedRect(spCx - spW / 2, spCy - spH / 2, spW, spH, 14);
      this.speechGfx.fillStyle(panel.accentColor, 0.24);
      this.speechGfx.fillRoundedRect(spCx - spW / 2 + 4, spCy - spH / 2 + 3, spW - 8, nameGap + 2, 10);
      const navY = h - (compact ? 42 : 52);
      const btnH = compact ? 38 : 44;
      const prevW = compact ? 105 : 140;
      const nextW = compact ? 185 : 245;
      const skipW = compact ? 110 : 145;
      const gap = compact ? 12 : 18;
      this.prevBtn.setPosition(w / 2 - nextW / 2 - gap - prevW / 2, navY).setSize(prevW, btnH).setAlpha(this.panelIdx > 0 ? 1 : 0.4);
      this.prevBtnTxt.setPosition(this.prevBtn.x, navY).setFontSize(compact ? 15 : 19).setAlpha(this.panelIdx > 0 ? 1 : 0.45);
      const isLast = this.panelIdx >= this.panels.length - 1;
      this.nextBtn.setPosition(w / 2, navY).setSize(nextW, btnH).setFillStyle(isLast ? 2278750 : 16436245);
      this.nextBtnTxt.setPosition(w / 2, navY).setFontSize(compact ? 16 : 20).setText(isLast ? "ENDING SUMMARY (A)" : "NEXT PANEL (A) >");
      this.skipBtn.setPosition(w / 2 + nextW / 2 + gap + skipW / 2, navY).setSize(skipW, btnH);
      this.skipBtnTxt.setPosition(this.skipBtn.x, navY).setFontSize(compact ? 14 : 17);
      const dotY = navY - btnH / 2 - (compact ? 10 : 12);
      const dotSpacing = 20;
      const startDotX = w / 2 - (this.dotIndicators.length - 1) * dotSpacing / 2;
      for (let i = 0; i < this.dotIndicators.length; i++) {
        this.dotIndicators[i].setPosition(startDotX + i * dotSpacing, dotY).setRadius(i === this.panelIdx ? 6.5 : 4.5).setFillStyle(i === this.panelIdx ? 16638023 : 4674921);
      }
      this.hintTxt.setPosition(w / 2, h - (compact ? 11 : 14)).setFontSize(compact ? 8.5 : 10.5).setText(
        "A / RIGHT   NEXT PAGE      B / LEFT   PREVIOUS PAGE      Y   SUMMARY"
      );
    }
    update() {
      const inp = inputManager.poll();
      if (this.transitionLock || !inp.gamepadConnected) return;
      if (inp.comboJustPressed === 2) {
        this.proceedToSummary();
        return;
      }
      if (inp.confirmJustPressed || inp.rightJustPressed) {
        this.advancePanel();
      } else if (inp.leftJustPressed) {
        this.previousPanel();
      } else if (inp.backJustPressed) {
        if (this.panelIdx > 0) {
          this.previousPanel();
        }
      }
    }
  };

  // src/main.ts
  var import_phaser11 = __toESM(require_phaser());

  // src/scenes/SplashScene.ts
  var import_phaser5 = __toESM(require_phaser());
  var ART = "castle_threshold";
  var TRACK = "threshold";
  var INK = "splash_masthead";
  var HAZE = "splash_haze";
  var SplashScene = class extends import_phaser5.default.Scene {
    constructor() {
      super({ key: "SplashScene" });
      __publicField(this, "backdrop");
      __publicField(this, "foreground");
      __publicField(this, "prompt");
      __publicField(this, "music");
      __publicField(this, "entering", false);
    }
    preload() {
      if (!this.textures.exists(ART)) this.load.image(ART, "assets/splash.webp");
    }
    create() {
      this.entering = false;
      inputManager.resetEdges();
      if (window.game) window.game.state.screen = "title";
      const gate = document.getElementById("controller");
      gate?.style.setProperty("display", "none", "important");
      this.cameras.main.setBackgroundColor("#080710");
      this.backdrop = this.add.image(0, 0, this.textures.exists(ART) ? ART : "stage_12");
      this.foreground = this.add.container(0, 0);
      this.createAtmosphere();
      this.drawTitle();
      const masthead = this.add.image(315, 301, INK).setScale(0.5);
      const official = this.add.text(315, 69, "THE OFFICIAL RODA GAME", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "21px",
        color: "#fff0bf",
        stroke: "#0e0713",
        strokeThickness: 5
      }).setOrigin(0.5).setLetterSpacing(2.2);
      const trim = this.add.graphics();
      trim.lineStyle(2, 15711065, 0.92);
      for (const sign of [-1, 1]) {
        const x = 315 + sign * 187;
        trim.lineBetween(x, 69, x + 41 * sign, 69);
        trim.fillStyle(16764505).fillTriangle(x, 64, x, 74, x - sign * 10, 69);
      }
      trim.fillStyle(328972, 0.95);
      trim.fillPoints([{ x: 70, y: 534 }, { x: 564, y: 521 }, { x: 552, y: 593 }, { x: 56, y: 606 }], true);
      trim.fillStyle(9377062);
      trim.fillPoints([{ x: 75, y: 532 }, { x: 561, y: 516 }, { x: 548, y: 585 }, { x: 63, y: 600 }], true);
      trim.fillStyle(16764740);
      trim.fillPoints([{ x: 71, y: 525 }, { x: 558, y: 512 }, { x: 540, y: 577 }, { x: 61, y: 591 }], true);
      this.prompt = this.add.text(310, 551, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "38px",
        color: "#180d1e"
      }).setOrigin(0.5).setAngle(-1.6).setLetterSpacing(1.3);
      this.tweens.add({ targets: this.prompt, alpha: 0.76, duration: 840, yoyo: true, repeat: -1, ease: "Sine.InOut" });
      const rating = this.add.text(155, 651, "17+", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "36px",
        color: "#fff0c0",
        stroke: "#090611",
        strokeThickness: 4
      }).setOrigin(0.5);
      trim.lineStyle(2, 16768928, 0.85).strokeRect(122, 629, 66, 44);
      const notice = this.add.text(204, 651, "BLOODY VIOLENCE  \u2022  OCCULT HORROR", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "16px",
        color: "#fff0d5",
        stroke: "#090611",
        strokeThickness: 5
      }).setOrigin(0, 0.5);
      this.foreground.add([masthead, trim, official, this.prompt, rating, notice]);
      this.layout();
      this.scale.on("resize", this.layout, this);
      this.events.once("shutdown", () => {
        this.entering = true;
        this.stopTrack();
        gate?.style.removeProperty("display");
        this.scale.off("resize", this.layout, this);
      });
      this.startTrack();
      inputManager.onFirstGesture(() => {
        if (this.entering) return;
        const context = this.sound.context;
        if (context?.state === "suspended") void context.resume().catch(() => {
        });
        this.startTrack();
      });
    }
    startTrack() {
      if (this.entering || audio.muted || this.music?.isPlaying || !this.cache.audio.exists(TRACK)) return;
      this.music ?? (this.music = this.sound.add(TRACK, { loop: true, volume: 0.34 }));
      this.music.play();
    }
    stopTrack() {
      this.music?.stop();
      this.music?.destroy();
      this.music = void 0;
    }
    layout() {
      applyHiDpiCamera(this);
      const { width, height } = getLogicalSize(this);
      const scale = Math.min(width / 1280, height / 720);
      this.foreground.setPosition((width - 1280 * scale) / 2, (height - 720 * scale) / 2).setScale(scale);
      this.backdrop.setPosition(width / 2, height / 2).setScale(Math.max(width / this.backdrop.width, height / this.backdrop.height));
    }
    createAtmosphere() {
      if (!this.textures.exists(HAZE)) {
        const texture = this.textures.createCanvas(HAZE, 192, 192);
        if (texture) {
          const c = texture.getContext();
          const fade = c.createRadialGradient(96, 96, 0, 96, 96, 96);
          fade.addColorStop(0, "#ffffff");
          fade.addColorStop(0.55, "rgba(255,255,255,0.24)");
          fade.addColorStop(1, "rgba(255,255,255,0)");
          c.fillStyle = fade;
          c.fillRect(0, 0, 192, 192);
          texture.refresh();
        }
      }
      for (let i = 0; i < 6; i++) {
        const fog = this.add.image(140 + i * 200, 645 - i % 3 * 41, HAZE).setDisplaySize(600, 112 + i * 9).setTint(i % 2 ? 7203265 : 11770333).setAlpha(0.105);
        this.foreground.add(fog);
        this.tweens.add({
          targets: fog,
          x: fog.x + (i % 2 ? 99 : -95),
          y: fog.y - 20,
          alpha: 0.04,
          duration: 7200 + i * 620,
          yoyo: true,
          repeat: -1,
          ease: "Sine.InOut"
        });
      }
      for (let i = 0; i < 34; i++) {
        const x = import_phaser5.default.Math.Between(20, 1260);
        const y = import_phaser5.default.Math.Between(60, 700);
        const tint = i % 3 ? 16762444 : 7798718;
        const glow = this.add.image(0, 0, HAZE).setDisplaySize(23, 23).setTint(tint).setAlpha(0.6);
        const point = this.add.circle(0, 0, 1.4 + i % 3 * 0.25, tint);
        const spark = this.add.container(x, y, [glow, point]).setAlpha(0.21);
        this.foreground.add(spark);
        this.tweens.add({
          targets: spark,
          x: x + (i % 2 ? 18 : -16),
          y: y - 26 - i,
          alpha: 0.88,
          duration: 1650 + i * 337 % 2460,
          repeat: -1,
          yoyo: true,
          ease: "Sine.InOut"
        });
      }
    }
    drawTitle() {
      if (this.textures.exists(INK)) return;
      const texture = this.textures.createCanvas(INK, 1240, 856);
      if (!texture) return;
      const ctx = texture.getContext();
      ctx.scale(2, 2);
      ctx.translate(308, 204);
      ctx.rotate(-0.088);
      ctx.font = "224px Bangers, Impact, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.lineJoin = "round";
      const letter = (word, y, width, height) => {
        ctx.save();
        ctx.translate(0, y);
        const metrics = ctx.measureText(word);
        ctx.scale(width / metrics.width, height / metrics.actualBoundingBoxAscent);
        const gold = ctx.createLinearGradient(0, -metrics.actualBoundingBoxAscent, 0, 0);
        gold.addColorStop(0, "#fff0a0");
        gold.addColorStop(0.22, "#ffd93c");
        gold.addColorStop(0.65, "#ffbb1a");
        gold.addColorStop(1, "#f07e10");
        ctx.lineWidth = 23;
        ctx.strokeStyle = "#0c0510";
        ctx.strokeText(word, 4, 18);
        ctx.lineWidth = 11;
        ctx.strokeStyle = "#d42525";
        ctx.strokeText(word, 4, 15);
        ctx.fillStyle = "#ba1326";
        ctx.fillText(word, 4, 14);
        ctx.lineWidth = 10;
        ctx.strokeStyle = "#160818";
        ctx.strokeText(word, 0, 0);
        ctx.fillStyle = gold;
        ctx.fillText(word, 0, 0);
        ctx.restore();
      };
      letter("DARK", -9, 446, 153);
      letter("RODA", 160, 515, 168);
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "rgba(37, 8, 14, 0.45)";
      let seed = 1943;
      const random = () => {
        seed = seed * 16807 % 2147483647;
        return seed / 2147483647;
      };
      ctx.transform(1, -0.32, 0, 1, 0, 0);
      for (let i = 0; i < 1420; i++) {
        ctx.fillRect(random() * 550 - 275, random() * 510 - 255, 0.75 + random() ** 8 * 13, 0.45 + random());
      }
      texture.refresh();
    }
    update() {
      if (this.entering) return;
      const pad = inputManager.poll();
      const prompt = pad.gamepadConnected ? "PRESS A OR START" : "CONNECT AN XBOX OR LOGITECH CONTROLLER";
      if (this.prompt.text !== prompt) {
        this.prompt.setText(prompt).setScale(Math.min(1, 430 / this.prompt.width));
      }
      if (pad.gamepadConnected && pad.confirmJustPressed) {
        this.entering = true;
        this.stopTrack();
        inputManager.resetEdges();
        this.scene.start("MenuScene");
      }
    }
  };

  // src/scenes/BootScene.ts
  var import_phaser6 = __toESM(require_phaser());
  var BootScene = class extends import_phaser6.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      applyHiDpiCamera(this);
      const { width: w, height: h } = getLogicalSize(this);
      const bg = this.add.rectangle(w / 2, h / 2, w, h, 591377);
      const title = this.add.text(w / 2, h / 2 - 48, "DARK RODA", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "56px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 8
      }).setOrigin(0.5);
      const barW = Math.min(420, w * 0.7);
      const barBg = this.add.rectangle(w / 2, h / 2 + 16, barW, 20, 1973038).setStrokeStyle(3, 591377);
      const barFill = this.add.rectangle(w / 2 - barW / 2 + 3, h / 2 + 16, 4, 14, 16638023).setOrigin(0, 0.5);
      const pctText = this.add.text(w / 2, h / 2 + 48, "INKING ISSUES... 0%", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "14px",
        color: "#fef3c7"
      }).setOrigin(0.5);
      this.load.on("progress", (val) => {
        barFill.width = Math.max(4, (barW - 6) * val);
        pctText.setText(`INKING ISSUES... ${Math.round(val * 100)}%`);
      });
      this.load.on("complete", () => {
        bg.destroy();
        title.destroy();
        barBg.destroy();
        barFill.destroy();
        pctText.destroy();
      });
      for (const f of FIGHTERS) {
        for (const name of ["angola", "ginga"]) {
          this.load.spritesheet(name + "_" + f.id, "assets/" + name + "/" + f.id + ".webp", { frameWidth: 256, frameHeight: 256 });
        }
        if (isKeisha(f.id)) {
          this.load.spritesheet(f.key, "assets/sprites/keisha/keisha_move.webp", {
            frameWidth: KEISHA_CELL_SIZE,
            frameHeight: KEISHA_CELL_SIZE
          });
        } else if (isCustomMoveFighter(f.id)) {
          const folder = getCustomMoveFolder(f.id);
          this.load.spritesheet(f.key, `assets/sprites/${folder}/${folder}_move.webp`, {
            frameWidth: 256,
            frameHeight: 256
          });
        } else if (isWinterTwin(f.id)) {
          const prefix = getWinterAtlasPrefix(f.id);
          this.load.spritesheet(f.key, `assets/sprites/${prefix}/${prefix}_guard.webp`, {
            frameWidth: HOLLY_CELL_SIZE,
            frameHeight: HOLLY_CELL_SIZE
          });
        } else if (isAnkhara(f.id)) {
          this.load.spritesheet(f.key, "assets/sprites/ankhara/ankhara_guard.webp", {
            frameWidth: ANKHARA_CELL_SIZE,
            frameHeight: ANKHARA_CELL_SIZE
          });
        } else {
          this.load.spritesheet(f.key, `assets/sprites/${f.key}.webp`, {
            frameWidth: 256,
            frameHeight: 256
          });
        }
      }
      this.load.spritesheet("ankhara_kick", "assets/sprites/ankhara/ankhara_kick.webp", {
        frameWidth: ANKHARA_CELL_SIZE,
        frameHeight: ANKHARA_CELL_SIZE
      });
      this.load.spritesheet("fighter_06_kick", "assets/sprites/fighter_06_kick.webp", {
        frameWidth: 256,
        frameHeight: 256
      });
      for (const sig of SIGNATURE_KICK_LIST) {
        this.load.spritesheet(sig.textureKey, sig.assetPath, {
          frameWidth: sig.cellWidth,
          frameHeight: sig.cellHeight
        });
      }
      this.load.spritesheet("fighter_08_cartwheel", "assets/sprites/fighter_08_cartwheel.webp", {
        frameWidth: AMBER_CARTWHEEL_CELL_W,
        frameHeight: AMBER_CARTWHEEL_CELL_H
      });
      for (const key of ["holly_spin_a", "holly_spin_b"]) {
        this.load.spritesheet(key, `assets/sprites/holly/${key}.webp`, {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE
        });
      }
      for (const key of ["ivory_spin_a", "ivory_spin_b"]) {
        this.load.spritesheet(key, `assets/sprites/ivory/${key}.webp`, {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE
        });
      }
      this.load.spritesheet("fighter_01_actions", "assets/sprites/fighter_01_actions.webp", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("fighter_01_walk", "assets/sprites/fighter_01_walk.webp", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("blood_splatter", "assets/sprites/blood_splatter.webp", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.image("stage_01", "assets/backgrounds/stage_01.webp");
      this.load.image("stage_12", "assets/backgrounds/stage_12.webp");
      this.load.image("castle_wall_tile", "assets/backgrounds/castle_wall_tile.webp");
      this.load.image("castle_floor_tile", "assets/backgrounds/castle_floor_tile.webp");
      this.load.image("hud_skull", "assets/sprites/hud_skull.webp");
      this.load.image("spooky_rug", "assets/sprites/spooky_rug.webp");
      this.load.spritesheet("stage_01_anim", "assets/sprites/stage_atlas/stage_01_anim.webp", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("atlas_mist_real", "assets/sprites/stage_atlas/mist_realistic_4x2.webp", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("atlas_wisp_real", "assets/sprites/stage_atlas/snow_wisp_realistic_4x2.webp", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.audio("bgm", "assets/audio/halloween_horror_bgm.mp3");
      this.load.audio("bgm_frosted", "assets/audio/frosted_hiphop_bgm.mp3");
      this.load.audio("bgm_gothic", "assets/audio/gothic_hiphop_bgm.mp3");
      this.load.audio("bgm_steampunk", "assets/audio/steampunk_hiphop_bgm.mp3");
      this.load.audio("crunch_hit", "assets/audio/crunch_hit.wav");
      this.load.audio("kungfu_kick_1", "assets/audio/kungfu_kick_1.wav");
      this.load.audio("kungfu_kick_2", "assets/audio/kungfu_kick_2.wav");
      this.load.audio("kungfu_kick_3", "assets/audio/kungfu_kick_3.wav");
      this.load.audio("kick_whoosh", "assets/audio/kick_whoosh.wav");
      this.load.audio("electric_zap", "assets/audio/electric_zap.wav");
      this.load.audio("knockdown_thud", "assets/audio/knockdown_thud.wav");
      this.load.audio("jump", "assets/audio/jump.wav");
      this.load.audio("menu_move", "assets/audio/menu_move.wav");
      this.load.audio("menu_confirm", "assets/audio/menu_confirm.wav");
      this.load.audio("ko_gong", "assets/audio/ko_gong.wav");
      this.load.audio("victory_fanfare", "assets/audio/victory_fanfare.wav");
      this.load.audio("skull_intro", "assets/audio/skull_intro.mp3");
      this.load.audio("ivory_chute_giratorio", "assets/audio/ivory_chute_giratorio.mp3");
      this.load.audio("ivory_snow_wind", "assets/audio/ivory_snow_wind.wav");
      for (const f of FIGHTERS) {
        const num = String(f.id).padStart(2, "0");
        this.load.audio(`skull_win_${num}`, `assets/audio/skull_win_${num}.mp3`);
      }
    }
    create() {
      inputManager.init();
      this.scene.start("SplashScene");
    }
  };

  // src/scenes/EndingScene.ts
  var import_phaser7 = __toESM(require_phaser());
  var EndingScene = class extends import_phaser7.default.Scene {
    constructor() {
      super({ key: "EndingScene" });
      __publicField(this, "run");
      __publicField(this, "heroDef");
      __publicField(this, "rivalDef");
      __publicField(this, "bgImg");
      __publicField(this, "moodOverlay");
      __publicField(this, "skullEmblem");
      __publicField(this, "heroSprite");
      __publicField(this, "rivalSprite");
      __publicField(this, "heroShadow");
      __publicField(this, "rivalShadow");
      __publicField(this, "allySprites", []);
      __publicField(this, "allyDefs", []);
      __publicField(this, "rivalBubbleGfx");
      __publicField(this, "rivalBubbleName");
      __publicField(this, "rivalBubbleTxt");
      __publicField(this, "heroBubbleGfx");
      __publicField(this, "heroBubbleName");
      __publicField(this, "heroBubbleTxt");
      __publicField(this, "titleTxt");
      __publicField(this, "summaryTxt");
      __publicField(this, "recordTxt");
      __publicField(this, "replayBtn");
      __publicField(this, "replayTxt");
      __publicField(this, "animTimer", 0);
      __publicField(this, "onResizeBound");
    }
    init(data) {
      this.run = data?.run ? { ...data.run } : {
        playerFighterId: 1,
        difficulty: "normal",
        seriesMode: "auto",
        fightIndex: TOTAL_FIGHTS,
        wins: TOTAL_FIGHTS,
        losses: 0,
        totalKicksLanded: TOTAL_FIGHTS * 10,
        totalBlocks: 0,
        finalChallengerId: ANKHARA_FIGHTER_ID
      };
      this.heroDef = getFighterDefById(this.run.playerFighterId);
      const defaultRivalId = this.heroDef.id === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
      const rivalId = this.run.finalChallengerId && this.run.finalChallengerId !== this.heroDef.id ? this.run.finalChallengerId : defaultRivalId;
      this.rivalDef = getFighterDefById(rivalId);
      this.allySprites = [];
      this.allyDefs = [];
      this.animTimer = 0;
    }
    preload() {
      const kick = getSignatureKickConfig(this.heroDef.id);
      if (kick && !this.textures.exists(kick.textureKey)) {
        this.load.spritesheet(kick.textureKey, kick.assetPath, {
          frameWidth: kick.cellWidth,
          frameHeight: kick.cellHeight
        });
      }
      if (this.heroDef.id === IVORY_FIGHTER_ID && !this.textures.exists("ivory_victory")) {
        this.load.spritesheet("ivory_victory", "assets/sprites/ivory/ivory_victory.webp", {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE
        });
      }
    }
    getOriginFor(id) {
      if (isWinterTwin(id)) return [HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y];
      if (isAnkhara(id)) return [ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y];
      if (isKeisha(id)) return [KEISHA_ORIGIN_X, KEISHA_ORIGIN_Y];
      return [0.5, 0.968];
    }
    getScaleMultFor(id) {
      if (isWinterTwin(id)) return HOLLY_SCALE_FACTOR;
      if (isAnkhara(id)) return ANKHARA_SCALE_FACTOR;
      if (isKeisha(id)) return KEISHA_SCALE_FACTOR;
      return 1;
    }
    create() {
      inputManager.resetEdges();
      audio.playSfx(this, "victory_fanfare", 0.85);
      if (window.game) {
        window.game.state.screen = "gameover";
        window.game.state.wins = this.run.wins;
        window.game.state.losses = this.run.losses;
      }
      const dialogue = getEndingDialogue(this.heroDef, this.rivalDef, this.run.wins, this.run.losses);
      this.bgImg = this.add.image(0, 0, "stage_12").setOrigin(0.5).setDepth(0);
      this.moodOverlay = this.add.rectangle(0, 0, 100, 100, 16707722, 0.16).setDepth(2);
      this.skullEmblem = this.add.image(0, 0, "hud_skull").setOrigin(0.5).setAlpha(0.24).setTint(16707722).setDepth(4);
      const others = FIGHTERS.filter((f) => f.id !== this.heroDef.id && f.id !== this.rivalDef.id);
      for (let i = 0; i < others.length; i++) {
        const [ox, oy] = this.getOriginFor(others[i].id);
        const spr = this.add.sprite(0, 0, others[i].key, 0).setOrigin(ox, oy).setFlipX(i % 2 === 1).setAlpha(0.95).setDepth(8);
        this.allySprites.push(spr);
        this.allyDefs.push(others[i]);
      }
      this.heroShadow = this.add.ellipse(0, 0, 150, 30, 0, 0.52).setDepth(18);
      this.rivalShadow = this.add.ellipse(0, 0, 150, 30, 0, 0.52).setDepth(18);
      const [hox, hoy] = this.getOriginFor(this.heroDef.id);
      const [rox, roy] = this.getOriginFor(this.rivalDef.id);
      const heroTex = this.heroDef.id === IVORY_FIGHTER_ID && this.textures.exists("ivory_victory") ? "ivory_victory" : this.heroDef.key;
      this.heroSprite = this.add.sprite(0, 0, heroTex, 0).setOrigin(hox, hoy).setFlipX(false).setDepth(24);
      this.rivalSprite = this.add.sprite(0, 0, this.rivalDef.key, 0).setOrigin(rox, roy).setFlipX(true).setDepth(22);
      this.rivalBubbleGfx = this.add.graphics().setDepth(34);
      this.rivalBubbleName = this.add.text(0, 0, this.rivalDef.name, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "16px",
        color: "#090611"
      }).setOrigin(0.5).setDepth(35);
      this.rivalBubbleTxt = this.add.text(0, 0, dialogue.rivalLine, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#0f172a",
        align: "center",
        wordWrap: { width: 320 }
      }).setOrigin(0.5).setDepth(35);
      this.heroBubbleGfx = this.add.graphics().setDepth(36);
      this.heroBubbleName = this.add.text(0, 0, this.heroDef.name, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "16px",
        color: "#090611"
      }).setOrigin(0.5).setDepth(37);
      this.heroBubbleTxt = this.add.text(0, 0, dialogue.heroLine, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#0f172a",
        align: "center",
        wordWrap: { width: 320 }
      }).setOrigin(0.5).setDepth(37);
      this.titleTxt = this.add.text(0, 0, dialogue.title, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "48px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 9,
        align: "center"
      }).setOrigin(0.5).setDepth(40);
      this.summaryTxt = this.add.text(0, 0, dialogue.summary, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12.5px",
        color: "#fef3c7",
        stroke: "#090611",
        strokeThickness: 5,
        align: "center",
        wordWrap: { width: 860 }
      }).setOrigin(0.5).setDepth(40);
      this.recordTxt = this.add.text(
        0,
        0,
        `FINAL RECORD \u2014 WINS: ${this.run.wins}   LOSSES: ${this.run.losses}   DIFFICULTY: ${this.run.difficulty.toUpperCase()}`,
        {
          fontFamily: "ChakraPetch, sans-serif",
          fontSize: "15px",
          color: "#fde047",
          stroke: "#090611",
          strokeThickness: 5
        }
      ).setOrigin(0.5).setDepth(40);
      this.replayBtn = this.add.rectangle(0, 0, 320, 46, 16436245).setStrokeStyle(3.5, 591377).setDepth(40);
      this.replayTxt = this.add.text(0, 0, "PLAY AGAIN! (A)", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "22px",
        color: "#090611"
      }).setOrigin(0.5).setDepth(41);
      applyHiDpiCamera(this);
      const { width: initW, height: initH } = getLogicalSize(this);
      this.layout(initW, initH);
      this.onResizeBound = (size) => {
        applyHiDpiCamera(this);
        const { width, height } = getLogicalSizeFromResize(size);
        this.layout(width, height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
    }
    drawSpeechBubble(gfx, nameTxt, bodyTxt, cx, cy, tailTargetX, accentColor, compact) {
      gfx.clear();
      const padX = compact ? 11 : 16;
      const padY = compact ? 8 : 10;
      const nameGap = compact ? 16 : 20;
      const bw = Math.max(nameTxt.width, bodyTxt.width) + padX * 2;
      const bh = nameGap + bodyTxt.height + padY * 2;
      nameTxt.setPosition(cx, cy - bh / 2 + padY + 6);
      bodyTxt.setPosition(cx, cy + nameGap * 0.45);
      gfx.fillStyle(591377, 0.92);
      gfx.fillRoundedRect(cx - bw / 2 + 4, cy - bh / 2 + 4, bw, bh, 14);
      gfx.fillStyle(16776171, 1);
      gfx.lineStyle(3, 591377, 1);
      gfx.fillRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 14);
      gfx.strokeRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 14);
      gfx.fillStyle(accentColor, 0.22);
      gfx.fillRoundedRect(cx - bw / 2 + 4, cy - bh / 2 + 3, bw - 8, nameGap + 2, 10);
      const tailX = import_phaser7.default.Math.Clamp(tailTargetX, cx - bw / 2 + 18, cx + bw / 2 - 18);
      gfx.fillStyle(16776171, 1);
      gfx.fillTriangle(
        tailX - 8,
        cy + bh / 2 - 2,
        tailX + 8,
        cy + bh / 2 - 2,
        tailX,
        cy + bh / 2 + 12
      );
      gfx.lineStyle(3, 591377, 1);
      gfx.lineBetween(tailX - 8, cy + bh / 2, tailX, cy + bh / 2 + 12);
      gfx.lineBetween(tailX + 8, cy + bh / 2, tailX, cy + bh / 2 + 12);
    }
    layout(w, h) {
      const unit = Math.min(w / 1280, h / 720);
      const compact = h < 500 || w < 860;
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bgImg.setPosition(w / 2, h / 2).setScale(bgScale);
      this.moodOverlay.setPosition(w / 2, h / 2).setSize(w, h);
      this.titleTxt.setPosition(w / 2, h * 0.064).setFontSize(48 * unit);
      this.titleTxt.setScale(Math.min(1, (w - 40) / this.titleTxt.width));
      this.summaryTxt.setPosition(w / 2, h * 0.14).setFontSize(Math.max(10, 15 * unit)).setWordWrapWidth(Math.min(w - 40, 1120 * unit));
      this.summaryTxt.setScale(Math.min(1, 46 * unit / this.summaryTxt.height));
      const floorY = h * 0.8;
      this.skullEmblem.setPosition(w / 2, floorY - 190 * unit).setScale(0.65 * unit);
      const columns = 4;
      const rows = Math.ceil(this.allySprites.length / (2 * columns));
      const rowHeight = h * 0.41 / Math.max(1, rows);
      const wingW = 0.27 * w;
      const allyScale = Math.min(rowHeight * 0.93 / 212, wingW / columns / 176);
      for (let i = 0; i < this.allySprites.length; i++) {
        const side = i % 2;
        const seat = Math.floor(i / 2);
        const row = Math.floor(seat / columns);
        const seats = Math.ceil((this.allySprites.length - side) / 2);
        const count = Math.min(columns, seats - row * columns);
        const inset = (seat % columns + 0.5 + (columns - count) / 2) * wingW / columns + w * 0.012;
        const x = side === 0 ? inset : w - inset;
        const y = floorY - (rows - row - 1) * rowHeight - 11 * unit * Math.sin(inset * Math.PI / wingW);
        this.allySprites[i].setPosition(x, y).setDepth(8 + row).setScale(allyScale * this.getScaleMultFor(this.allyDefs[i].id));
      }
      const heroX = w * 0.395;
      const rivalX = w * 0.605;
      const centerScale = unit * 1.08;
      this.heroShadow.setPosition(heroX, floorY + 4).setScale(unit * 0.9, unit * 0.8);
      this.rivalShadow.setPosition(rivalX, floorY + 4).setScale(unit * 0.9, unit * 0.8);
      this.heroSprite.setPosition(heroX, floorY + 4).setScale(centerScale * this.getScaleMultFor(this.heroDef.id));
      this.rivalSprite.setPosition(rivalX, floorY + 4).setScale(centerScale * this.getScaleMultFor(this.rivalDef.id));
      const wrapW = Math.min(424 * unit, w * 0.39);
      this.heroBubbleName.setFontSize(Math.max(10, 17 * unit));
      this.heroBubbleTxt.setFontSize(Math.max(9, 14 * unit)).setWordWrapWidth(wrapW);
      this.rivalBubbleName.setFontSize(Math.max(10, 17 * unit));
      this.rivalBubbleTxt.setFontSize(Math.max(9, 14 * unit)).setWordWrapWidth(wrapW);
      const bubbleY = h * 0.284;
      const heroBubbleX = import_phaser7.default.Math.Clamp(heroX - 40 * unit, wrapW * 0.5 + 16, w * 0.48 - wrapW * 0.5);
      const rivalBubbleX = import_phaser7.default.Math.Clamp(rivalX + 40 * unit, w * 0.52 + wrapW * 0.5, w - wrapW * 0.5 - 16);
      this.drawSpeechBubble(
        this.heroBubbleGfx,
        this.heroBubbleName,
        this.heroBubbleTxt,
        heroBubbleX,
        bubbleY,
        heroX,
        this.heroDef.accentColor,
        compact
      );
      this.drawSpeechBubble(
        this.rivalBubbleGfx,
        this.rivalBubbleName,
        this.rivalBubbleTxt,
        rivalBubbleX,
        bubbleY,
        rivalX,
        this.rivalDef.accentColor,
        compact
      );
      this.recordTxt.setPosition(w / 2, h * 0.865).setFontSize(compact ? 11 : 14);
      this.replayBtn.setPosition(w / 2, h * 0.935).setSize(compact ? 240 : 320, compact ? 36 : 46);
      this.replayTxt.setPosition(w / 2, h * 0.935).setFontSize(compact ? 15 : 19);
    }
    update(time, delta) {
      this.animTimer += delta / 1e3;
      this.skullEmblem.setAlpha(0.18 + 0.08 * Math.sin(time * 4e-3));
      if (isWinterTwin(this.heroDef.id)) {
        this.heroSprite.setFrame(Math.floor(time / 180) % 4);
      } else if (isAnkhara(this.heroDef.id)) {
        const cycle = this.animTimer % 2.8;
        if (cycle > 1.95 && this.textures.exists("ankhara_kick")) {
          const idx = Math.floor((cycle - 1.95) / 0.85 * 8) % 4;
          if (this.heroSprite.texture.key !== "ankhara_kick") {
            this.heroSprite.setTexture("ankhara_kick", idx);
          } else {
            this.heroSprite.setFrame(idx);
          }
        } else {
          if (this.heroSprite.texture.key !== this.heroDef.key) {
            this.heroSprite.setTexture(this.heroDef.key, 0);
          }
          this.heroSprite.setFrame(0);
        }
      } else if (isKeisha(this.heroDef.id) || isCustomMoveFighter(this.heroDef.id)) {
        const cycle = this.animTimer % 2.8;
        const kick = getSignatureKickConfig(this.heroDef.id);
        if (cycle > 1.9 && kick && this.textures.exists(kick.textureKey)) {
          const { step } = getSignatureKickStep(kick, kick.totalMs * (cycle - 1.9) / 0.9);
          this.heroSprite.setTexture(kick.textureKey, step.frame).setOrigin(kick.originX, kick.originY);
        } else {
          const frame = Math.sin(time * 45e-4) > 0.2 ? 11 : 0;
          const [ox, oy] = this.getOriginFor(this.heroDef.id);
          this.heroSprite.setTexture(this.heroDef.key, frame).setOrigin(ox, oy);
        }
      } else {
        const cycle = this.animTimer % 2.8;
        if (cycle > 2.05) {
          const idx = Math.min(8, Math.floor((cycle - 2.05) / 0.75 * 9));
          this.heroSprite.setFrame(idx);
        } else {
          const inhale = Math.sin(time * 45e-4) > 0.15;
          this.heroSprite.setFrame(inhale ? 12 : 0);
        }
      }
      if (isWinterTwin(this.rivalDef.id)) {
        this.rivalSprite.setFrame(Math.floor(time / 220) % 4);
      } else if (isAnkhara(this.rivalDef.id)) {
        this.rivalSprite.setFrame(0);
      } else if (isKeisha(this.rivalDef.id) || isCustomMoveFighter(this.rivalDef.id)) {
        this.rivalSprite.setFrame(Math.sin(time * 38e-4 + 1.2) > 0.2 ? 11 : 0);
      } else {
        const rivalInhale = Math.sin(time * 38e-4 + 1.2) > 0.2;
        this.rivalSprite.setFrame(rivalInhale ? 12 : 0);
      }
      for (let i = 0; i < this.allySprites.length; i++) {
        const def = this.allyDefs[i];
        if (def && isWinterTwin(def.id)) {
          this.allySprites[i].setFrame(Math.floor((time + i * 190) / 220) % 4);
        } else if (def && isAnkhara(def.id)) {
          this.allySprites[i].setFrame(0);
        } else if (def && (isKeisha(def.id) || isCustomMoveFighter(def.id))) {
          this.allySprites[i].setFrame(Math.floor((time + i * 190) / 380) % 2 === 0 ? 0 : 11);
        } else {
          const f = Math.floor((time + i * 190) / 380) % 2 === 0 ? 0 : 12;
          this.allySprites[i].setFrame(f);
        }
      }
      const inp = inputManager.poll();
      if (inp.confirmJustPressed || inp.backJustPressed) {
        audio.playSfx(this, "menu_confirm", 0.7);
        this.scene.start("MenuScene");
      }
    }
  };

  // src/scenes/FightScene.ts
  var import_phaser9 = __toESM(require_phaser());

  // assets/voices/manifest.json
  var manifest_default = { "1": { file: "assets/voices/1.mp3", text: "Even my shadow knows when to duck.", duration: 5.424 }, "4": { file: "assets/voices/4.mp3", text: "Look down. The ice remembers every step.", duration: 5.4 }, "5": { file: "assets/voices/5.mp3", text: "Hear that? Something is answering us.", duration: 4.344 }, "6": { file: "assets/voices/6.mp3", text: "Keep your eyes on my feet. I dare you.", duration: 5.376 }, "8": { file: "assets/voices/8.mp3", text: "Hold the gate. I'll get us through.", duration: 5.112 }, "9": { file: "assets/voices/9.mp3", text: "My sister's still in there. I'm going back.", duration: 2.184 }, "10": { file: "assets/voices/10.mp3", text: "In Toledo, nobody leaves the circle alone.", duration: 5.28 }, "11": { file: "assets/voices/11.mp3", text: "I heard that song in Brazil, back in ninety-eight.", duration: 5.4 }, "12": { file: "assets/voices/12.mp3", text: "Watch the light. Only one shadow is real.", duration: 5.304 }, "13": { file: "assets/voices/13.mp3", text: "Holly, follow my voice through the glass.", duration: 5.352 }, "14": { file: "assets/voices/14.mp3", text: "I sealed these doors. Now help me break the spell.", duration: 5.376 }, "16": { file: "assets/voices/16.mp3", text: "I built that lock. I know its weakness.", duration: 5.376 }, "17": { file: "assets/voices/17.mp3", text: "The bats go silent when the skull is listening.", duration: 5.424 }, "18": { file: "assets/voices/18.mp3", text: "One wrong step and those gears take a leg.", duration: 5.328 }, "19": { file: "assets/voices/19.mp3", text: "The ravens know our names. Listen.", duration: 4.272 }, "20": { file: "assets/voices/20.mp3", text: "Those stars haven't moved since midnight.", duration: 5.4 }, "21": { file: "assets/voices/21.mp3", text: "These roses bloom where blood was spilled.", duration: 5.304 }, "22": { file: "assets/voices/22.mp3", text: "When I raise my hand, get low.", duration: 5.328 }, "23": { file: "assets/voices/23.mp3", text: "The stone angels move when we blink.", duration: 5.4 }, "24": { file: "assets/voices/24.mp3", text: "The floor is gone. Trust your landing.", duration: 5.328 }, "25": { file: "assets/voices/25.mp3", text: "That porcelain face used to be mine.", duration: 5.304 }, "26": { file: "assets/voices/26.mp3", text: "Quiet. There's a hunter in the walls.", duration: 5.04 }, "27": { file: "assets/voices/27.mp3", text: "Give me one clear note. I'll crack the crystal.", duration: 5.304 } };

  // src/stageAtmosphere.ts
  var import_phaser8 = __toESM(require_phaser());
  var StageAtmosphere = class {
    constructor(scene, stage) {
      __publicField(this, "scene");
      __publicField(this, "stage");
      __publicField(this, "anchoredProps", []);
      __publicField(this, "mistSprites", []);
      __publicField(this, "wispSprites", []);
      __publicField(this, "holiday", null);
      __publicField(this, "holidayGfx", null);
      __publicField(this, "holidayParticles", []);
      __publicField(this, "holidayBursts", []);
      __publicField(this, "holidayBurstTimer", 0.6);
      __publicField(this, "scrollX", 0);
      __publicField(this, "elapsed", 0);
      __publicField(this, "viewW", 1280);
      __publicField(this, "viewH", 720);
      __publicField(this, "floorY", 615);
      __publicField(this, "wallBottomY", 590);
      __publicField(this, "bgBottomY", 720);
      __publicField(this, "bgScale", 0.72);
      __publicField(this, "unitScale", 1);
      this.scene = scene;
      this.stage = stage;
      this.holiday = null;
      this.ensureStageAtlasAnims();
      this.createStageAtlasSprites();
      this.initHolidayOverlay();
    }
    ensureStageAtlasAnims() {
      const stageTex = `${this.stage.key}_anim`;
      const stageAnimKey = `${stageTex}_loop`;
      const stageAnimRevKey = `${stageTex}_loop_rev`;
      const stageFpsMap = {
        1: 10,
        2: 8,
        3: 8,
        4: 12,
        5: 10,
        6: 10,
        7: 8,
        8: 9,
        9: 7,
        10: 11,
        11: 10,
        12: 11,
        13: 10,
        14: 10
      };
      const stageFps = stageFpsMap[this.stage.id] ?? 10;
      const specs = [
        { key: stageAnimKey, tex: stageTex, frameRate: stageFps },
        { key: stageAnimRevKey, tex: stageTex, frameRate: stageFps, reverse: true },
        { key: "real_mist_roll", tex: "atlas_mist_real", frameRate: 4.5 },
        { key: "real_wisp_drift", tex: "atlas_wisp_real", frameRate: 6 }
      ];
      for (const s of specs) {
        if (this.scene.textures.exists(s.tex) && !this.scene.anims.exists(s.key)) {
          const frames = this.scene.anims.generateFrameNumbers(s.tex, {
            start: s.reverse ? 7 : 0,
            end: s.reverse ? 0 : 7
          });
          this.scene.anims.create({
            key: s.key,
            frames,
            frameRate: s.frameRate,
            repeat: -1
          });
        }
      }
    }
    addAnchoredProp(opts) {
      if (!this.scene.textures.exists(opts.tex)) return;
      const sp = this.scene.add.sprite(0, 0, opts.tex, opts.startFrame ?? 0).setOrigin(opts.originX ?? 0.5, opts.originY ?? 0.9).setDepth(opts.depth ?? 4.8).setAlpha(opts.alpha ?? 0.95);
      if (opts.flipX) sp.setFlipX(true);
      if (opts.tint !== void 0) sp.setTint(opts.tint);
      if (opts.additive) sp.setBlendMode(import_phaser8.default.BlendModes.ADD);
      if (this.scene.anims.exists(opts.anim)) {
        sp.play({ key: opts.anim, startFrame: opts.startFrame ?? 0 });
      }
      this.anchoredProps.push({
        sprite: sp,
        u: opts.u,
        v: opts.v,
        scale: opts.scale,
        scaleY: opts.scaleY,
        baseAlpha: opts.alpha ?? 0.95,
        pulseAmp: opts.pulseAmp,
        pulseFreq: opts.pulseFreq,
        phase: (opts.startFrame ?? 0) * 0.9 + opts.u * 5.2,
        bobAmp: opts.bobAmp,
        swayAmp: opts.swayAmp,
        spinRate: opts.spinRate
      });
    }
    addMistLayer(tint, baseAlpha, speedScale = 1) {
      if (!this.scene.textures.exists("atlas_mist_real")) return;
      const configs = [
        { nx: 0.14, nyFrac: 0.91, speed: 0.016 * speedScale, sx: 1.05, sy: 0.42, alpha: baseAlpha, phase: 0 },
        { nx: 0.48, nyFrac: 0.94, speed: -0.013 * speedScale, sx: 1.18, sy: 0.46, alpha: baseAlpha * 0.9, phase: 2.1 },
        { nx: 0.82, nyFrac: 0.92, speed: 0.015 * speedScale, sx: 1, sy: 0.4, alpha: baseAlpha * 0.95, phase: 4 }
      ];
      for (let i = 0; i < configs.length; i++) {
        const c = configs[i];
        const sp = this.scene.add.sprite(0, 0, "atlas_mist_real", i * 2 % 8).setOrigin(0.5, 0.82).setDepth(6).setBlendMode(import_phaser8.default.BlendModes.ADD).setTint(tint).setAlpha(c.alpha);
        if (this.scene.anims.exists("real_mist_roll")) {
          sp.play({ key: "real_mist_roll", startFrame: i * 2 % 8 });
        }
        this.mistSprites.push({
          sprite: sp,
          nx: c.nx,
          nyFrac: c.nyFrac,
          speed: c.speed,
          baseScaleX: c.sx,
          baseScaleY: c.sy,
          baseAlpha: c.alpha,
          phase: c.phase
        });
      }
    }
    addWisps(tint, spots) {
      if (!this.scene.textures.exists("atlas_wisp_real")) return;
      for (let i = 0; i < spots.length; i++) {
        const s = spots[i];
        const sp = this.scene.add.sprite(0, 0, "atlas_wisp_real", i * 2 % 8).setOrigin(0.5, 0.5).setDepth(5.6).setBlendMode(import_phaser8.default.BlendModes.ADD).setTint(tint).setAlpha(s.alpha);
        if (this.scene.anims.exists("real_wisp_drift")) {
          sp.play({ key: "real_wisp_drift", startFrame: i * 2 % 8 });
        }
        this.wispSprites.push({
          sprite: sp,
          u: s.u,
          v: s.v,
          scale: s.scale,
          baseAlpha: s.alpha,
          phase: i * 1.7 + s.u * 4.3,
          driftX: 22 + i % 3 * 10,
          driftY: 14 + i % 2 * 8,
          fallSpeed: s.fallSpeed
        });
      }
    }
    createStageAtlasSprites() {
      const id = this.stage.id;
      const tex = `${this.stage.key}_anim`;
      const anim = `${tex}_loop`;
      const animRev = `${tex}_loop_rev`;
      switch (id) {
        case 1: {
          this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.835, scale: 0.56, originY: 0.94, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.86, v: 0.835, scale: 0.56, originY: 0.94, flipX: true, startFrame: 4 });
          this.addWisps(16628340, [
            { u: 0.34, v: 0.44, scale: 0.4, alpha: 0.46 },
            { u: 0.66, v: 0.44, scale: 0.4, alpha: 0.46 }
          ]);
          this.addMistLayer(16486972, 0.2);
          break;
        }
        case 2: {
          this.addAnchoredProp({ tex, anim, u: 0.15, v: 0.54, scale: 0.52, originY: 0.72, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.85, v: 0.54, scale: 0.52, originY: 0.72, flipX: true, startFrame: 4 });
          this.addAnchoredProp({ tex, anim, u: 0.38, v: 0.5, scale: 0.38, originY: 0.72, startFrame: 2 });
          this.addAnchoredProp({ tex, anim, u: 0.62, v: 0.5, scale: 0.38, originY: 0.72, flipX: true, startFrame: 6 });
          this.addWisps(3462041, [
            { u: 0.3, v: 0.42, scale: 0.44, alpha: 0.5 },
            { u: 0.7, v: 0.42, scale: 0.44, alpha: 0.5 }
          ]);
          this.addMistLayer(3462041, 0.22);
          break;
        }
        case 3: {
          this.addAnchoredProp({ tex, anim, u: 0.22, v: 0.46, scale: 0.48, originY: 0.5, bobAmp: 10, swayAmp: 5, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.78, v: 0.46, scale: 0.48, originY: 0.5, flipX: true, bobAmp: 10, swayAmp: 5, startFrame: 4 });
          this.addAnchoredProp({ tex, anim, u: 0.5, v: 0.34, scale: 0.42, originY: 0.5, bobAmp: 8, startFrame: 2 });
          this.addWisps(16639626, [
            { u: 0.32, v: 0.38, scale: 0.42, alpha: 0.46 },
            { u: 0.68, v: 0.38, scale: 0.42, alpha: 0.46 }
          ]);
          this.addMistLayer(16498468, 0.18);
          break;
        }
        case 4: {
          this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.83, scale: 0.64, originY: 0.94, pulseAmp: 0.08, pulseFreq: 6, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.86, v: 0.83, scale: 0.64, originY: 0.94, flipX: true, pulseAmp: 0.08, pulseFreq: 6.4, startFrame: 4 });
          this.addWisps(6809849, [
            { u: 0.26, v: 0.46, scale: 0.42, alpha: 0.48 },
            { u: 0.74, v: 0.46, scale: 0.42, alpha: 0.48 }
          ]);
          this.addMistLayer(3462041, 0.24);
          break;
        }
        case 5: {
          this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.83, scale: 0.56, originY: 0.94, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.83, scale: 0.56, originY: 0.94, flipX: true, startFrame: 4 });
          this.addWisps(9684477, [
            { u: 0.32, v: 0.38, scale: 0.42, alpha: 0.42 },
            { u: 0.68, v: 0.38, scale: 0.42, alpha: 0.42 }
          ]);
          this.addMistLayer(6333946, 0.22);
          break;
        }
        case 6: {
          this.addAnchoredProp({ tex, anim, u: 0.18, v: 0.46, scale: 0.56, originY: 0.42, swayAmp: 7, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.82, v: 0.46, scale: 0.56, originY: 0.42, flipX: true, swayAmp: 7, startFrame: 4 });
          this.addWisps(16486972, [
            { u: 0.34, v: 0.46, scale: 0.4, alpha: 0.44 },
            { u: 0.66, v: 0.46, scale: 0.4, alpha: 0.44 }
          ]);
          this.addMistLayer(16628340, 0.2);
          break;
        }
        case 7: {
          this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.835, scale: 0.62, originY: 0.94, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.835, scale: 0.62, originY: 0.94, flipX: true, startFrame: 4 });
          this.addWisps(15235577, [
            { u: 0.38, v: 0.34, scale: 0.46, alpha: 0.5 },
            { u: 0.62, v: 0.34, scale: 0.46, alpha: 0.5 }
          ]);
          this.addMistLayer(12616956, 0.24);
          break;
        }
        case 8: {
          this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.44, scale: 0.66, originY: 0.5, depth: 3.6, alpha: 0.92, spinRate: 0.28, startFrame: 0 });
          this.addAnchoredProp({ tex, anim: animRev, u: 0.27, v: 0.59, scale: 0.46, originY: 0.5, depth: 3.7, alpha: 0.94, spinRate: -0.42, startFrame: 3 });
          this.addAnchoredProp({ tex, anim: animRev, u: 0.86, v: 0.44, scale: 0.66, originY: 0.5, depth: 3.6, alpha: 0.92, spinRate: -0.28, startFrame: 2 });
          this.addAnchoredProp({ tex, anim, u: 0.73, v: 0.59, scale: 0.46, originY: 0.5, depth: 3.7, alpha: 0.94, spinRate: 0.42, startFrame: 5 });
          this.addWisps(16498468, [
            { u: 0.32, v: 0.36, scale: 0.4, alpha: 0.44 },
            { u: 0.68, v: 0.36, scale: 0.4, alpha: 0.44 }
          ]);
          this.addMistLayer(16096779, 0.2);
          break;
        }
        case 9: {
          this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.835, scale: 0.62, originY: 0.95, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.835, scale: 0.62, originY: 0.95, flipX: true, startFrame: 4 });
          this.addWisps(6220500, [
            { u: 0.28, v: 0.44, scale: 0.44, alpha: 0.54 },
            { u: 0.5, v: 0.38, scale: 0.46, alpha: 0.46 },
            { u: 0.72, v: 0.44, scale: 0.44, alpha: 0.54 }
          ]);
          this.addMistLayer(3003583, 0.25);
          break;
        }
        case 10: {
          this.addAnchoredProp({
            tex,
            anim,
            u: 0.5,
            v: 0.765,
            scale: 0.54,
            originY: 0.92,
            depth: 4.5,
            alpha: 0.96,
            pulseAmp: 0.06,
            pulseFreq: 7.5,
            startFrame: 0
          });
          this.addWisps(8246268, [
            { u: 0.22, v: 0.42, scale: 0.46, alpha: 0.5 },
            { u: 0.78, v: 0.42, scale: 0.46, alpha: 0.5 }
          ]);
          this.addMistLayer(3718648, 0.25);
          break;
        }
        case 11: {
          this.addAnchoredProp({ tex, anim, u: 0.15, v: 0.835, scale: 0.6, originY: 0.95, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.85, v: 0.835, scale: 0.6, originY: 0.95, flipX: true, startFrame: 4 });
          this.addWisps(4906624, [
            { u: 0.3, v: 0.44, scale: 0.44, alpha: 0.5 },
            { u: 0.7, v: 0.44, scale: 0.44, alpha: 0.5 }
          ]);
          this.addMistLayer(4906624, 0.26);
          break;
        }
        case 12: {
          this.addAnchoredProp({ tex, anim, u: 0.21, v: 0.83, scale: 0.62, originY: 0.95, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.79, v: 0.83, scale: 0.62, originY: 0.95, flipX: true, startFrame: 4 });
          this.addWisps(16007006, [{ u: 0.38, v: 0.38, scale: 0.46, alpha: 0.46 }]);
          this.addWisps(3462041, [{ u: 0.62, v: 0.38, scale: 0.46, alpha: 0.46 }]);
          this.addMistLayer(3462041, 0.22);
          break;
        }
        case 13: {
          this.addAnchoredProp({
            tex,
            anim,
            u: 0.5,
            v: 0.76,
            scale: 0.58,
            originY: 0.94,
            depth: 4.5,
            alpha: 0.96,
            startFrame: 0
          });
          this.addWisps(14742270, [
            { u: 0.16, v: 0.28, scale: 0.52, alpha: 0.62, fallSpeed: 0.045 },
            { u: 0.36, v: 0.22, scale: 0.48, alpha: 0.54, fallSpeed: 0.038 },
            { u: 0.64, v: 0.24, scale: 0.48, alpha: 0.54, fallSpeed: 0.042 },
            { u: 0.84, v: 0.28, scale: 0.52, alpha: 0.62, fallSpeed: 0.048 }
          ]);
          this.addMistLayer(12248829, 0.24, 0.85);
          break;
        }
        case 15: {
          this.addWisps(16638023, [
            { u: 0.24, v: 0.36, scale: 0.34, alpha: 0.28 },
            { u: 0.5, v: 0.32, scale: 0.38, alpha: 0.32 },
            { u: 0.76, v: 0.38, scale: 0.34, alpha: 0.26 }
          ]);
          break;
        }
        case 14: {
          this.addAnchoredProp({ tex, anim, u: 0.21, v: 0.785, scale: 0.54, originY: 0.94, startFrame: 0 });
          this.addAnchoredProp({ tex, anim, u: 0.79, v: 0.785, scale: 0.54, originY: 0.94, flipX: true, startFrame: 4 });
          this.addWisps(16639626, [
            { u: 0.24, v: 0.38, scale: 0.44, alpha: 0.5 },
            { u: 0.76, v: 0.38, scale: 0.44, alpha: 0.5 }
          ]);
          this.addMistLayer(3003583, 0.26);
          break;
        }
        default: {
          const accent = this.stage.accentColor ?? 3462041;
          this.addWisps(accent, [
            { u: 0.22, v: 0.36, scale: 0.4, alpha: 0.38 },
            { u: 0.5, v: 0.3, scale: 0.42, alpha: 0.34 },
            { u: 0.78, v: 0.36, scale: 0.4, alpha: 0.38 }
          ]);
          if (id !== 22) {
            this.addMistLayer(accent, 0.2);
          }
          break;
        }
      }
    }
    getWallBottomY() {
      return this.wallBottomY;
    }
    setScroll(scrollX) {
      this.scrollX = scrollX;
    }
    layout(w, h, floorScreenY, unitScale, wallSeamScreenY, bgBottomY, bgScale) {
      this.viewW = w;
      this.viewH = h;
      this.floorY = floorScreenY;
      this.unitScale = unitScale;
      this.wallBottomY = Math.round(
        wallSeamScreenY !== void 0 ? Math.min(wallSeamScreenY, floorScreenY - 26 * unitScale) : floorScreenY - 26 * unitScale
      );
      this.bgBottomY = bgBottomY ?? h;
      this.bgScale = bgScale ?? Math.max(w * 1.06 / 2048, h / 1024);
      this.positionAtlasSprites();
    }
    bgToScreen(u, v) {
      const bgCenterX = this.viewW * 0.5 - this.scrollX * 0.42;
      const x = bgCenterX + (u - 0.5) * 2048 * this.bgScale;
      const y = this.bgBottomY - (1 - v) * 1024 * this.bgScale;
      return { x, y };
    }
    positionAtlasSprites() {
      const w = this.viewW;
      const h = this.viewH;
      const u = Math.max(0.65, this.unitScale);
      const s = this.bgScale;
      const t = this.elapsed;
      for (const p of this.anchoredProps) {
        const pos = this.bgToScreen(p.u, p.v);
        const sway = p.swayAmp ? Math.sin(t * 1.1 + p.phase) * p.swayAmp * s : 0;
        const bob = p.bobAmp ? Math.cos(t * 1.4 + p.phase) * p.bobAmp * s : 0;
        p.sprite.setPosition(pos.x + sway, pos.y + bob);
        p.sprite.setScale(p.scale * s, (p.scaleY ?? p.scale) * s);
        if (p.pulseAmp && p.pulseFreq) {
          p.sprite.setAlpha(import_phaser8.default.Math.Clamp(p.baseAlpha + Math.sin(t * p.pulseFreq + p.phase) * p.pulseAmp, 0.15, 1));
        }
        if (p.spinRate) {
          p.sprite.setRotation(t * p.spinRate + p.phase);
        }
      }
      for (const wp of this.wispSprites) {
        const pos = this.bgToScreen(wp.u, wp.v);
        const ox = Math.sin(t * 0.75 + wp.phase) * wp.driftX * s;
        const oy = Math.cos(t * 1.05 + wp.phase) * wp.driftY * s;
        wp.sprite.setPosition(pos.x + ox, pos.y + oy).setScale(wp.scale * s);
        wp.sprite.setAlpha(wp.baseAlpha * (0.72 + 0.28 * Math.sin(t * 2.2 + wp.phase)));
      }
      const pxOff = -this.scrollX * 0.5;
      for (const m of this.mistSprites) {
        const mx = m.nx * w + pxOff;
        const my = this.floorY + (m.nyFrac - 0.91) * h + Math.sin(t * 0.85 + m.phase) * 5 * u;
        m.sprite.setPosition(mx, my).setScale(m.baseScaleX * u, m.baseScaleY * u);
        m.sprite.setAlpha(m.baseAlpha * (0.78 + 0.22 * Math.sin(t * 1.2 + m.phase)));
      }
    }
    update(dt) {
      this.elapsed += dt;
      for (const m of this.mistSprites) {
        m.nx += m.speed * dt;
        if (m.nx > 1.28) m.nx = -0.28;
        if (m.nx < -0.28) m.nx = 1.28;
      }
      for (const wp of this.wispSprites) {
        if (wp.fallSpeed) {
          wp.v += wp.fallSpeed * dt;
          if (wp.v > 0.84) wp.v = 0.12;
        }
      }
      this.positionAtlasSprites();
      this.updateHolidayOverlay(dt);
    }
    initHolidayOverlay() {
      if (!this.holiday) return;
      this.holidayGfx = this.scene.add.graphics().setDepth(4);
      const palette = this.holiday.palette;
      const isHalloween = this.holiday.id === "halloween";
      const count = this.holiday.id === "winter_holidays" ? 34 : 26;
      for (let i = 0; i < count; i++) {
        const color = palette[i % palette.length];
        this.holidayParticles.push({
          x: Math.random(),
          y: Math.random() * 0.82,
          vx: isHalloween ? import_phaser8.default.Math.FloatBetween(-0.015, 0.015) : import_phaser8.default.Math.FloatBetween(-0.018, 0.018),
          vy: isHalloween ? import_phaser8.default.Math.FloatBetween(-0.085, -0.032) : import_phaser8.default.Math.FloatBetween(0.035, 0.095),
          // Gently drifting downward
          size: import_phaser8.default.Math.FloatBetween(2.6, 5.4),
          color,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vRot: import_phaser8.default.Math.FloatBetween(-2.2, 2.2),
          alpha: import_phaser8.default.Math.FloatBetween(0.32, 0.65)
        });
      }
    }
    updateHolidayOverlay(dt) {
      if (!this.holiday || !this.holidayGfx) return;
      const id = this.holiday.id;
      const isHalloween = id === "halloween";
      for (const p of this.holidayParticles) {
        p.x += (p.vx + Math.sin(this.elapsed * 1.4 + p.phase) * 0.012) * dt;
        p.y += p.vy * dt;
        p.rot += p.vRot * dt;
        if (p.x < -0.04) p.x = 1.04;
        if (p.x > 1.04) p.x = -0.04;
        if (isHalloween) {
          if (p.y < 0.08) {
            p.y = 0.84;
            p.x = Math.random();
          }
        } else if (p.y > 0.84) {
          p.y = 0.06;
          p.x = Math.random();
        }
      }
      if (id === "new_years") {
        this.holidayBurstTimer -= dt;
        if (this.holidayBurstTimer <= 0 && this.holidayBursts.length < 3) {
          const pal = this.holiday.palette;
          this.holidayBursts.push({
            x: import_phaser8.default.Math.FloatBetween(0.14, 0.86),
            y: import_phaser8.default.Math.FloatBetween(0.18, 0.42),
            color: pal[Math.floor(Math.random() * pal.length)],
            age: 0,
            duration: import_phaser8.default.Math.FloatBetween(1.1, 1.6)
          });
          this.holidayBurstTimer = import_phaser8.default.Math.FloatBetween(0.85, 1.65);
        }
        for (let i = this.holidayBursts.length - 1; i >= 0; i--) {
          this.holidayBursts[i].age += dt;
          if (this.holidayBursts[i].age >= this.holidayBursts[i].duration) {
            this.holidayBursts.splice(i, 1);
          }
        }
      }
      this.renderHolidayOverlay();
    }
    renderHolidayOverlay() {
      if (!this.holiday || !this.holidayGfx) return;
      const g = this.holidayGfx;
      g.clear();
      const w = this.viewW;
      const h = this.viewH;
      const u = Math.max(0.65, this.unitScale);
      const id = this.holiday.id;
      const t = this.elapsed;
      if (id === "new_years") {
        for (const b of this.holidayBursts) {
          const prog = import_phaser8.default.Math.Clamp(b.age / b.duration, 0, 1);
          const fade = Math.sin(prog * Math.PI) * 0.58;
          const bx = b.x * w;
          const by = b.y * h;
          const rad = (16 + prog * 46) * u;
          const rays = 10;
          g.lineStyle(1.8 * u, b.color, fade);
          for (let r = 0; r < rays; r++) {
            const ang = r / rays * Math.PI * 2 + prog * 0.35;
            const inner = rad * 0.38;
            g.lineBetween(
              bx + Math.cos(ang) * inner,
              by + Math.sin(ang) * inner,
              bx + Math.cos(ang) * rad,
              by + Math.sin(ang) * rad
            );
            g.fillStyle(16708551, fade * 0.9);
            g.fillCircle(bx + Math.cos(ang) * rad, by + Math.sin(ang) * rad, 1.8 * u);
          }
        }
      }
      if (id === "halloween") {
        for (let i = 0; i < 4; i++) {
          const bx = ((t * (0.045 + i * 0.012) + i * 0.27) % 1.16 - 0.08) * w;
          const by = (0.2 + i * 0.055 + Math.sin(t * 2.4 + i * 1.7) * 0.025) * h;
          const wing = Math.sin(t * 10 + i * 2.1) * 5 * u;
          const span = (10 + i % 2 * 3) * u;
          g.lineStyle(2.2 * u, 591377, 0.55);
          g.lineBetween(bx - span, by - wing, bx - span * 0.35, by - 2 * u);
          g.lineBetween(bx - span * 0.35, by - 2 * u, bx, by + 1 * u);
          g.lineBetween(bx, by + 1 * u, bx + span * 0.35, by - 2 * u);
          g.lineBetween(bx + span * 0.35, by - 2 * u, bx + span, by - wing);
        }
      }
      for (const p of this.holidayParticles) {
        const px = p.x * w;
        const py = p.y * h;
        const s = p.size * u;
        const twinkle = 0.72 + 0.28 * Math.sin(t * 3.1 + p.phase);
        const a = p.alpha * twinkle;
        if (id === "new_years" || id === "mardi_gras") {
          if (id === "mardi_gras" && p.phase > 3.2) {
            g.fillStyle(p.color, a);
            g.fillCircle(px - s * 0.7, py, s * 0.45);
            g.fillCircle(px, py - s * 0.25, s * 0.52);
            g.fillCircle(px + s * 0.7, py, s * 0.45);
          } else {
            const cw = s * (0.6 + 0.6 * Math.abs(Math.cos(p.rot)));
            const ch = s * 0.65;
            g.fillStyle(p.color, a);
            g.fillRect(px - cw * 0.5, py - ch * 0.5, cw, ch);
          }
        } else if (id === "valentines") {
          g.fillStyle(p.color, a);
          g.fillCircle(px - s * 0.32, py - s * 0.15, s * 0.42);
          g.fillCircle(px + s * 0.32, py - s * 0.15, s * 0.42);
          g.fillTriangle(px - s * 0.72, py - s * 0.05, px + s * 0.72, py - s * 0.05, px, py + s * 0.72);
        } else if (id === "st_patricks") {
          g.fillStyle(p.color, a);
          g.fillCircle(px, py - s * 0.42, s * 0.42);
          g.fillCircle(px - s * 0.4, py + s * 0.12, s * 0.42);
          g.fillCircle(px + s * 0.4, py + s * 0.12, s * 0.42);
        } else if (id === "winter_holidays") {
          g.fillStyle(p.color, a);
          g.fillCircle(px, py, s * 0.55);
          g.fillStyle(16777215, a * 0.55);
          g.fillCircle(px, py, s * 0.25);
        } else {
          g.fillStyle(p.color, a);
          g.fillCircle(px, py, s * 0.52);
        }
      }
    }
    destroy() {
      for (const p of this.anchoredProps) p.sprite.destroy();
      for (const m of this.mistSprites) m.sprite.destroy();
      for (const w of this.wispSprites) w.sprite.destroy();
      this.holidayGfx?.destroy();
      this.holidayGfx = null;
      this.holidayParticles = [];
      this.holidayBursts = [];
      this.anchoredProps = [];
      this.mistSprites = [];
      this.wispSprites = [];
    }
  };

  // src/scenes/FightScene.ts
  var ARENA_W = 1280;
  var ARENA_LEFT = 95;
  var ARENA_RIGHT = 1185;
  var P1_START_X = 445;
  var P2_START_X = 835;
  var MOVE_SPEED = 320;
  var BACK_SPEED = 250;
  var JUMP_VEL = -940;
  var GRAVITY = 2050;
  var KICK_STEP_DURATION = 0.24;
  var KICK_FINAL_STEP_DURATION = 0.27;
  var KICK_REACH = 244;
  var IVORY_SPIN_KICK_REACH = 252;
  var PUSHBOX_VERT_OVERLAP = 245;
  var EVADE_DURATION = 0.34;
  var EVADE_COOLDOWN = 0.72;
  var EVADE_SPEED = 560;
  var WALK_STRIDE_LOGICAL = 210;
  var _FightScene = class _FightScene extends import_phaser9.default.Scene {
    constructor() {
      super({ key: "FightScene" });
      __publicField(this, "run");
      __publicField(this, "totalFights", TOTAL_FIGHTS);
      __publicField(this, "stageDef");
      __publicField(this, "p1Def");
      __publicField(this, "p2Def");
      __publicField(this, "bestOf", 3);
      __publicField(this, "roundsToWin", 2);
      __publicField(this, "p1RoundsWon", 0);
      __publicField(this, "p2RoundsWon", 0);
      __publicField(this, "currentRound", 1);
      __publicField(this, "p1");
      __publicField(this, "p2");
      __publicField(this, "hazard");
      // The movement cycle is visual and follows simulation time, including pauses.
      __publicField(this, "gingaClock", 0);
      __publicField(this, "openingTime", 0);
      __publicField(this, "gingaMarker");
      // Match flow
      __publicField(this, "roundPhase", "fighting");
      __publicField(this, "roundWinnerIsPlayer", null);
      __publicField(this, "roundEndTimer", 0);
      __publicField(this, "voiceWaitElapsed", 0);
      __publicField(this, "pendingWinVoice", null);
      __publicField(this, "hitStopTimer", 0);
      __publicField(this, "aiDecisionTimer", 0);
      __publicField(this, "aiIntent", "idle");
      __publicField(this, "aiComboChoice", 0);
      // Visuals
      __publicField(this, "bgImg");
      __publicField(this, "floorDeckTile");
      __publicField(this, "floorDeckTrimGfx");
      __publicField(this, "floorEtchImg");
      __publicField(this, "floorEtchBaseX", 640);
      __publicField(this, "atmosphere");
      __publicField(this, "hazardGfx");
      __publicField(this, "iceOverlayGfx");
      __publicField(this, "fxGfx");
      __publicField(this, "iceShards", []);
      __publicField(this, "rubyGlitter", []);
      __publicField(this, "sigKickFx", []);
      __publicField(this, "cyberSparks", []);
      __publicField(this, "impactClearTimer");
      __publicField(this, "popups", []);
      // Separate caption layer for Ivory's "Chute giratório!" callout
      __publicField(this, "ivoryCaptionBg");
      __publicField(this, "ivoryCaptionTxt");
      __publicField(this, "ivoryCaptionTimer", 0);
      // HUD
      __publicField(this, "hudTopBg");
      __publicField(this, "p1HpBg");
      __publicField(this, "p1HpTrail");
      __publicField(this, "p1HpFill");
      __publicField(this, "p1NameTxt");
      __publicField(this, "p1RecordTxt");
      __publicField(this, "p2HpBg");
      __publicField(this, "p2HpTrail");
      __publicField(this, "p2HpFill");
      __publicField(this, "p2NameTxt");
      __publicField(this, "p2StageTxt");
      __publicField(this, "skullGlow");
      __publicField(this, "skullIcon");
      __publicField(this, "skullFxGfx");
      __publicField(this, "skullSpeechGfx");
      __publicField(this, "skullSpeechTxt");
      __publicField(this, "skullTalkTimer", 0);
      __publicField(this, "dialogueQueue", []);
      __publicField(this, "dialogueClip");
      __publicField(this, "dialogueSpeaker");
      __publicField(this, "dialogueEnabled", true);
      __publicField(this, "skullBaseScale", 0.25);
      __publicField(this, "fightCounterTxt");
      __publicField(this, "p1Pips", []);
      __publicField(this, "p2Pips", []);
      __publicField(this, "bannerTxt");
      __publicField(this, "whisperTxt");
      __publicField(this, "controlsFooterBg");
      __publicField(this, "controlsFooterTxt");
      // Pause overlay
      __publicField(this, "paused", false);
      __publicField(this, "pauseOverlay");
      __publicField(this, "pauseSelection", 0);
      // Resume, change fighter, castle menu
      __publicField(this, "switchChoice", null);
      __publicField(this, "switchLoading", false);
      __publicField(this, "switchFailed", false);
      __publicField(this, "pauseTitleTxt");
      __publicField(this, "pauseResumeTxt");
      __publicField(this, "pauseFighterTxt");
      __publicField(this, "pauseMenuTxt");
      __publicField(this, "pauseHintTxt");
      // Layout cache
      __publicField(this, "viewW", 1280);
      __publicField(this, "viewH", 720);
      __publicField(this, "floorScreenY", 635);
      __publicField(this, "unitScale", 1);
      __publicField(this, "onResizeBound");
    }
    get gingaBeat() {
      return Math.cos(this.gingaClock * Math.PI * 2 / 0.78);
    }
    init(data) {
      this.run = data?.run ? { ...data.run } : {
        playerFighterId: 1,
        gameMode: "arcade",
        difficulty: "normal",
        seriesMode: "auto",
        fightIndex: 0,
        wins: 0,
        losses: 0,
        totalKicksLanded: 0,
        totalBlocks: 0
      };
      this.run.gameMode = "arcade";
      this.run.finalChallengerId = this.run.playerFighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
      this.p1Def = getFighterDefById(this.run.playerFighterId);
      this.p2Def = getOpponentForFight(this.run.fightIndex, this.run.playerFighterId, this.run.finalChallengerId);
      this.stageDef = getStageForFight(this.run.fightIndex, this.p1Def.id, this.p2Def.id);
      this.bestOf = getBestOfForFight(this.run.fightIndex, this.run.seriesMode);
      this.roundsToWin = Math.ceil(this.bestOf / 2);
      this.p1RoundsWon = 0;
      this.p2RoundsWon = 0;
      this.currentRound = 1;
      this.roundPhase = "fighting";
      this.roundWinnerIsPlayer = null;
      this.roundEndTimer = 0;
      this.voiceWaitElapsed = 0;
      this.pendingWinVoice = null;
      this.hitStopTimer = 0;
      this.aiDecisionTimer = 0;
      this.aiIntent = "idle";
      this.skullTalkTimer = 0;
      try {
        this.dialogueEnabled = localStorage.getItem("roda_fighter_voices") !== "off";
      } catch {
        this.dialogueEnabled = true;
      }
      this.dialogueQueue = this.dialogueEnabled ? [this.p1Def, this.p2Def] : [];
      this.ivoryCaptionTimer = 0;
      this.paused = false;
      this.pauseSelection = 0;
      this.switchChoice = null;
      this.switchLoading = false;
      this.switchFailed = false;
      this.popups = [];
      this.iceShards = [];
      this.rubyGlitter = [];
      this.sigKickFx = [];
      this.cyberSparks = [];
      this.p1Pips = [];
      this.p2Pips = [];
    }
    preload() {
      this.cleanupUnusedFightTextures();
      let queued = 0;
      if (this.dialogueEnabled) {
        for (const [id, line] of Object.entries(manifest_default)) {
          const key = "fighter_voice_" + id;
          if (!this.cache.audio.exists(key)) {
            this.load.audio(key, line.file);
            queued++;
          }
        }
      }
      const bgmTrack = this.pickFightBgmTrack();
      const bgmUrlMap = {
        bgm_heather: "assets/audio/heather_hiphop_bgm.mp3",
        bgm_prisma: "assets/audio/prisma_hiphop_bgm.mp3",
        bgm_zelia: "assets/audio/zelia_hiphop_bgm.mp3"
      };
      const bgmUrl = bgmUrlMap[bgmTrack];
      if (bgmUrl && !this.cache.audio.exists(bgmTrack)) {
        this.load.audio(bgmTrack, bgmUrl);
        queued++;
      }
      if (!this.textures.exists(this.stageDef.key)) {
        this.load.image(this.stageDef.key, `assets/backgrounds/${this.stageDef.key}.webp`);
        queued++;
      }
      const stageAnimKey = `${this.stageDef.key}_anim`;
      if (this.stageDef.id <= 14 && !this.textures.exists(stageAnimKey)) {
        this.load.spritesheet(stageAnimKey, `assets/sprites/stage_atlas/${stageAnimKey}.webp`, {
          frameWidth: 512,
          frameHeight: 512
        });
        queued++;
      }
      const activeFighters = [this.p1Def, this.p2Def];
      queued += this.queueFighterTextures(activeFighters);
      if (queued > 0) {
        applyHiDpiCamera(this);
        const { width: w, height: h } = getLogicalSize(this);
        const backdrop = this.textures.exists("stage_12") ? this.add.image(w / 2, h / 2, "stage_12").setScale(Math.max(w / 2048, h / 1024)).setAlpha(0.35) : null;
        const label = this.add.text(
          w / 2,
          h / 2,
          `ENTERING STAGE ${this.stageDef.id}: ${this.stageDef.name}!`,
          {
            fontFamily: "Bangers, Georgia, serif",
            fontSize: "36px",
            color: "#fde047",
            stroke: "#090611",
            strokeThickness: 7
          }
        ).setOrigin(0.5);
        this.load.once("complete", () => {
          backdrop?.destroy();
          label.destroy();
        });
      }
    }
    // Used at stage entry and for the incoming player while the match is paused.
    queueFighterTextures(activeFighters) {
      let queued = 0;
      let anyTwin = false;
      for (const def of activeFighters) {
        const dodgeCfg = getDodgeAtlasConfig(def.id);
        if (dodgeCfg && !this.textures.exists(dodgeCfg.textureKey)) {
          this.load.spritesheet(dodgeCfg.textureKey, dodgeCfg.assetPath, {
            frameWidth: DODGE_CELL_SIZE,
            frameHeight: DODGE_CELL_SIZE
          });
          queued++;
        }
        const comboCfg = getComboAtlasConfig(def.id);
        if (comboCfg && !this.textures.exists(comboCfg.textureKey)) {
          this.load.spritesheet(comboCfg.textureKey, comboCfg.assetPath, {
            frameWidth: COMBO_CELL_SIZE,
            frameHeight: COMBO_CELL_SIZE
          });
          queued++;
        }
        const walkCfg = getWalkAtlasConfig(def.id);
        if (walkCfg) {
          if (!this.textures.exists(walkCfg.fwdKey)) {
            this.load.spritesheet(walkCfg.fwdKey, walkCfg.fwdPath, {
              frameWidth: WALK_CELL_SIZE,
              frameHeight: WALK_CELL_SIZE
            });
            queued++;
          }
          if (walkCfg.backKey !== walkCfg.fwdKey && !this.textures.exists(walkCfg.backKey)) {
            this.load.spritesheet(walkCfg.backKey, walkCfg.backPath, {
              frameWidth: WALK_CELL_SIZE,
              frameHeight: WALK_CELL_SIZE
            });
            queued++;
          }
        }
        if (isKeisha(def.id) || isCustomMoveFighter(def.id)) {
          const sigKick2 = getSignatureKickConfig(def.id);
          if (sigKick2 && !this.textures.exists(sigKick2.textureKey)) {
            this.load.spritesheet(sigKick2.textureKey, sigKick2.assetPath, {
              frameWidth: sigKick2.cellWidth,
              frameHeight: sigKick2.cellHeight
            });
            queued++;
          }
          continue;
        }
        if (isAnkhara(def.id)) {
          for (const suf of _FightScene.ANKHARA_CHAR_SUFFIXES) {
            const atlasKey = `ankhara_${suf}`;
            if (!this.textures.exists(atlasKey)) {
              this.load.spritesheet(atlasKey, `assets/sprites/ankhara/${atlasKey}.webp`, {
                frameWidth: ANKHARA_CELL_SIZE,
                frameHeight: ANKHARA_CELL_SIZE
              });
              queued++;
            }
          }
          for (const walkAnim of ["ankhara_walk_fwd", "ankhara_walk_back"]) {
            if (!this.textures.exists(`${walkAnim}__f000`)) {
              this.load.pack(`${walkAnim}_pack`, `assets/${walkAnim}/pack.json`);
              queued++;
            }
          }
          continue;
        }
        if (isWinterTwin(def.id)) {
          anyTwin = true;
          const prefix = getWinterAtlasPrefix(def.id);
          for (const suf of _FightScene.WINTER_CHAR_SUFFIXES) {
            const atlasKey = `${prefix}_${suf}`;
            if (!this.textures.exists(atlasKey)) {
              this.load.spritesheet(atlasKey, `assets/sprites/${prefix}/${atlasKey}.webp`, {
                frameWidth: HOLLY_CELL_SIZE,
                frameHeight: HOLLY_CELL_SIZE
              });
              queued++;
            }
          }
          if (def.id === HOLLY_FIGHTER_ID) {
            for (const spinKey of _FightScene.HOLLY_SPIN_ATLASES) {
              if (!this.textures.exists(spinKey)) {
                this.load.spritesheet(spinKey, `assets/sprites/holly/${spinKey}.webp`, {
                  frameWidth: HOLLY_CELL_SIZE,
                  frameHeight: HOLLY_CELL_SIZE
                });
                queued++;
              }
            }
          }
          if (def.id === IVORY_FIGHTER_ID) {
            for (const spinKey of _FightScene.IVORY_SPIN_ATLASES) {
              if (!this.textures.exists(spinKey)) {
                this.load.spritesheet(spinKey, `assets/sprites/ivory/${spinKey}.webp`, {
                  frameWidth: HOLLY_CELL_SIZE,
                  frameHeight: HOLLY_CELL_SIZE
                });
                queued++;
              }
            }
          }
          continue;
        }
        const actionsKey = `${def.key}_actions`;
        if (!this.textures.exists(actionsKey)) {
          this.load.spritesheet(actionsKey, `assets/sprites/${actionsKey}.webp`, {
            frameWidth: 256,
            frameHeight: 256
          });
          queued++;
        }
        const walkKey = `${def.key}_walk`;
        if (!walkCfg && !this.textures.exists(walkKey)) {
          this.load.spritesheet(walkKey, `assets/sprites/${walkKey}.webp`, {
            frameWidth: 256,
            frameHeight: 256
          });
          queued++;
        }
        if (isRuby(def.id) && !this.textures.exists("fighter_06_kick")) {
          this.load.spritesheet("fighter_06_kick", "assets/sprites/fighter_06_kick.webp", {
            frameWidth: 256,
            frameHeight: 256
          });
          queued++;
        }
        const sigKick = getSignatureKickConfig(def.id);
        if (sigKick && !this.textures.exists(sigKick.textureKey)) {
          this.load.spritesheet(sigKick.textureKey, sigKick.assetPath, {
            frameWidth: sigKick.cellWidth,
            frameHeight: sigKick.cellHeight
          });
          queued++;
        }
        if (isAmber(def.id) && !this.textures.exists("fighter_08_cartwheel")) {
          this.load.spritesheet("fighter_08_cartwheel", "assets/sprites/fighter_08_cartwheel.webp", {
            frameWidth: AMBER_CARTWHEEL_CELL_W,
            frameHeight: AMBER_CARTWHEEL_CELL_H
          });
          queued++;
        }
      }
      if (anyTwin) {
        for (const fxKey of _FightScene.WINTER_FX_ATLASES) {
          if (!this.textures.exists(fxKey)) {
            this.load.spritesheet(fxKey, `assets/sprites/holly/${fxKey}.webp`, {
              frameWidth: HOLLY_CELL_SIZE,
              frameHeight: HOLLY_CELL_SIZE
            });
            queued++;
          }
        }
      }
      return queued;
    }
    cleanupUnusedFightTextures() {
      const keepKeys = /* @__PURE__ */ new Set([
        "stage_01",
        "stage_01_anim",
        "stage_12",
        this.stageDef.key,
        `${this.stageDef.key}_anim`,
        `${this.p1Def.key}_actions`,
        `${this.p1Def.key}_walk`,
        `${this.p2Def.key}_actions`,
        `${this.p2Def.key}_walk`
      ]);
      if (isRuby(this.p1Def.id) || isRuby(this.p2Def.id)) {
        keepKeys.add("fighter_06_kick");
      } else if (this.textures.exists("fighter_06_kick")) {
        this.textures.remove("fighter_06_kick");
      }
      for (const sig of SIGNATURE_KICK_LIST) {
        if (this.p1Def.id === sig.fighterId || this.p2Def.id === sig.fighterId) {
          keepKeys.add(sig.textureKey);
        } else if (this.textures.exists(sig.textureKey)) {
          this.textures.remove(sig.textureKey);
        }
      }
      const p1DodgeKey = getDodgeAtlasConfig(this.p1Def.id)?.textureKey;
      const p2DodgeKey = getDodgeAtlasConfig(this.p2Def.id)?.textureKey;
      for (const dodgeCfg of FIGHTER_DODGE_ATLAS_LIST) {
        if (dodgeCfg.textureKey === p1DodgeKey || dodgeCfg.textureKey === p2DodgeKey) {
          keepKeys.add(dodgeCfg.textureKey);
        } else if (this.textures.exists(dodgeCfg.textureKey)) {
          this.textures.remove(dodgeCfg.textureKey);
        }
      }
      const p1ComboKey = getComboAtlasConfig(this.p1Def.id)?.textureKey;
      const p2ComboKey = getComboAtlasConfig(this.p2Def.id)?.textureKey;
      for (const comboCfg of FIGHTER_COMBO_ATLAS_LIST) {
        if (comboCfg.textureKey === p1ComboKey || comboCfg.textureKey === p2ComboKey) {
          keepKeys.add(comboCfg.textureKey);
        } else if (this.textures.exists(comboCfg.textureKey)) {
          this.textures.remove(comboCfg.textureKey);
        }
      }
      for (const fighter of [this.p1Def, this.p2Def]) {
        const cfg = getWalkAtlasConfig(fighter.id);
        if (!cfg) continue;
        keepKeys.add(cfg.fwdKey);
        keepKeys.add(cfg.backKey);
      }
      for (const cfg of FIGHTER_WALK_ATLAS_LIST) {
        for (const key of [cfg.fwdKey, cfg.backKey]) {
          if (!keepKeys.has(key) && this.textures.exists(key)) this.textures.remove(key);
        }
      }
      if (isAmber(this.p1Def.id) || isAmber(this.p2Def.id)) {
        keepKeys.add("fighter_08_cartwheel");
      } else if (this.textures.exists("fighter_08_cartwheel")) {
        this.textures.remove("fighter_08_cartwheel");
      }
      let anyTwin = false;
      for (const def of [this.p1Def, this.p2Def]) {
        if (isAnkhara(def.id)) {
          for (const suf of _FightScene.ANKHARA_CHAR_SUFFIXES) {
            keepKeys.add(`ankhara_${suf}`);
          }
        }
        if (isWinterTwin(def.id)) {
          anyTwin = true;
          const prefix = getWinterAtlasPrefix(def.id);
          for (const suf of _FightScene.WINTER_CHAR_SUFFIXES) {
            keepKeys.add(`${prefix}_${suf}`);
          }
          if (def.id === HOLLY_FIGHTER_ID) {
            for (const spinKey of _FightScene.HOLLY_SPIN_ATLASES) {
              keepKeys.add(spinKey);
            }
          }
          if (def.id === IVORY_FIGHTER_ID) {
            for (const spinKey of _FightScene.IVORY_SPIN_ATLASES) {
              keepKeys.add(spinKey);
            }
          }
        }
      }
      if (anyTwin) {
        for (const fxKey of _FightScene.WINTER_FX_ATLASES) keepKeys.add(fxKey);
      }
      for (const f of FIGHTERS) {
        if (isWinterTwin(f.id) || isAnkhara(f.id) || isKeisha(f.id) || isCustomMoveFighter(f.id)) continue;
        for (const suffix of ["_actions", "_walk"]) {
          const key = `${f.key}${suffix}`;
          if (!keepKeys.has(key) && this.textures.exists(key)) {
            this.textures.remove(key);
          }
        }
      }
      for (const suf of _FightScene.ANKHARA_CHAR_SUFFIXES) {
        const key = `ankhara_${suf}`;
        if (!keepKeys.has(key) && this.textures.exists(key)) {
          this.textures.remove(key);
        }
      }
      for (const prefix of ["holly", "ivory"]) {
        for (const suf of _FightScene.WINTER_CHAR_SUFFIXES) {
          const key = `${prefix}_${suf}`;
          if (!keepKeys.has(key) && this.textures.exists(key)) {
            this.textures.remove(key);
          }
        }
      }
      for (const spinKey of _FightScene.HOLLY_SPIN_ATLASES) {
        if (!keepKeys.has(spinKey) && this.textures.exists(spinKey)) {
          this.textures.remove(spinKey);
        }
      }
      for (const spinKey of _FightScene.IVORY_SPIN_ATLASES) {
        if (!keepKeys.has(spinKey) && this.textures.exists(spinKey)) {
          this.textures.remove(spinKey);
        }
      }
      for (const fxKey of _FightScene.WINTER_FX_ATLASES) {
        if (!keepKeys.has(fxKey) && this.textures.exists(fxKey)) {
          this.textures.remove(fxKey);
        }
      }
      for (const { key } of STAGES) {
        if (!keepKeys.has(key) && this.textures.exists(key)) {
          this.textures.remove(key);
        }
        const animTexKey = `${key}_anim`;
        if (!keepKeys.has(animTexKey) && this.textures.exists(animTexKey)) {
          if (this.anims.exists(`${animTexKey}_loop`)) this.anims.remove(`${animTexKey}_loop`);
          if (this.anims.exists(`${animTexKey}_loop_rev`)) this.anims.remove(`${animTexKey}_loop_rev`);
          this.textures.remove(animTexKey);
        }
      }
    }
    ensureBloodAnimations() {
      if (!this.textures.exists("blood_splatter")) return;
      if (!this.anims.exists("blood_spit")) {
        this.anims.create({
          key: "blood_spit",
          frames: this.anims.generateFrameNumbers("blood_splatter", { start: 0, end: 3 }),
          frameRate: 15,
          repeat: 0
        });
      }
      if (!this.anims.exists("blood_burst")) {
        this.anims.create({
          key: "blood_burst",
          frames: this.anims.generateFrameNumbers("blood_splatter", { start: 4, end: 7 }),
          frameRate: 16,
          repeat: 0
        });
      }
    }
    pickFightBgmTrack() {
      if (isHeather(this.p1Def.id) || isHeather(this.p2Def.id)) return "bgm_heather";
      if (isPrisma(this.p1Def.id) || isPrisma(this.p2Def.id)) return "bgm_prisma";
      if (isZelia(this.p1Def.id) || isZelia(this.p2Def.id)) return "bgm_zelia";
      if (isSteampunkFighter(this.p1Def.id) || isSteampunkFighter(this.p2Def.id)) return "bgm_steampunk";
      if (isGothicNewFighter(this.p1Def.id) || isGothicNewFighter(this.p2Def.id)) return "bgm_gothic";
      if (this.stageDef.id === HOLLY_STAGE_ID || isWinterTwin(this.p1Def.id) || isWinterTwin(this.p2Def.id)) {
        return "bgm_frosted";
      }
      return "bgm";
    }
    create() {
      this.openingTime = 0.9;
      this.gingaClock = 0;
      inputManager.init();
      inputManager.resetEdges();
      audio.setBgmTrack(this, this.pickFightBgmTrack());
      inputManager.onFirstGesture(() => audio.unlockAndStartBgm(this));
      this.ensureBloodAnimations();
      this.bgImg = this.add.image(0, 0, this.stageDef.key).setOrigin(0.5, 1).setDepth(1);
      if (this.textures.exists("castle_floor_tile")) {
        this.floorDeckTile = this.add.tileSprite(0, 0, 1280, 180, "castle_floor_tile").setOrigin(0.5, 0).setDepth(3.5).setAlpha(0.86);
      }
      this.floorDeckTrimGfx = this.add.graphics().setDepth(3.8);
      this.floorEtchImg = this.createFloorDisclaimerEtching();
      this.atmosphere = new StageAtmosphere(this, this.stageDef);
      this.hazardGfx = this.add.graphics().setDepth(12);
      this.iceOverlayGfx = this.add.graphics().setDepth(26);
      this.fxGfx = this.add.graphics().setDepth(30);
      this.p1 = this.createFighter(true, this.p1Def, P1_START_X, 1);
      this.p2 = this.createFighter(false, this.p2Def, P2_START_X, -1);
      this.hazard = {
        phase: "idle",
        timer: this.stageDef.hazardIntervalMs * 0.65 / 1e3,
        x: 640,
        halfWidth: 68,
        hitPlayer: false,
        hitEnemy: false
      };
      this.createHud();
      this.createPauseOverlay();
      applyHiDpiCamera(this);
      const { width: initW, height: initH } = getLogicalSize(this);
      this.layout(initW, initH);
      this.triggerStageComments();
      this.syncFighterSprites();
      const isFinalBossFight = this.run.fightIndex === this.totalFights - 1;
      const startBanner = isFinalBossFight ? `FINAL RODA \u2022 ${this.p2Def.name}!` : `FIGHT ${this.run.fightIndex + 1} \u2022 ROUND 1!`;
      this.showBanner(
        startBanner,
        isFinalBossFight ? "#f43f5e" : "#fde047",
        isFinalBossFight ? 1.75 : 1.35
      );
      this.triggerSkullAnnouncement(SKULL_INTRO_LINE, 3.5, "skull_intro");
      this.onResizeBound = (size) => {
        applyHiDpiCamera(this);
        const { width, height } = getLogicalSizeFromResize(size);
        this.layout(width, height);
        this.syncFighterSprites();
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
        this.dialogueQueue = [];
        this.stopDialogue();
        audio.stopAllVoices();
        this.atmosphere?.destroy();
        this.atmosphere = void 0;
      });
      this.syncWindowState();
    }
    /**
     * Generates a weathered, perspective-foreshortened "17+ MATURE CONTENT" etching
     * chiseled directly into each stage's floor material (stone, ice, marble, or hardwood).
     */
    createFloorDisclaimerEtching() {
      const material = this.stageDef.id === HOLLY_STAGE_ID ? "ice" : this.stageDef.id === ANKHARA_STAGE_ID ? "marble" : this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID ? "wood" : "stone";
      const texKey = `floor_etch_${material}`;
      if (!this.textures.exists(texKey)) {
        const palette = {
          stone: {
            groove: "rgba(8, 6, 14, 0.92)",
            core: "rgba(18, 16, 26, 0.68)",
            bevel: "rgba(203, 213, 225, 0.44)"
          },
          ice: {
            groove: "rgba(12, 42, 74, 0.85)",
            core: "rgba(24, 68, 108, 0.56)",
            bevel: "rgba(224, 242, 254, 0.62)"
          },
          marble: {
            groove: "rgba(4, 28, 26, 0.9)",
            core: "rgba(10, 44, 40, 0.64)",
            bevel: "rgba(153, 246, 228, 0.48)"
          },
          wood: {
            groove: "rgba(28, 13, 5, 0.88)",
            core: "rgba(54, 26, 10, 0.62)",
            bevel: "rgba(245, 198, 128, 0.36)"
          }
        }[material];
        const srcW = 880;
        const srcH = 150;
        const srcCanvas = document.createElement("canvas");
        srcCanvas.width = srcW;
        srcCanvas.height = srcH;
        const ctx = srcCanvas.getContext("2d");
        if (ctx) {
          const cx = srcW * 0.5;
          const drawChiseled = (drawFn) => {
            ctx.save();
            ctx.translate(1.8, 2);
            ctx.fillStyle = palette.bevel;
            ctx.strokeStyle = palette.bevel;
            drawFn(ctx);
            ctx.restore();
            ctx.save();
            ctx.translate(-1.5, -1.6);
            ctx.fillStyle = palette.groove;
            ctx.strokeStyle = palette.groove;
            drawFn(ctx);
            ctx.restore();
            ctx.save();
            ctx.fillStyle = palette.core;
            ctx.strokeStyle = palette.core;
            drawFn(ctx);
            ctx.restore();
          };
          drawChiseled((c) => {
            c.lineWidth = 2.6;
            c.beginPath();
            c.moveTo(76, 24);
            c.lineTo(310, 24);
            c.moveTo(334, 24);
            c.lineTo(546, 24);
            c.moveTo(570, 24);
            c.lineTo(804, 24);
            c.moveTo(64, 130);
            c.lineTo(372, 130);
            c.moveTo(508, 130);
            c.lineTo(816, 130);
            c.stroke();
            for (const dx of [58, 822]) {
              c.beginPath();
              c.moveTo(dx, 68);
              c.lineTo(dx + 9, 77);
              c.lineTo(dx, 86);
              c.lineTo(dx - 9, 77);
              c.closePath();
              c.fill();
            }
            c.textAlign = "center";
            c.textBaseline = "middle";
            c.font = '700 44px Georgia, "Times New Roman", serif';
            c.fillText("17+  MATURE  CONTENT", cx, 67);
            c.font = "700 18px ChakraPetch, Georgia, sans-serif";
            c.fillText("STRONG LANGUAGE  \xB7  ARCADE COMBAT VIOLENCE", cx, 108);
          });
          ctx.save();
          ctx.globalCompositeOperation = "destination-out";
          let seed = material === "stone" ? 1337 : material === "ice" ? 2027 : material === "marble" ? 4099 : 7717;
          const rand = () => {
            seed = seed * 1664525 + 1013904223 >>> 0;
            return seed / 4294967296;
          };
          ctx.strokeStyle = "rgba(0, 0, 0, 0.72)";
          for (let i = 0; i < 9; i++) {
            let x = 70 + rand() * (srcW - 140);
            let y = 12 + rand() * (srcH - 24);
            ctx.lineWidth = 1.2 + rand() * 1.6;
            ctx.beginPath();
            ctx.moveTo(x, y);
            const segs = 3 + Math.floor(rand() * 3);
            for (let s = 0; s < segs; s++) {
              x += (rand() - 0.5) * 44;
              y += (rand() - 0.35) * 26;
              ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
          for (let i = 0; i < 220; i++) {
            const px = 48 + rand() * (srcW - 96);
            const py = 14 + rand() * (srcH - 28);
            const rx = 1 + rand() * 3.8;
            const ry = 0.8 + rand() * 2.2;
            ctx.fillStyle = `rgba(0, 0, 0, ${0.22 + rand() * 0.45})`;
            ctx.beginPath();
            ctx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        const dstW = srcW;
        const dstH = 108;
        const tex = this.textures.createCanvas(texKey, dstW, dstH);
        if (tex) {
          const dCtx = tex.getContext();
          const topWidthFrac = 0.76;
          for (let y = 0; y < dstH; y++) {
            const t = y / Math.max(1, dstH - 1);
            const srcY = Math.min(srcH - 1, Math.floor(Math.pow(t, 1.14) * (srcH - 1)));
            const rowW = dstW * (topWidthFrac + (1 - topWidthFrac) * t);
            const rowX = (dstW - rowW) * 0.5;
            dCtx.drawImage(srcCanvas, 0, srcY, srcW, 1, rowX, y, rowW, 1);
          }
          tex.refresh();
        }
      }
      const baseAlpha = material === "wood" ? 0.52 : material === "ice" ? 0.56 : 0.62;
      return this.add.image(0, 0, texKey).setOrigin(0.5, 0.5).setDepth(3.9).setAlpha(baseAlpha);
    }
    triggerStageComments() {
      if (this.run.fightIndex === this.totalFights - 1) {
        const lines = getFinalBossIntroLines(this.p1.def, this.p2.def);
        this.p1.commentTxt.setText(lines.playerLine);
        this.p1.commentDelay = 0;
        this.p1.commentTimer = 4.6;
        this.p2.commentTxt.setText(lines.opponentLine);
        this.p2.commentDelay = 0.25;
        this.p2.commentTimer = 4.6;
        return;
      }
      const storyLines = getCastleStoryIntroLines(
        this.p1.def,
        this.p2.def,
        this.stageDef.id,
        this.run.fightIndex
      );
      this.p1.commentTxt.setText(storyLines.p1Line);
      this.p1.commentDelay = 0;
      this.p1.commentTimer = this.run.fightIndex < 2 ? 4.2 : 3.5;
      this.p2.commentTxt.setText(storyLines.p2Line);
      this.p2.commentDelay = 0.25;
      this.p2.commentTimer = this.run.fightIndex < 2 ? 4.2 : 3.5;
    }
    triggerStoryCallout(speaker, trigger, force = false) {
      if (!force && (speaker.rivalryCalloutCooldown > 0 || speaker.commentTimer > 0.2)) return;
      const opponent = speaker === this.p1 ? this.p2 : this.p1;
      const seed = Math.floor(this.time.now * 0.01) + this.run.fightIndex * 7 + this.currentRound * 13 + speaker.def.id;
      const line = getStoryMidFightLine(speaker.def.id, opponent.def.id, trigger, seed);
      speaker.commentTxt.setText(line);
      speaker.commentDelay = 0;
      speaker.commentTimer = 2.4;
      speaker.rivalryCalloutCooldown = 5.4;
    }
    createFighter(isPlayer, def, startX, facing) {
      const isHolly = isWinterTwin(def.id);
      const isAnk = isAnkhara(def.id);
      const isKei = isKeisha(def.id);
      const shadow = this.add.ellipse(0, 0, 148, 32, 0, 0.5).setDepth(14);
      const sprite = this.add.sprite(0, 0, def.key, 0).setOrigin(
        isHolly ? HOLLY_ORIGIN_X : isAnk ? ANKHARA_ORIGIN_X : isKei ? KEISHA_ORIGIN_X : 0.5,
        isHolly ? HOLLY_ORIGIN_Y : isAnk ? ANKHARA_ORIGIN_Y : isKei ? KEISHA_ORIGIN_Y : 0.968
      ).setDepth(isPlayer ? 20 : 19);
      let hollyBreathSprite;
      let hollySnowSprite;
      if (isHolly) {
        hollyBreathSprite = this.add.sprite(0, 0, this.textures.exists("holly_breath") ? "holly_breath" : def.key, 0).setOrigin(0.18, 0.52).setDepth(isPlayer ? 21 : 20).setVisible(false);
        hollySnowSprite = this.add.sprite(0, 0, this.textures.exists("holly_snow") ? "holly_snow" : def.key, 0).setOrigin(0.5, 0.78).setDepth(isPlayer ? 21 : 20).setVisible(false);
      }
      const styleBadge = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "15px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(25).setVisible(false);
      const commentGfx = this.add.graphics().setDepth(46);
      const commentTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "11.5px",
        color: "#0f172a",
        align: "center",
        wordWrap: { width: 250 }
      }).setOrigin(0.5).setDepth(47).setVisible(false);
      return {
        isPlayer,
        def,
        sprite,
        hollyBreathSprite,
        hollySnowSprite,
        shadow,
        styleBadge,
        commentGfx,
        commentTxt,
        commentTimer: 0,
        commentDelay: 0,
        x: startX,
        y: 0,
        vx: 0,
        vy: 0,
        actualVx: 0,
        facing,
        hp: 100,
        displayHp: 100,
        state: "idle",
        stateTimer: 0,
        walkCycle: 0,
        lastWalkStepInt: 0,
        breathePhase: isPlayer ? 0 : 1.7,
        blinkTimer: import_phaser9.default.Math.FloatBetween(1.4, 3.2),
        blinkDuration: 0,
        role: false,
        feintTimer: 0,
        feintCooldown: 0,
        counterWindow: 0,
        weightShift: 0,
        evadeCooldown: 0,
        evadeDir: facing,
        activeKickCombo: null,
        knockdownTime: 0,
        kickComboStep: 0,
        kickStepDuration: KICK_STEP_DURATION,
        kickStepHasHit: false,
        kickHitsLanded: 0,
        kickComboDamage: 0,
        kickCooldown: 0,
        flashTimer: 0,
        hollyAttackElapsedMs: 0,
        hollyAttackFacing: facing,
        hollyStrikeConsumed: [false, false, false],
        hollyLastStepIdx: -1,
        hollyCrouchLevel: 0,
        hollyLandTimer: 0,
        hollyHitDuration: 0.3,
        ivoryChainQueued: false,
        ivoryChainCount: 0,
        ivoryComboWindowTimer: 0,
        ankharaAttackPhase: "launch",
        ankharaPhaseElapsedMs: 0,
        ankharaAttackFacing: facing,
        ankharaSpinCount: 0,
        ankharaSpinHitConsumed: false,
        ankharaChainQueued: false,
        ankharaHitVariant: 0,
        ankharaCrouchLevel: 0,
        rubyKickElapsedMs: 0,
        rubyKickFacing: facing,
        rubyStrikeConsumed: [false, false, false],
        rubyLastStepIdx: -1,
        sigKickElapsedMs: 0,
        sigKickFacing: facing,
        sigStrikeConsumed: [false, false, false],
        sigLastStepIdx: -1,
        rivalryCalloutCooldown: 2.5,
        amberKickElapsedMs: 0,
        amberKickFacing: facing,
        amberKickAnchorX: startX,
        amberStrikeConsumed: [false, false, false],
        amberLastStepIdx: -1,
        amberChainQueued: false,
        amberComboWindowTimer: 0
      };
    }
    getRubyKickStep(elapsedMs) {
      let acc = 0;
      for (let i = 0; i < RUBY_KICK_TIMELINE.length; i++) {
        acc += RUBY_KICK_TIMELINE[i].durationMs;
        if (elapsedMs < acc) {
          return { index: i, step: RUBY_KICK_TIMELINE[i], totalMs: RUBY_KICK_TOTAL_MS };
        }
      }
      const lastIdx = RUBY_KICK_TIMELINE.length - 1;
      return { index: lastIdx, step: RUBY_KICK_TIMELINE[lastIdx], totalMs: RUBY_KICK_TOTAL_MS };
    }
    getAmberCartwheelStep(elapsedMs) {
      let acc = 0;
      for (let i = 0; i < AMBER_CARTWHEEL_TIMELINE.length; i++) {
        acc += AMBER_CARTWHEEL_TIMELINE[i].durationMs;
        if (elapsedMs < acc) {
          return { index: i, step: AMBER_CARTWHEEL_TIMELINE[i], totalMs: AMBER_CARTWHEEL_TOTAL_MS };
        }
      }
      const lastIdx = AMBER_CARTWHEEL_TIMELINE.length - 1;
      return { index: lastIdx, step: AMBER_CARTWHEEL_TIMELINE[lastIdx], totalMs: AMBER_CARTWHEEL_TOTAL_MS };
    }
    getAmberCartwheelScale() {
      return 212 * this.getFighterScale() / AMBER_CARTWHEEL_STAND_H;
    }
    getAmberLogicalPerPxX() {
      return this.getAmberCartwheelScale() * ARENA_W / Math.max(1, this.viewW);
    }
    getAmberLogicalPerPxY() {
      return this.getAmberCartwheelScale() / Math.max(0.01, this.unitScale);
    }
    startAmberCartwheel(f, preserveCombo) {
      f.state = "kick";
      f.activeKickCombo = null;
      f.kickComboStep = 0;
      f.kickStepHasHit = false;
      if (!preserveCombo) {
        f.kickHitsLanded = 0;
        f.kickComboDamage = 0;
      }
      f.amberKickFacing = f.facing;
      f.amberKickAnchorX = f.x;
      f.amberKickElapsedMs = 0;
      f.amberStrikeConsumed = [false, false, false];
      f.amberLastStepIdx = -1;
      f.amberChainQueued = false;
      f.amberComboWindowTimer = 0;
      f.kickStepDuration = AMBER_CARTWHEEL_TOTAL_MS / 1e3;
      f.stateTimer = f.kickStepDuration;
      f.vx = 0;
      f.vy = 0;
      f.y = 0;
      audio.playSfx(this, "kick_whoosh", 0.68, import_phaser9.default.Math.FloatBetween(0.98, 1.06));
    }
    createHud() {
      this.hudTopBg = this.add.rectangle(0, 0, 100, 96, 591377, 0.72).setDepth(40);
      this.p1HpBg = this.add.rectangle(0, 0, 360, 24, 1973038).setStrokeStyle(3.5, 591377).setDepth(42).setOrigin(0, 0.5);
      this.p1HpTrail = this.add.rectangle(0, 0, 356, 20, 16436245).setDepth(43).setOrigin(0, 0.5);
      this.p1HpFill = this.add.rectangle(0, 0, 356, 20, 2278750).setDepth(44).setOrigin(0, 0.5);
      this.p1NameTxt = this.add.text(0, 0, this.p1Def.name, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "21px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 5
      }).setDepth(45).setOrigin(0, 0);
      this.p1RecordTxt = this.add.text(0, 0, `W: ${this.run.wins}   L: ${this.run.losses}`, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "13px",
        color: "#fef3c7",
        stroke: "#090611",
        strokeThickness: 4
      }).setDepth(45).setOrigin(0, 0);
      this.p2HpBg = this.add.rectangle(0, 0, 360, 24, 1973038).setStrokeStyle(3.5, 591377).setDepth(42).setOrigin(1, 0.5);
      this.p2HpTrail = this.add.rectangle(0, 0, 356, 20, 16436245).setDepth(43).setOrigin(1, 0.5);
      this.p2HpFill = this.add.rectangle(0, 0, 356, 20, 15680580).setDepth(44).setOrigin(1, 0.5);
      this.p2NameTxt = this.add.text(0, 0, this.p2Def.name, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "21px",
        color: "#fef3c7",
        stroke: "#090611",
        strokeThickness: 5
      }).setDepth(45).setOrigin(1, 0);
      this.p2StageTxt = this.add.text(
        0,
        0,
        `STAGE ${this.stageDef.id}: ${this.stageDef.name}`,
        {
          fontFamily: "ChakraPetch, sans-serif",
          fontSize: "11.5px",
          color: this.stageDef.paletteHex,
          stroke: "#090611",
          strokeThickness: 4
        }
      ).setDepth(45).setOrigin(1, 0);
      this.skullGlow = this.add.circle(0, 0, 34, 2278750, 0.35).setDepth(41);
      this.skullIcon = this.add.image(0, 0, "hud_skull").setOrigin(0.5).setDepth(45);
      this.skullFxGfx = this.add.graphics().setDepth(46);
      this.skullSpeechGfx = this.add.graphics().setDepth(52);
      this.skullSpeechTxt = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12.5px",
        color: "#0f172a",
        align: "center"
      }).setOrigin(0.5).setDepth(53).setVisible(false);
      this.fightCounterTxt = this.add.text(
        0,
        0,
        `FIGHT ${this.run.fightIndex + 1}/${TOTAL_FIGHTS} \u2022 BO${this.bestOf}`,
        {
          fontFamily: "ChakraPetch, sans-serif",
          fontSize: "11.5px",
          color: "#fde047",
          stroke: "#090611",
          strokeThickness: 4
        }
      ).setOrigin(0.5).setDepth(45);
      this.ivoryCaptionBg = this.add.rectangle(0, 0, 260, 36, 591377, 0.92).setStrokeStyle(3, 8246268, 1).setDepth(56).setVisible(false);
      this.ivoryCaptionTxt = this.add.text(0, 0, "Chute girat\xF3rio!", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "24px",
        color: "#e0f2fe",
        stroke: "#090611",
        strokeThickness: 6
      }).setOrigin(0.5).setDepth(57).setVisible(false);
      for (let i = 0; i < this.roundsToWin; i++) {
        this.p1Pips.push(this.add.circle(0, 0, 6, 1976635).setStrokeStyle(2.5, 591377).setDepth(45));
        this.p2Pips.push(this.add.circle(0, 0, 6, 1976635).setStrokeStyle(2.5, 591377).setDepth(45));
      }
      this.bannerTxt = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "60px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 10
      }).setOrigin(0.5).setDepth(55).setAlpha(0);
      this.whisperTxt = this.add.text(0, 0, this.stageDef.phantomWhisper, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "11.5px",
        color: "#fef3c7",
        stroke: "#090611",
        strokeThickness: 4,
        align: "center"
      }).setOrigin(0.5).setDepth(45);
      this.controlsFooterBg = this.add.rectangle(0, 0, 100, 24, 591377, 0.86).setDepth(40);
      this.gingaMarker = this.add.rectangle(0, 0, 54, 2, 16764499).setDepth(41);
      const footerCopy = "STICK   GINGA     UP   JUMP     DOWN   NEGATIVA     A   POWER     B / X / Y / RB   COMBOS     LB   ESQUIVA     DOWN + LB   ROL\xCA     LT   FEINT     START   PAUSE";
      this.controlsFooterTxt = this.add.text(0, 0, footerCopy, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "10px",
        color: "#fef3c7"
      }).setOrigin(0.5).setDepth(45);
    }
    createPauseOverlay() {
      const dim = this.add.rectangle(0, 0, 6e3, 4e3, 328458, 0.74);
      const boxShadow = this.add.rectangle(6, 6, 410, 272, 591377, 0.95);
      const box = this.add.rectangle(0, 0, 410, 272, 16708551, 0.98).setStrokeStyle(4, 591377);
      this.pauseTitleTxt = this.add.text(0, -93, "PAUSED!", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "44px",
        color: "#090611"
      }).setOrigin(0.5);
      this.pauseResumeTxt = this.add.text(0, -35, "> RESUME FIGHT", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "17px",
        color: "#15803d"
      }).setOrigin(0.5);
      this.pauseFighterTxt = this.add.text(0, 6, "CHANGE FIGHTER", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "17px",
        color: "#475569"
      }).setOrigin(0.5);
      this.pauseMenuTxt = this.add.text(0, 50, "  RETURN TO CASTLE MENU", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "15px",
        color: "#475569"
      }).setOrigin(0.5);
      this.pauseHintTxt = this.add.text(0, 101, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "14px",
        color: "#5b453e"
      }).setOrigin(0.5);
      this.pauseOverlay = this.add.container(0, 0, [
        dim,
        boxShadow,
        box,
        this.pauseTitleTxt,
        this.pauseResumeTxt,
        this.pauseFighterTxt,
        this.pauseMenuTxt,
        this.pauseHintTxt
      ]).setDepth(80).setVisible(false);
    }
    layout(w, h) {
      this.viewW = w;
      this.viewH = h;
      const compact = h < 500 || w < 860;
      this.unitScale = Math.min(w / 1280, h / 720);
      const hideFooter = false;
      const footerH = hideFooter ? 0 : 22;
      const minBottomClearance = footerH + Math.max(24, Math.round(h * 0.045));
      this.floorScreenY = Math.min(h * (compact ? 0.9 : 0.91), h - minBottomClearance);
      const floorDeckTopY = Math.round(this.floorScreenY - Math.max(h * 0.125, 66 * this.unitScale));
      const floorDeckH = Math.max(40, h - floorDeckTopY);
      const wallSeamFrac = this.stageDef.wallSeamFrac ?? 0.78;
      const floorBandFrac = Math.max(0.08, 1 - wallSeamFrac);
      const minScaleForTop = floorDeckTopY / (wallSeamFrac * 1024);
      const bgScale = Math.max(w * 1.06 / 2048, h / 1024, minScaleForTop);
      const drawnBgH = 1024 * bgScale;
      const desiredBottomY = floorDeckTopY + floorBandFrac * drawnBgH;
      const bgBottomY = Math.min(desiredBottomY, drawnBgH);
      const seamScreenY = bgBottomY - floorBandFrac * drawnBgH;
      this.bgImg.setPosition(w / 2, bgBottomY).setScale(bgScale);
      const isHardwoodStage = this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID;
      if (this.floorDeckTile) {
        this.floorDeckTile.setVisible(!isHardwoodStage);
        if (!isHardwoodStage) {
          const tileScaleY = floorDeckH / 512;
          const tileScaleX = Math.max(0.55, tileScaleY * 1.15);
          this.floorDeckTile.setPosition(w / 2, floorDeckTopY).setSize(w + 160, floorDeckH + 8).setTileScale(tileScaleX, tileScaleY);
          const stageFloorTint = this.stageDef.id === HOLLY_STAGE_ID ? 9684477 : this.stageDef.id === ANKHARA_STAGE_ID ? 6220500 : 10265519;
          this.floorDeckTile.setTint(stageFloorTint);
        }
      }
      if (this.floorDeckTrimGfx) {
        this.floorDeckTrimGfx.clear();
        if (!isHardwoodStage) {
          this.floorDeckTrimGfx.fillStyle(this.stageDef.accentColor, 0.08);
          this.floorDeckTrimGfx.fillRect(0, floorDeckTopY, w, floorDeckH);
          const shadowSteps = 5;
          const shadowDepth = Math.max(18, Math.round(floorDeckH * 0.24));
          for (let i = 0; i < shadowSteps; i++) {
            const frac = 1 - i / shadowSteps;
            const bandY = floorDeckTopY + i / shadowSteps * shadowDepth;
            const bandH = shadowDepth / shadowSteps + 1;
            this.floorDeckTrimGfx.fillStyle(328458, 0.44 * frac);
            this.floorDeckTrimGfx.fillRect(0, bandY, w, bandH);
          }
          const curbH = Math.max(4, Math.round(5 * this.unitScale));
          this.floorDeckTrimGfx.fillStyle(591377, 0.92);
          this.floorDeckTrimGfx.fillRect(0, floorDeckTopY - curbH, w, curbH + 1);
          this.floorDeckTrimGfx.fillStyle(this.stageDef.accentColor, 0.42);
          this.floorDeckTrimGfx.fillRect(0, floorDeckTopY, w, Math.max(2, Math.round(2 * this.unitScale)));
          this.floorDeckTrimGfx.fillStyle(328458, 0.28);
          this.floorDeckTrimGfx.fillRect(0, h - footerH - Math.round(14 * this.unitScale), w, Math.round(16 * this.unitScale));
        }
      }
      if (this.floorEtchImg) {
        this.floorEtchBaseX = w * 0.5;
        const floorWalkBandH = Math.max(32, h - footerH - floorDeckTopY);
        const etchCenterY = floorDeckTopY + floorWalkBandH * 0.58;
        const targetW = Math.min(w * 0.64, 620 * this.unitScale);
        const targetH = Math.min(floorWalkBandH * 0.58, targetW * (108 / 880));
        this.floorEtchImg.setPosition(this.floorEtchBaseX, etchCenterY).setDisplaySize(targetW, targetH);
      }
      this.atmosphere?.layout(w, h, this.floorScreenY, this.unitScale, seamScreenY, bgBottomY, bgScale);
      const hudH = compact ? 84 : 108;
      this.hudTopBg.setPosition(w / 2, hudH / 2).setSize(w, hudH);
      const leftPad = 20;
      const rightPad = 20;
      const centerGap = compact ? 112 : 148;
      const barW = Math.max(120, Math.min(410, (w - leftPad - rightPad - centerGap) / 2));
      const barH = compact ? 16 : 22;
      const barY = compact ? 18 : 24;
      this.p1HpBg.setPosition(leftPad, barY).setSize(barW, barH);
      this.p1HpTrail.setPosition(leftPad + 2, barY).setSize(barW - 4, barH - 4);
      this.p1HpFill.setPosition(leftPad + 2, barY).setSize(barW - 4, barH - 4);
      this.p1NameTxt.setPosition(leftPad, barY + barH / 2 + 3).setFontSize(compact ? 19 : 28).setStroke("#090611", compact ? 5 : 6);
      this.p1RecordTxt.setPosition(leftPad, barY + barH / 2 + (compact ? 25 : 35)).setFontSize(compact ? 10 : 12.5);
      const p2Right = w - rightPad;
      this.p2HpBg.setPosition(p2Right, barY).setSize(barW, barH);
      this.p2HpTrail.setPosition(p2Right - 2, barY).setSize(barW - 4, barH - 4);
      this.p2HpFill.setPosition(p2Right - 2, barY).setSize(barW - 4, barH - 4);
      this.p2NameTxt.setPosition(p2Right, barY + barH / 2 + 3).setFontSize(compact ? 19 : 28).setStroke("#090611", compact ? 5 : 6);
      this.p2StageTxt.setPosition(p2Right, barY + barH / 2 + (compact ? 25 : 35)).setFontSize(compact ? 9.5 : 11.5);
      const skullY = compact ? 28 : 36;
      const skullScale = compact ? 0.19 : 0.25;
      this.skullBaseScale = skullScale;
      this.skullIcon.setPosition(w / 2, skullY).setScale(skullScale);
      this.skullGlow.setPosition(w / 2, skullY).setRadius(compact ? 22 : 30);
      this.fightCounterTxt.setPosition(w / 2, skullY + (compact ? 28 : 38)).setFontSize(compact ? 9 : 11);
      this.skullSpeechTxt.setPosition(w / 2, hudH + (compact ? 16 : 22)).setFontSize(compact ? 9.5 : 12.5).setWordWrapWidth(Math.min(w - 40, 560));
      const longSeries = this.roundsToWin > 8;
      const insideBar = longSeries && (w < 840 || compact);
      const pipR = insideBar ? Math.min(3, barW / 45) : longSeries ? compact ? 3.25 : 4 : compact ? 4.5 : 5.5;
      const pipY = barY + barH / 2 + (compact ? 12 : 14);
      const spacing = pipR * 2.8;
      for (let i = 0; i < this.p1Pips.length; i++) {
        const x = insideBar ? leftPad + barW - (i + 0.5) * barW / this.roundsToWin : w / 2 - (compact ? 42 : 58) - i % 8 * spacing;
        const y = insideBar ? barY : pipY + Math.floor(i / 8) * spacing;
        const border = longSeries ? 1.5 : 2.5;
        this.p1Pips[i].setPosition(x, y).setRadius(pipR).setStrokeStyle(border, 591377);
        this.p2Pips[i].setPosition(w - x, y).setRadius(pipR).setStrokeStyle(border, 591377);
      }
      const bannerY = compact ? Math.max(h * 0.28, hudH + 36) : h * 0.215;
      this.bannerTxt.setPosition(w / 2, bannerY).setFontSize(compact ? 26 : 44);
      this.whisperTxt.setPosition(w / 2, hudH + (compact ? 12 : 16)).setFontSize(compact ? 9 : 11).setWordWrapWidth(w - 40);
      const fH = 22;
      this.gingaMarker.setVisible(!hideFooter).setPosition(w / 2, h - fH);
      this.controlsFooterBg.setVisible(!hideFooter).setPosition(w / 2, h - fH / 2).setSize(w, fH);
      this.controlsFooterTxt.setVisible(!hideFooter).setPosition(w / 2, h - fH / 2).setFontSize(compact ? 9 : 11);
      this.controlsFooterTxt.setScale(Math.min(1, (w - 16) / this.controlsFooterTxt.width));
      this.pauseOverlay.setPosition(w / 2, h / 2).setScale(Math.min(1, w / 440, h / 300));
      if (this.ivoryCaptionBg && this.ivoryCaptionTxt) {
        const capY = hudH + (compact ? 46 : 58);
        this.ivoryCaptionTxt.setFontSize(compact ? 18 : 24).setPosition(w / 2, capY);
        this.ivoryCaptionBg.setPosition(w / 2, capY).setSize(this.ivoryCaptionTxt.width + 28, compact ? 28 : 36);
      }
      this.refreshHudBars();
    }
    // A spoken line uses the stage-caption slot until its actual sound ends.
    // Chat bubbles cannot erase it and hit stop cannot desynchronise it.
    stopDialogue() {
      const clip = this.dialogueClip;
      if (!clip) return;
      this.dialogueClip = void 0;
      this.dialogueSpeaker = void 0;
      clip.destroy();
      if (this.whisperTxt?.scene) this.whisperTxt.setText(this.stageDef.phantomWhisper);
    }
    updateDialogue() {
      if (!this.dialogueQueue.length || this.dialogueClip || this.roundPhase !== "fighting" || this.skullTalkTimer > 0 || audio.muted || audio.isAnyVoicePlaying()) return;
      const speaker = this.dialogueQueue.shift();
      const key = "fighter_voice_" + speaker.id;
      const line = manifest_default[speaker.id];
      if (!line || !this.cache.audio.exists(key)) return;
      try {
        const clip = this.sound.add(key, { volume: 0.91 });
        this.dialogueClip = clip;
        this.dialogueSpeaker = speaker.id;
        const finish = () => {
          if (this.dialogueClip === clip) this.stopDialogue();
        };
        clip.once("complete", finish);
        clip.once("stop", finish);
        if (!clip.play()) {
          this.stopDialogue();
          return;
        }
        this.whisperTxt.setText(speaker.name + "   \u2022   " + line.text);
      } catch {
        this.stopDialogue();
      }
    }
    triggerIvoryChuteVoiceAndCaption() {
      if (!audio.muted) {
        audio.playSfx(this, "ivory_snow_wind", 0.42, 1.08);
        if (!this.dialogueClip && !audio.isAnyVoicePlaying() && this.cache.audio.exists("ivory_chute_giratorio")) {
          const isWebAudio = "context" in this.sound;
          audio.playVoiceSfx(this, "ivory_chute_giratorio", isWebAudio ? 1.18 : 1, 1.02);
        } else if (!this.dialogueClip && !audio.isAnyVoicePlaying() && typeof window !== "undefined" && "speechSynthesis" in window) {
          try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance("Chute girat\xF3rio!");
            u.lang = "pt-BR";
            u.rate = 1.12;
            u.pitch = 1.15;
            window.speechSynthesis.speak(u);
          } catch {
          }
        }
      }
      this.ivoryCaptionTimer = 1.35;
      if (this.ivoryCaptionBg && this.ivoryCaptionTxt) {
        this.ivoryCaptionBg.setVisible(true).setAlpha(0.9);
        this.ivoryCaptionTxt.setVisible(true).setAlpha(1);
      }
    }
    toScreenX(logicalX) {
      return logicalX / ARENA_W * this.viewW;
    }
    toScreenY(logicalY) {
      return this.floorScreenY + logicalY * this.unitScale;
    }
    showBanner(text, colorHex = "#ffffff", durationSec = 1.2) {
      this.bannerTxt.setText(text).setColor(colorHex).setAlpha(1).setScale(1.08);
      this.tweens.killTweensOf(this.bannerTxt);
      this.tweens.add({
        targets: this.bannerTxt,
        scale: 1,
        duration: 180,
        ease: "Back.Out"
      });
      this.tweens.add({
        targets: this.bannerTxt,
        alpha: 0,
        delay: Math.max(250, durationSec * 1e3 - 300),
        duration: 300
      });
    }
    spawnPopup(logicalX, logicalY, text, colorHex, fontScale = 1) {
      const txt = this.add.text(this.toScreenX(logicalX), this.toScreenY(logicalY), text, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: `${Math.max(18, Math.round(26 * fontScale * this.unitScale))}px`,
        color: colorHex,
        stroke: "#090611",
        strokeThickness: 6
      }).setOrigin(0.5).setDepth(50);
      const margin = txt.width * 0.5 + 14;
      if (this.viewW > margin * 2) {
        txt.x = import_phaser9.default.Math.Clamp(txt.x, margin, this.viewW - margin);
      }
      this.popups.push({ txt, vy: -75, life: 0.68 });
    }
    refreshHudBars() {
      const p1MaxW = Math.max(10, this.p1HpBg.width - 4);
      const p2MaxW = Math.max(10, this.p2HpBg.width - 4);
      this.p1HpFill.width = p1MaxW * (import_phaser9.default.Math.Clamp(this.p1.hp, 0, 100) / 100);
      this.p1HpTrail.width = p1MaxW * (import_phaser9.default.Math.Clamp(this.p1.displayHp, 0, 100) / 100);
      this.p2HpFill.width = p2MaxW * (import_phaser9.default.Math.Clamp(this.p2.hp, 0, 100) / 100);
      this.p2HpTrail.width = p2MaxW * (import_phaser9.default.Math.Clamp(this.p2.displayHp, 0, 100) / 100);
      this.p1RecordTxt.setText(`W: ${this.run.wins}   L: ${this.run.losses}`);
      for (let i = 0; i < this.p1Pips.length; i++) {
        this.p1Pips[i].setFillStyle(i < this.p1RoundsWon ? 2278750 : 1976635);
        this.p2Pips[i].setFillStyle(i < this.p2RoundsWon ? 15680580 : 1976635);
      }
    }
    togglePause(force) {
      this.paused = force !== void 0 ? force : !this.paused;
      if (this.paused && this.dialogueClip?.isPlaying) this.dialogueClip.pause();
      if (!this.paused && this.dialogueClip?.isPaused) this.dialogueClip.resume();
      audio.pauseVoices(this.paused);
      this.pauseSelection = 0;
      this.switchChoice = null;
      this.switchFailed = false;
      this.pauseOverlay.setVisible(this.paused);
      this.refreshPauseSelection();
    }
    refreshPauseSelection() {
      const choice = this.switchChoice;
      this.pauseTitleTxt.setText(choice ? "CHANGE FIGHTER" : "PAUSED!");
      this.pauseResumeTxt.setText(choice ? choice.title : this.pauseSelection === 0 ? "> RESUME FIGHT" : "  RESUME FIGHT").setColor(this.pauseSelection === 0 ? "#15803d" : "#475569");
      this.pauseFighterTxt.setFontSize(choice ? 25 : 17).setText(choice ? "<   " + choice.name + "   >" : this.pauseSelection === 1 ? "> CHANGE FIGHTER" : "  CHANGE FIGHTER").setColor(this.pauseSelection === 1 ? "#6b21a8" : "#475569");
      this.pauseMenuTxt.setText(choice ? choice.kickName : this.pauseSelection === 2 ? "> RETURN TO CASTLE MENU" : "  RETURN TO CASTLE MENU").setColor(this.pauseSelection === 2 ? "#dc2626" : "#475569");
      this.pauseHintTxt.setText(
        this.switchLoading ? "LOADING FIGHTER\u2026" : this.switchFailed ? "COULD NOT LOAD    A  RETRY    B  CANCEL" : choice ? "LEFT / RIGHT  CHOOSE     A  SELECT     B  CANCEL" : "UP / DOWN  MOVE     A  SELECT     B  RESUME"
      );
    }
    browseFighters(step) {
      const choices = FIGHTERS.filter(({ id }) => id !== this.p2Def.id);
      const current = choices.indexOf(this.switchChoice ?? this.p1Def);
      this.switchChoice = choices[(current + step + choices.length) % choices.length];
      this.switchFailed = false;
      this.refreshPauseSelection();
    }
    changeFighter(choice) {
      if (choice.id === this.p1Def.id) {
        this.togglePause(true);
        return;
      }
      if (this.queueFighterTextures([choice]) === 0) {
        this.installFighter(choice);
        return;
      }
      this.switchLoading = true;
      this.switchFailed = false;
      this.refreshPauseSelection();
      this.load.once("complete", (_loader, _loaded, failed) => {
        this.switchLoading = false;
        if (this.switchChoice !== choice || failed) {
          this.switchFailed = !!this.switchChoice && failed > 0;
          this.cleanupUnusedFightTextures();
          this.refreshPauseSelection();
          return;
        }
        this.installFighter(choice);
      });
      this.load.start();
    }
    installFighter(choice) {
      const old = this.p1;
      const next = this.createFighter(true, choice, old.x, old.facing);
      if (this.dialogueEnabled) {
        if (this.dialogueSpeaker === old.def.id) this.stopDialogue();
        this.dialogueQueue = [choice, ...this.dialogueQueue.filter((f) => f.id === this.p2Def.id)];
      }
      next.y = old.y;
      next.vy = old.vy;
      next.vx = old.vx;
      next.hp = old.hp;
      next.displayHp = old.displayHp;
      next.kickCooldown = old.kickCooldown;
      next.evadeCooldown = old.evadeCooldown;
      next.flashTimer = old.flashTimer;
      next.state = old.state === "kick" ? old.y < 0 ? "jump" : "idle" : old.state;
      next.stateTimer = old.state === "kick" ? 0 : old.stateTimer;
      next.knockdownTime = old.knockdownTime;
      next.evadeDir = old.evadeDir;
      next.role = old.role;
      next.feintTimer = old.feintTimer;
      next.feintCooldown = old.feintCooldown;
      next.counterWindow = old.counterWindow;
      next.weightShift = old.weightShift;
      next.hollyHitDuration = old.hollyHitDuration;
      next.rivalryCalloutCooldown = old.rivalryCalloutCooldown;
      for (const object of [
        old.sprite,
        old.hollyBreathSprite,
        old.hollySnowSprite,
        old.shadow,
        old.styleBadge,
        old.commentGfx,
        old.commentTxt
      ]) object?.destroy();
      this.p1 = next;
      this.p1Def = choice;
      this.run.playerFighterId = choice.id;
      this.run.finalChallengerId = isAnkhara(choice.id) ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
      this.p1NameTxt.setText(choice.name);
      this.cleanupUnusedFightTextures();
      this.refreshHudBars();
      this.syncFighterSprites();
      this.syncWindowState();
      this.togglePause(true);
    }
    triggerSkullAnnouncement(text, minDurationSec, voiceKey) {
      let voiceDur = 0;
      if (voiceKey) {
        voiceDur = audio.playSkullVoice(this, voiceKey, text, 0.94, 1.06);
      }
      this.skullTalkTimer = Math.max(minDurationSec, voiceDur > 0 ? voiceDur + 0.25 : minDurationSec);
      this.skullSpeechTxt.setText(text).setVisible(true);
      this.whisperTxt.setVisible(false);
      this.updateSkullAnnouncer(this.time.now, 0);
      return this.skullTalkTimer;
    }
    updateSkullAnnouncer(time, dt) {
      const voiceActive = audio.isSkullSpeaking();
      const mouthOpen = audio.getSkullMouthOpenness(dt);
      const talking = this.skullTalkTimer > 0 || voiceActive;
      if (this.skullTalkTimer > 0) {
        this.skullTalkTimer = Math.max(0, this.skullTalkTimer - dt);
      }
      const eyePulse = 0.5 + 0.5 * Math.sin(time * (talking ? 0.014 : 7e-3));
      this.skullGlow.setAlpha((talking ? 0.36 : 0.26) + eyePulse * 0.22 + mouthOpen * 0.32);
      const sx = this.skullIcon.x;
      const sy = this.skullIcon.y;
      const dispW = this.skullIcon.width * this.skullBaseScale;
      const dispH = this.skullIcon.height * this.skullBaseScale;
      if (mouthOpen > 0.04) {
        const headTilt = Math.sin(time * 0.018) * (1.2 + mouthOpen * 4.5);
        this.skullIcon.setScale(this.skullBaseScale * (1 + mouthOpen * 0.045), this.skullBaseScale * (1 + mouthOpen * 0.13)).setAngle(headTilt);
      } else {
        this.skullIcon.setScale(this.skullBaseScale).setAngle(0);
      }
      this.skullFxGfx.clear();
      const eyeOffX = dispW * 0.148;
      const eyeOffY = -dispH * 0.015;
      const eyeRad = Math.max(3.2, dispW * (0.068 + eyePulse * 0.026 + mouthOpen * 0.03));
      for (const dir of [-1, 1]) {
        const ex = sx + dir * eyeOffX;
        const ey = sy + eyeOffY;
        this.skullFxGfx.fillStyle(2278750, 0.38 + eyePulse * 0.35 + mouthOpen * 0.2);
        this.skullFxGfx.fillCircle(ex, ey, eyeRad * 1.85);
        this.skullFxGfx.fillStyle(4906624, 0.72 + eyePulse * 0.28);
        this.skullFxGfx.fillCircle(ex, ey, eyeRad);
        this.skullFxGfx.fillStyle(15531509, 0.7 + eyePulse * 0.3);
        this.skullFxGfx.fillCircle(ex, ey, eyeRad * 0.42);
      }
      if (mouthOpen > 0.07) {
        const jawTopY = sy + dispH * 0.24;
        const jawW = dispW * (0.31 + mouthOpen * 0.07);
        const jawH = dispH * (0.035 + mouthOpen * 0.185);
        this.skullFxGfx.fillStyle(328458, 0.96);
        this.skullFxGfx.fillRoundedRect(sx - jawW * 0.5, jawTopY, jawW, jawH, 3);
        this.skullFxGfx.fillStyle(3462041, 0.45 * mouthOpen);
        this.skullFxGfx.fillEllipse(sx, jawTopY + jawH * 0.52, jawW * 0.68, jawH * 0.58);
        const chinY = jawTopY + jawH;
        this.skullFxGfx.fillStyle(14870768, 0.95);
        this.skullFxGfx.lineStyle(1.5, 591377, 1);
        this.skullFxGfx.fillRoundedRect(sx - jawW * 0.44, chinY - 1.5, jawW * 0.88, Math.max(3, dispH * 0.075), 2);
        this.skullFxGfx.strokeRoundedRect(sx - jawW * 0.44, chinY - 1.5, jawW * 0.88, Math.max(3, dispH * 0.075), 2);
      }
      this.skullSpeechGfx.clear();
      if (this.skullTalkTimer > 0) {
        const fade = import_phaser9.default.Math.Clamp(this.skullTalkTimer / 0.35, 0, 1);
        this.skullSpeechTxt.setVisible(true).setAlpha(fade);
        const padX = 16;
        const padY = 6;
        const bw = this.skullSpeechTxt.width + padX * 2;
        const bh = this.skullSpeechTxt.height + padY * 2;
        const cx = this.skullSpeechTxt.x;
        const cy = this.skullSpeechTxt.y;
        this.skullSpeechGfx.fillStyle(591377, 0.88 * fade);
        this.skullSpeechGfx.fillRoundedRect(cx - bw / 2 + 3, cy - bh / 2 + 3, bw, bh, 10);
        this.skullSpeechGfx.fillStyle(16708551, 0.98 * fade);
        this.skullSpeechGfx.lineStyle(3, 591377, fade);
        this.skullSpeechGfx.fillRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 10);
        this.skullSpeechGfx.strokeRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 10);
        this.skullSpeechGfx.fillTriangle(
          cx - 7,
          cy - bh / 2 + 2,
          cx + 7,
          cy - bh / 2 + 2,
          cx,
          cy - bh / 2 - 9
        );
        this.skullSpeechGfx.lineBetween(cx - 7, cy - bh / 2, cx, cy - bh / 2 - 9);
        this.skullSpeechGfx.lineBetween(cx + 7, cy - bh / 2, cx, cy - bh / 2 - 9);
      } else {
        this.skullSpeechTxt.setVisible(false);
        this.whisperTxt.setVisible(true);
      }
    }
    update(time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      const inp = inputManager.poll();
      if (!inp.gamepadConnected) {
        if (!this.paused) {
          this.pauseSelection = 0;
          this.togglePause(true);
        }
        inputManager.resetEdges();
        return;
      }
      if (!this.paused) this.updateSkullAnnouncer(time, dt);
      if (this.switchLoading || this.switchChoice) {
        if (inp.backJustPressed || inp.pauseJustPressed) {
          this.switchChoice = null;
          this.switchFailed = false;
          this.refreshPauseSelection();
        } else if (!this.switchLoading && this.switchChoice) {
          if (inp.leftJustPressed || inp.rightJustPressed) {
            audio.playSfx(this, "menu_move", 0.5);
            this.browseFighters(inp.leftJustPressed ? -1 : 1);
          } else if (inp.confirmJustPressed) {
            this.changeFighter(this.switchChoice);
          }
        }
        return;
      }
      if (inp.pauseJustPressed && (this.paused || this.roundPhase === "fighting")) {
        audio.playSfx(this, "menu_move", 0.5);
        this.togglePause();
        return;
      }
      if (this.paused) {
        if (inp.upJustPressed || inp.downJustPressed) {
          this.pauseSelection = (this.pauseSelection + (inp.downJustPressed ? 1 : 2)) % 3;
          if (this.roundPhase !== "fighting" && this.pauseSelection === 1) {
            this.pauseSelection = inp.downJustPressed ? 2 : 0;
          }
          audio.playSfx(this, "menu_move", 0.5);
          this.refreshPauseSelection();
        } else if (this.pauseSelection === 1 && (inp.leftJustPressed || inp.rightJustPressed)) {
          this.browseFighters(inp.leftJustPressed ? -1 : 1);
        } else if (inp.confirmJustPressed) {
          if (this.pauseSelection === 0) {
            this.togglePause(false);
          } else if (this.pauseSelection === 1) {
            this.browseFighters(0);
          } else {
            this.scene.start("MenuScene");
          }
        } else if (inp.backJustPressed) {
          this.togglePause(false);
        }
        return;
      }
      this.updateDialogue();
      this.stepSimulation(dt, inp);
    }
    stepSimulation(dt, inp = inputManager.poll()) {
      this.atmosphere?.update(dt);
      if (this.hitStopTimer > 0) {
        this.hitStopTimer -= dt;
        return;
      }
      this.p1.displayHp = import_phaser9.default.Math.Linear(this.p1.displayHp, this.p1.hp, Math.min(1, dt * 8));
      this.p2.displayHp = import_phaser9.default.Math.Linear(this.p2.displayHp, this.p2.hp, Math.min(1, dt * 8));
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const p = this.popups[i];
        p.life -= dt;
        p.txt.y += p.vy * dt;
        p.txt.setAlpha(import_phaser9.default.Math.Clamp(p.life / 0.35, 0, 1));
        if (p.life <= 0) {
          p.txt.destroy();
          this.popups.splice(i, 1);
        }
      }
      if (this.ivoryCaptionTimer > 0) {
        this.ivoryCaptionTimer = Math.max(0, this.ivoryCaptionTimer - dt);
        const a = import_phaser9.default.Math.Clamp(this.ivoryCaptionTimer / 0.3, 0, 1);
        this.ivoryCaptionBg?.setVisible(this.ivoryCaptionTimer > 0).setAlpha(0.88 * a);
        this.ivoryCaptionTxt?.setVisible(this.ivoryCaptionTimer > 0).setAlpha(a);
      }
      if (this.roundPhase === "round_end") {
        this.roundEndTimer = Math.max(0, this.roundEndTimer - dt);
        for (const f of [this.p1, this.p2]) {
          if (f.state === "walk_fwd" || f.state === "walk_back" || f.state === "crouch" || f.state === "evade") {
            f.state = "idle";
            f.vx = 0;
          } else if (f.state === "idle" && f.y >= 0) {
            f.vx = 0;
          }
        }
        const prevDx2 = this.p2.x - this.p1.x;
        const wasVertOverlap2 = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
        const p1PrevX2 = this.p1.x;
        const p2PrevX2 = this.p2.x;
        this.updateFighterPhysics(this.p1, dt);
        this.updateFighterPhysics(this.p2, dt);
        this.resolveFighterPushbox(prevDx2, wasVertOverlap2);
        this.p1.actualVx = dt > 0 ? (this.p1.x - p1PrevX2) / dt : 0;
        this.p2.actualVx = dt > 0 ? (this.p2.x - p2PrevX2) / dt : 0;
        this.updateWalkCadence(this.p1, dt);
        this.updateWalkCadence(this.p2, dt);
        this.syncFighterSprites();
        this.updateAndDrawIceAndShockEffects(dt);
        this.refreshHudBars();
        this.syncWindowState();
        if (this.pendingWinVoice) {
          const prevSpeaking = audio.isAnyVoicePlaying();
          if (prevSpeaking && this.voiceWaitElapsed < 3.5) {
            this.voiceWaitElapsed += dt;
            return;
          }
          const pending = this.pendingWinVoice;
          this.pendingWinVoice = null;
          this.voiceWaitElapsed = 0;
          const talkDur = this.triggerSkullAnnouncement(pending.line, pending.minWait, pending.voiceKey);
          this.roundEndTimer = Math.max(pending.minWait, talkDur);
          return;
        }
        if (this.roundEndTimer <= 0) {
          const voiceStillPlaying = audio.isAnyVoicePlaying();
          if (voiceStillPlaying && this.voiceWaitElapsed < 5.5) {
            this.voiceWaitElapsed += dt;
            return;
          }
          this.advanceAfterRound();
        }
        return;
      }
      if (this.openingTime > 0) {
        const ready = inp.left || inp.right || inp.down || inp.jumpJustPressed || inp.kickJustPressed || inp.comboJustPressed >= 0 || inp.evadeJustPressed || inp.feintJustPressed;
        this.openingTime = ready ? 0 : Math.max(0, this.openingTime - dt);
        if (this.openingTime > 0) {
          this.syncFighterSprites();
          this.refreshHudBars();
          return;
        }
      }
      this.gingaClock += dt;
      this.gingaMarker.setX(this.viewW * 0.5 + Math.sin(this.gingaClock * Math.PI / 0.78) * 94).setAlpha(0.68 - 0.32 * this.gingaBeat);
      if (this.p1.state !== "kick" && this.p1.state !== "evade" && this.p1.state !== "knockdown") {
        this.p1.facing = this.p2.x >= this.p1.x ? 1 : -1;
      }
      if (this.p2.state !== "kick" && this.p2.state !== "evade" && this.p2.state !== "knockdown") {
        this.p2.facing = this.p1.x >= this.p2.x ? 1 : -1;
      }
      this.applyFighterControls(
        this.p1,
        {
          left: inp.left,
          right: inp.right,
          down: inp.down,
          jumpJustPressed: inp.jumpJustPressed,
          kickHeld: inp.kick,
          kickJustPressed: inp.kickJustPressed,
          comboJustPressed: inp.comboJustPressed,
          evadeJustPressed: inp.evadeJustPressed,
          feintJustPressed: inp.feintJustPressed
        },
        dt
      );
      const aiCmd = this.computeAiCommand(dt);
      this.applyFighterControls(this.p2, aiCmd, dt);
      const prevDx = this.p2.x - this.p1.x;
      const wasVertOverlap = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
      const p1PrevX = this.p1.x;
      const p2PrevX = this.p2.x;
      this.updateFighterPhysics(this.p1, dt);
      this.updateFighterPhysics(this.p2, dt);
      this.resolveFighterPushbox(prevDx, wasVertOverlap);
      this.p1.actualVx = dt > 0 ? (this.p1.x - p1PrevX) / dt : 0;
      this.p2.actualVx = dt > 0 ? (this.p2.x - p2PrevX) / dt : 0;
      this.updateWalkCadence(this.p1, dt);
      this.updateWalkCadence(this.p2, dt);
      this.checkKickHit(this.p1, this.p2);
      this.checkKickHit(this.p2, this.p1);
      this.resolveFighterPushbox(this.p2.x - this.p1.x, Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP);
      this.updateElectricalHazard(dt);
      const midX = (this.p1.x + this.p2.x) * 0.5;
      const corridorScroll = (midX - ARENA_W * 0.5) * 0.16;
      this.atmosphere?.setScroll(corridorScroll);
      if (this.bgImg) {
        this.bgImg.x = this.viewW * 0.5 - corridorScroll * 0.42;
      }
      if (this.floorDeckTile) {
        this.floorDeckTile.tilePositionX = corridorScroll * 0.95;
      }
      if (this.floorEtchImg) {
        const etchScrollFactor = this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID ? 0.42 : 0.95;
        this.floorEtchImg.x = this.floorEtchBaseX - corridorScroll * etchScrollFactor;
      }
      this.syncFighterSprites();
      this.updateAndDrawIceAndShockEffects(dt);
      this.drawStageHazard();
      this.refreshHudBars();
      this.syncWindowState();
    }
    getFighterPushHalfWidth(f) {
      const bodyHalfPx = isAnkhara(f.def.id) ? 66 : isWinterTwin(f.def.id) ? 64 : 62;
      const visualHalfLogical = bodyHalfPx * this.getFighterScale() * (ARENA_W / Math.max(1, this.viewW));
      const baseHalf = import_phaser9.default.Math.Clamp(visualHalfLogical, 94, 108);
      return f.state === "knockdown" ? baseHalf + 36 : baseHalf;
    }
    resolveFighterPushbox(prevDx, wasVertOverlap) {
      const minSep = this.getFighterPushHalfWidth(this.p1) + this.getFighterPushHalfWidth(this.p2);
      const nowVertOverlap = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
      if (!nowVertOverlap) return;
      const p1MinX = this.p1.state === "knockdown" ? ARENA_LEFT + 40 : ARENA_LEFT;
      const p1MaxX = this.p1.state === "knockdown" ? ARENA_RIGHT - 40 : ARENA_RIGHT;
      const p2MinX = this.p2.state === "knockdown" ? ARENA_LEFT + 40 : ARENA_LEFT;
      const p2MaxX = this.p2.state === "knockdown" ? ARENA_RIGHT - 40 : ARENA_RIGHT;
      const p1DrivingSpin = (isWinterTwin(this.p1.def.id) || isAnkhara(this.p1.def.id) || isAmber(this.p1.def.id)) && this.p1.state === "kick";
      const p2DrivingSpin = (isWinterTwin(this.p2.def.id) || isAnkhara(this.p2.def.id) || isAmber(this.p2.def.id)) && this.p2.state === "kick";
      if (p1DrivingSpin !== p2DrivingSpin) {
        const spinner = p1DrivingSpin ? this.p1 : this.p2;
        const other = p1DrivingSpin ? this.p2 : this.p1;
        const spinnerMinX = p1DrivingSpin ? p1MinX : p2MinX;
        const spinnerMaxX = p1DrivingSpin ? p1MaxX : p2MaxX;
        const otherMinX = p1DrivingSpin ? p2MinX : p1MinX;
        const otherMaxX = p1DrivingSpin ? p2MaxX : p1MaxX;
        const dir2 = isAnkhara(spinner.def.id) ? spinner.ankharaAttackFacing : isAmber(spinner.def.id) ? spinner.amberKickFacing : spinner.hollyAttackFacing;
        const relX = (other.x - spinner.x) * dir2;
        if (relX < minSep && relX > -110) {
          other.x = import_phaser9.default.Math.Clamp(spinner.x + dir2 * minSep, otherMinX, otherMaxX);
          spinner.x = import_phaser9.default.Math.Clamp(other.x - dir2 * minSep, spinnerMinX, spinnerMaxX);
          return;
        }
      }
      const curDx = this.p2.x - this.p1.x;
      let dir;
      if (wasVertOverlap && Math.abs(prevDx) > 0.5) {
        dir = prevDx >= 0 ? 1 : -1;
      } else if (Math.abs(curDx) > 1) {
        dir = curDx >= 0 ? 1 : -1;
      } else if (Math.abs(prevDx) > 0.5) {
        dir = prevDx >= 0 ? 1 : -1;
      } else {
        dir = this.p1.facing;
      }
      const signedSep = (this.p2.x - this.p1.x) * dir;
      if (signedSep >= minSep) return;
      const overlap = minSep - signedSep;
      const p1Immobile = this.p1.state === "knockdown";
      const p2Immobile = this.p2.state === "knockdown";
      if (p1Immobile && !p2Immobile) {
        this.p2.x = import_phaser9.default.Math.Clamp(this.p2.x + dir * overlap, p2MinX, p2MaxX);
      } else if (p2Immobile && !p1Immobile) {
        this.p1.x = import_phaser9.default.Math.Clamp(this.p1.x - dir * overlap, p1MinX, p1MaxX);
      } else {
        const half = overlap * 0.5;
        this.p1.x = import_phaser9.default.Math.Clamp(this.p1.x - dir * half, p1MinX, p1MaxX);
        this.p2.x = import_phaser9.default.Math.Clamp(this.p2.x + dir * half, p2MinX, p2MaxX);
      }
      const rem = minSep - (this.p2.x - this.p1.x) * dir;
      if (rem > 0.01) {
        const p2AtWall = dir === 1 && this.p2.x >= p2MaxX - 0.5 || dir === -1 && this.p2.x <= p2MinX + 0.5;
        const p1AtWall = dir === 1 && this.p1.x <= p1MinX + 0.5 || dir === -1 && this.p1.x >= p1MaxX - 0.5;
        if (p2AtWall && !p1AtWall) {
          this.p1.x = import_phaser9.default.Math.Clamp(this.p1.x - dir * rem, p1MinX, p1MaxX);
          if (this.p1.vx * dir > 0) this.p1.vx = 0;
        } else if (p1AtWall && !p2AtWall) {
          this.p2.x = import_phaser9.default.Math.Clamp(this.p2.x + dir * rem, p2MinX, p2MaxX);
          if (this.p2.vx * dir < 0) this.p2.vx = 0;
        } else {
          this.p1.x = import_phaser9.default.Math.Clamp(this.p1.x - dir * rem * 0.5, p1MinX, p1MaxX);
          this.p2.x = import_phaser9.default.Math.Clamp(this.p2.x + dir * rem * 0.5, p2MinX, p2MaxX);
        }
      }
    }
    updateWalkCadence(f, dt) {
      if (f.state === "walk_fwd" || f.state === "walk_back") {
        const movedDist = Math.abs(f.actualVx) * dt;
        if (Math.abs(f.actualVx) >= 12) {
          f.walkCycle += movedDist / WALK_STRIDE_LOGICAL * 8;
        }
      } else {
        f.walkCycle = 0;
        f.lastWalkStepInt = 0;
      }
    }
    getWinterAttackStep(fighterId, elapsedMs) {
      const timeline = fighterId === IVORY_FIGHTER_ID ? IVORY_ATTACK_TIMELINE : HOLLY_ATTACK_TIMELINE;
      const totalMs = fighterId === IVORY_FIGHTER_ID ? IVORY_ATTACK_TOTAL_MS : HOLLY_ATTACK_TOTAL_MS;
      let acc = 0;
      for (let i = 0; i < timeline.length; i++) {
        acc += timeline[i].durationMs;
        if (elapsedMs < acc) {
          return { index: i, step: timeline[i], totalMs };
        }
      }
      const lastIdx = timeline.length - 1;
      return { index: lastIdx, step: timeline[lastIdx], totalMs };
    }
    applyGroundedVx(f, targetVx, dt) {
      const onIce = this.stageDef.id === HOLLY_STAGE_ID && !isWinterTwin(f.def.id);
      if (onIce) {
        const rate = targetVx === 0 ? 5.5 : 8.5;
        f.vx = import_phaser9.default.Math.Linear(f.vx, targetVx, Math.min(1, dt * rate));
        if (targetVx === 0 && Math.abs(f.vx) < 6) {
          f.vx = 0;
        }
      } else {
        f.vx = targetVx;
      }
    }
    chainIvorySpinCycle(f) {
      f.ivoryChainQueued = false;
      f.ivoryChainCount++;
      const opponent = f.isPlayer ? this.p2 : this.p1;
      if (Math.abs(opponent.x - f.x) > 12) {
        f.hollyAttackFacing = opponent.x >= f.x ? 1 : -1;
        f.facing = f.hollyAttackFacing;
      }
      f.hollyAttackElapsedMs = IVORY_LAUNCH_END_MS;
      f.hollyStrikeConsumed = [false, false, false];
      f.hollyLastStepIdx = -1;
      f.kickStepDuration = (IVORY_ATTACK_TOTAL_MS - IVORY_LAUNCH_END_MS) / 1e3;
      f.stateTimer = f.kickStepDuration;
      audio.playSfx(this, "ivory_snow_wind", 0.82, Math.min(1.3, 1.12 + f.ivoryChainCount * 0.04));
      this.spawnPopup(f.x, f.y - 225, "SPIN CHAIN!", "#7dd3fc", 1.04);
    }
    spawnCyberSparks(x, y, count, primaryColor, dir = 0) {
      const palette = [primaryColor, 62975, 16347926, 16777215];
      for (let i = 0; i < count; i++) {
        if (this.cyberSparks.length >= 90) {
          this.cyberSparks.shift();
        }
        const baseAngle = dir === 0 ? import_phaser9.default.Math.FloatBetween(-Math.PI, 0) : dir === 1 ? import_phaser9.default.Math.FloatBetween(-Math.PI * 0.45, Math.PI * 0.25) : import_phaser9.default.Math.FloatBetween(Math.PI * 0.75, Math.PI * 1.45);
        const spd = import_phaser9.default.Math.FloatBetween(180, 520);
        const maxLife = import_phaser9.default.Math.FloatBetween(0.14, 0.34);
        this.cyberSparks.push({
          x: x + import_phaser9.default.Math.FloatBetween(-16, 16),
          y: y + import_phaser9.default.Math.FloatBetween(-16, 16),
          vx: Math.cos(baseAngle) * spd,
          vy: Math.sin(baseAngle) * spd - import_phaser9.default.Math.FloatBetween(40, 140),
          len: import_phaser9.default.Math.FloatBetween(8, 22),
          life: maxLife,
          maxLife,
          color: palette[i % palette.length]
        });
      }
    }
    startKickCombo(f, comboIdx) {
      const style = getFighterComboStyle(f.def.id, comboIdx, 0);
      f.state = "kick";
      f.activeKickCombo = style.index;
      f.kickComboStep = 0;
      f.kickStepHasHit = false;
      f.kickHitsLanded = 0;
      f.kickComboDamage = 0;
      f.hollyLandTimer = 0;
      f.hollyCrouchLevel = 0;
      f.ankharaCrouchLevel = 0;
      f.kickStepDuration = style.stepDurations[0];
      f.stateTimer = style.stepDurations[0];
      f.vx = f.facing * Math.round(Math.max(76, f.def.kickLunge) * style.lungeMult);
      const rate = 0.96 + style.index * 0.05;
      audio.playSfx(this, "kick_whoosh", 0.68, rate);
      const sparkY = style.lowSweep ? f.y - 34 : f.y - 120;
      this.spawnCyberSparks(f.x + f.facing * 24, sparkY, 6, style.color, f.facing);
    }
    startEvade(f, dir) {
      f.state = "evade";
      f.stateTimer = EVADE_DURATION;
      f.evadeCooldown = EVADE_COOLDOWN;
      f.evadeDir = dir;
      f.activeKickCombo = null;
      f.kickComboStep = 0;
      f.kickStepHasHit = true;
      f.ivoryChainQueued = false;
      f.ankharaChainQueued = false;
      f.amberChainQueued = false;
      f.hollyLandTimer = 0;
      f.hollyCrouchLevel = 0;
      f.ankharaCrouchLevel = 0;
      f.y = 0;
      f.vy = 0;
      f.vx = dir * EVADE_SPEED;
      audio.playSfx(this, "kick_whoosh", 0.62, 1.32);
      this.spawnCyberSparks(f.x, f.y - 95, 8, 3718648, -dir);
      const charHLogical = 212 * this.getFighterScale() / Math.max(0.01, this.unitScale);
      this.spawnPopup(f.x, f.y - charHLogical * 0.88, f.role ? "ROL\xCA!" : "ESQUIVA!", "#38bdf8", 0.96);
    }
    applyFighterControls(f, cmd, dt = 1 / 60) {
      if (f.state === "kick" && f.activeKickCombo === null && f.def.id === IVORY_FIGHTER_ID && cmd.kickJustPressed && f.ivoryChainCount < IVORY_MAX_EXTRA_CHAINS && f.hollyAttackElapsedMs >= IVORY_CHAIN_WINDOW_START_MS) {
        f.ivoryChainQueued = true;
        if (f.hollyAttackElapsedMs >= IVORY_SPIN_END_MS) {
          this.chainIvorySpinCycle(f);
        }
        return;
      }
      if (f.state === "kick" && f.activeKickCombo === null && isAnkhara(f.def.id) && cmd.kickJustPressed && (f.ankharaAttackPhase === "spin" || f.ankharaAttackPhase === "land" || f.ankharaAttackPhase === "launch" && f.ankharaPhaseElapsedMs >= 25)) {
        f.ankharaChainQueued = true;
        if (f.ankharaAttackPhase === "land") {
          f.ankharaAttackPhase = "spin";
          f.ankharaPhaseElapsedMs = 0;
          f.ankharaSpinCount++;
          f.ankharaSpinHitConsumed = false;
          f.ankharaChainQueued = false;
          const rate = Math.min(1.36, 1 + Math.min(8, f.ankharaSpinCount) * 0.045);
          audio.playSfx(this, "kick_whoosh", 0.72, rate);
        }
        return;
      }
      if (f.state === "kick" && f.activeKickCombo === null && isAmber(f.def.id) && cmd.kickJustPressed && f.amberKickElapsedMs >= 40) {
        f.amberChainQueued = true;
        return;
      }
      const striking = cmd.kickJustPressed || (cmd.comboJustPressed ?? -1) >= 0;
      if (striking && f.counterWindow > 0 && (f.state === "evade" || f.state === "crouch" || f.state === "idle")) {
        if (f.state === "evade") {
          f.state = "idle";
          f.stateTimer = 0;
          f.vx = 0;
          f.facing = (f.isPlayer ? this.p2.x : this.p1.x) >= f.x ? 1 : -1;
        }
        f.kickCooldown = f.counterWindow = 0;
        this.spawnPopup(f.x, f.y - 195, "CONTRA!", "#ffce53", 1);
      }
      if (cmd.evadeJustPressed && f.evadeCooldown <= 0 && f.y >= 0 && f.state !== "knockdown" && f.state !== "electrocute" && f.state !== "evade" && f.state !== "kick") {
        const evadeDir = cmd.left && !cmd.right ? -1 : cmd.right && !cmd.left ? 1 : -f.facing;
        f.feintTimer = f.counterWindow = 0;
        f.role = cmd.down;
        this.startEvade(f, evadeDir);
        return;
      }
      if (f.state === "hit" || f.state === "evade" || f.state === "electrocute" || f.state === "knockdown" || f.state === "kick") {
        return;
      }
      const isHolly = isWinterTwin(f.def.id);
      const isAnk = isAnkhara(f.def.id);
      const moveSpd = isHolly ? MOVE_SPEED * HOLLY_SPEED_MULT : MOVE_SPEED;
      const backSpd = isHolly ? BACK_SPEED * HOLLY_SPEED_MULT : BACK_SPEED;
      const grounded = f.y >= 0;
      if (!grounded) {
        if (cmd.left && !cmd.right) f.vx = -moveSpd * 0.86;
        else if (cmd.right && !cmd.left) f.vx = moveSpd * 0.86;
        else f.vx *= 0.94;
        return;
      }
      if (cmd.feintJustPressed && f.feintCooldown <= 0 && !striking && !cmd.jumpJustPressed) {
        f.feintTimer = 0.28;
        f.feintCooldown = 0.72;
        if (f.isPlayer) this.aiDecisionTimer = Math.min(this.aiDecisionTimer, 0.06);
      }
      if (striking || cmd.jumpJustPressed) f.feintTimer = 0;
      if (f.feintTimer > 0) {
        f.state = "crouch";
        this.applyGroundedVx(f, f.facing * (f.feintTimer > 0.16 ? 195 : -145), dt);
        return;
      }
      const comboIdx = cmd.comboJustPressed ?? -1;
      if (comboIdx >= 0 && f.kickCooldown <= 0) {
        this.startKickCombo(f, comboIdx);
        return;
      }
      if (cmd.kickJustPressed && f.kickCooldown <= 0) {
        if (isAmber(f.def.id)) {
          const continueAmberCombo = f.amberComboWindowTimer > 0 && f.kickHitsLanded > 0;
          this.startAmberCartwheel(f, continueAmberCombo);
          return;
        }
        const continueIvoryCombo = f.def.id === IVORY_FIGHTER_ID && f.ivoryComboWindowTimer > 0 && f.kickHitsLanded > 0 && f.ivoryChainCount < IVORY_MAX_EXTRA_CHAINS;
        f.state = "kick";
        f.activeKickCombo = null;
        f.kickComboStep = 0;
        f.kickStepHasHit = false;
        if (!continueIvoryCombo) {
          f.kickHitsLanded = 0;
          f.kickComboDamage = 0;
          f.ivoryChainCount = 0;
        } else {
          f.ivoryChainCount++;
        }
        f.ivoryChainQueued = false;
        f.ivoryComboWindowTimer = 0;
        f.hollyLandTimer = 0;
        f.hollyCrouchLevel = 0;
        f.ankharaCrouchLevel = 0;
        if (isAnk) {
          f.ankharaAttackFacing = f.facing;
          f.ankharaAttackPhase = "launch";
          f.ankharaPhaseElapsedMs = 0;
          f.ankharaSpinCount = 0;
          f.ankharaSpinHitConsumed = false;
          f.ankharaChainQueued = false;
          f.kickStepDuration = (ANKHARA_LAUNCH_MS + ANKHARA_SPIN_MS + ANKHARA_LAND_MS) / 1e3;
          f.stateTimer = f.kickStepDuration;
          f.vx = f.facing * 170;
          audio.playSfx(this, "kick_whoosh", 0.72, 1.06);
          return;
        }
        if (isHolly) {
          const isIvory = f.def.id === IVORY_FIGHTER_ID;
          const totalMs = isIvory ? IVORY_ATTACK_TOTAL_MS : HOLLY_ATTACK_TOTAL_MS;
          f.hollyAttackFacing = f.facing;
          f.hollyAttackElapsedMs = 0;
          f.hollyStrikeConsumed = Array.from({ length: isIvory ? 3 : HOLLY_SPIN_HIT_COUNT }, () => false);
          f.hollyLastStepIdx = -1;
          f.kickStepDuration = totalMs / 1e3;
          f.stateTimer = totalMs / 1e3;
          f.vx = 0;
          if (isIvory) {
            this.triggerIvoryChuteVoiceAndCaption();
          } else {
            audio.playSfx(this, "ivory_snow_wind", 0.72, 1.06);
          }
          return;
        }
        if (isRuby(f.def.id)) {
          f.rubyKickFacing = f.facing;
          f.rubyKickElapsedMs = 0;
          f.rubyStrikeConsumed = [false, false, false];
          f.rubyLastStepIdx = -1;
          f.kickStepDuration = RUBY_KICK_TOTAL_MS / 1e3;
          f.stateTimer = f.kickStepDuration;
          f.vx = f.facing * 100;
          this.spawnRubyKickGlitter(f, 12, false);
          audio.playSfx(this, "kick_whoosh", 0.65, import_phaser9.default.Math.FloatBetween(0.98, 1.08));
          return;
        }
        const sigKick = getSignatureKickConfig(f.def.id);
        if (sigKick) {
          f.sigKickFacing = f.facing;
          f.sigKickElapsedMs = 0;
          f.sigStrikeConsumed = [false, false, false];
          f.sigLastStepIdx = -1;
          f.kickStepDuration = sigKick.totalMs / 1e3;
          f.stateTimer = f.kickStepDuration;
          f.vx = f.facing * (sigKick.timeline[0]?.vx ?? 120);
          this.spawnSignatureKickFx(f, sigKick, false);
          audio.playSfx(this, "kick_whoosh", 0.66, import_phaser9.default.Math.FloatBetween(0.96, 1.08));
          return;
        }
        f.kickStepDuration = KICK_STEP_DURATION;
        f.stateTimer = KICK_STEP_DURATION;
        f.vx = f.facing * Math.round(f.def.kickLunge * 1.45);
        audio.playSfx(this, "kick_whoosh", 0.65, import_phaser9.default.Math.FloatBetween(0.96, 1.04));
        return;
      }
      if (cmd.jumpJustPressed) {
        f.state = "jump";
        f.vy = JUMP_VEL;
        f.y = -1;
        f.hollyLandTimer = 0;
        f.hollyCrouchLevel = 0;
        audio.playSfx(this, "jump", 0.45);
        return;
      }
      if (cmd.down) {
        f.state = "crouch";
        f.hollyLandTimer = 0;
        this.applyGroundedVx(f, 0, dt);
        return;
      }
      const pulse = 0.24 * this.gingaBeat;
      const advance = moveSpd * (1 + pulse);
      const withdraw = backSpd * (1 - pulse);
      if (cmd.left && !cmd.right) {
        const movingForward = f.facing === -1;
        this.applyGroundedVx(f, movingForward ? -advance : -withdraw, dt);
        f.state = movingForward ? "walk_fwd" : "walk_back";
        f.hollyLandTimer = 0;
      } else if (cmd.right && !cmd.left) {
        const movingForward = f.facing === 1;
        this.applyGroundedVx(f, movingForward ? advance : withdraw, dt);
        f.state = movingForward ? "walk_fwd" : "walk_back";
        f.hollyLandTimer = 0;
      } else {
        this.applyGroundedVx(f, 0, dt);
        f.state = "idle";
      }
    }
    computeAiCommand(dt) {
      const isEasy = this.run.difficulty === "easy";
      const stageFactor = Math.min(1, this.run.fightIndex / Math.max(1, this.totalFights - 1));
      const reactionWindow = isEasy ? 0.42 - stageFactor * 0.08 : 0.22 - stageFactor * 0.07;
      if ((this.hazard.phase === "telegraph" || this.hazard.phase === "active") && Math.abs(this.p2.x - this.hazard.x) < this.hazard.halfWidth + 28 && this.p2.y >= 0) {
        const moveLeft = this.p2.x <= this.hazard.x && this.p2.x > ARENA_LEFT + 90;
        const shouldEvade = this.p2.evadeCooldown <= 0 && Math.random() < (isEasy ? 0.04 : 0.14);
        return {
          left: moveLeft,
          right: !moveLeft,
          down: false,
          jumpJustPressed: !shouldEvade && Math.random() < (isEasy ? 0.03 : 0.08),
          kickJustPressed: false,
          comboJustPressed: -1,
          evadeJustPressed: shouldEvade
        };
      }
      const dist = Math.abs(this.p2.x - this.p1.x);
      this.aiDecisionTimer -= dt;
      if (this.aiDecisionTimer <= 0) {
        this.aiDecisionTimer = import_phaser9.default.Math.FloatBetween(reactionWindow, reactionWindow + 0.28);
        const r = Math.random();
        if ((this.p1.state === "kick" || this.p1.feintTimer > 0) && dist < KICK_REACH + 35) {
          const evadeChance = isEasy ? 0.08 : 0.18 + stageFactor * 0.12;
          if (r < evadeChance && this.p2.evadeCooldown <= 0) {
            this.aiIntent = "evade";
          } else {
            this.aiIntent = "retreat";
          }
        } else if (dist > KICK_REACH - 10) {
          this.aiIntent = r < 0.76 ? "approach" : r < 0.9 ? "idle" : "jump";
        } else {
          const attackChance = isEasy ? 0.38 : 0.62 + stageFactor * 0.12;
          if (r < attackChance * 0.45) {
            this.aiIntent = "kick";
          } else if (r < attackChance) {
            this.aiIntent = "combo";
            this.aiComboChoice = import_phaser9.default.Math.Between(0, KICK_COMBO_STYLES.length - 1);
          } else if (r < attackChance + 0.16 && this.p2.evadeCooldown <= 0) {
            this.aiIntent = "evade";
          } else if (r < attackChance + 0.3) {
            this.aiIntent = "retreat";
          } else {
            this.aiIntent = "idle";
          }
        }
      }
      const toPlayerLeft = this.p1.x < this.p2.x;
      let left = false;
      let right = false;
      let jumpJustPressed = false;
      let kickJustPressed = false;
      let comboJustPressed = -1;
      let evadeJustPressed = false;
      if (this.aiIntent === "approach") {
        const minComfortDist = this.getFighterPushHalfWidth(this.p1) + this.getFighterPushHalfWidth(this.p2) + 10;
        if (dist > minComfortDist) {
          left = toPlayerLeft;
          right = !toPlayerLeft;
        }
      } else if (this.aiIntent === "retreat") {
        left = !toPlayerLeft;
        right = toPlayerLeft;
      } else if (this.aiIntent === "kick") {
        kickJustPressed = true;
        this.aiIntent = "idle";
      } else if (this.aiIntent === "combo") {
        comboJustPressed = this.aiComboChoice;
        this.aiIntent = "idle";
      } else if (this.aiIntent === "evade") {
        evadeJustPressed = true;
        this.aiIntent = "idle";
      } else if (this.aiIntent === "jump") {
        jumpJustPressed = true;
        this.aiIntent = "approach";
      }
      const down = evadeJustPressed && this.gingaBeat < 0;
      return { left, right, down, jumpJustPressed, kickJustPressed, comboJustPressed, evadeJustPressed };
    }
    updateFighterPhysics(f, dt) {
      f.feintTimer = f.state === "crouch" ? Math.max(0, f.feintTimer - dt) : 0;
      f.feintCooldown = Math.max(0, f.feintCooldown - dt);
      f.counterWindow = Math.max(0, f.counterWindow - dt);
      const walking = f.state === "walk_fwd" || f.state === "walk_back";
      const low = walking && (f.state === "walk_fwd" ? this.gingaBeat < -0.72 : this.gingaBeat > 0.72);
      f.weightShift = low ? f.weightShift + dt : 0;
      if (f.kickCooldown > 0) f.kickCooldown = Math.max(0, f.kickCooldown - dt);
      if (f.flashTimer > 0) f.flashTimer = Math.max(0, f.flashTimer - dt);
      if (f.evadeCooldown > 0) f.evadeCooldown = Math.max(0, f.evadeCooldown - dt);
      if (f.ivoryComboWindowTimer > 0) {
        f.ivoryComboWindowTimer = Math.max(0, f.ivoryComboWindowTimer - dt);
      }
      if (f.amberComboWindowTimer > 0) {
        f.amberComboWindowTimer = Math.max(0, f.amberComboWindowTimer - dt);
      }
      if (f.commentDelay > 0) {
        f.commentDelay = Math.max(0, f.commentDelay - dt);
      } else if (f.commentTimer > 0) {
        f.commentTimer = Math.max(0, f.commentTimer - dt);
      }
      if (f.rivalryCalloutCooldown > 0) {
        f.rivalryCalloutCooldown = Math.max(0, f.rivalryCalloutCooldown - dt);
      }
      f.breathePhase += dt * 3.4;
      if (f.blinkDuration > 0) {
        f.blinkDuration = Math.max(0, f.blinkDuration - dt);
      } else {
        f.blinkTimer -= dt;
        if (f.blinkTimer <= 0) {
          f.blinkDuration = 0.14;
          f.blinkTimer = import_phaser9.default.Math.FloatBetween(2.3, 4.4);
        }
      }
      const isHolly = isWinterTwin(f.def.id);
      const isAnk = isAnkhara(f.def.id);
      if (isAnk) {
        if (f.state === "crouch") {
          f.ankharaCrouchLevel = Math.min(3, Math.max(1, f.ankharaCrouchLevel + dt * 16));
        } else if (f.state === "idle" && f.ankharaCrouchLevel > 0) {
          f.ankharaCrouchLevel = Math.max(0, f.ankharaCrouchLevel - dt * 18);
        } else if (f.state !== "idle") {
          f.ankharaCrouchLevel = 0;
        }
      }
      if (isHolly) {
        if (f.state === "crouch") {
          f.hollyCrouchLevel = Math.min(3, f.hollyCrouchLevel + dt * 18);
        } else if (f.state === "idle" && f.hollyCrouchLevel > 0) {
          f.hollyCrouchLevel = Math.max(0, f.hollyCrouchLevel - dt * 18);
        } else if (f.state !== "idle") {
          f.hollyCrouchLevel = 0;
        }
        if (f.hollyLandTimer > 0) {
          f.hollyLandTimer = Math.max(0, f.hollyLandTimer - dt);
        }
      }
      const isPowerMove = f.state === "kick" && f.activeKickCombo === null;
      const isTwinSpinKicking = isHolly && isPowerMove;
      const isIvoryKicking = f.def.id === IVORY_FIGHTER_ID && isPowerMove;
      const isAnkharaKicking = isAnk && isPowerMove;
      const isRubyKicking = isRuby(f.def.id) && isPowerMove;
      const sigKickCfg = isPowerMove ? getSignatureKickConfig(f.def.id) : null;
      const isSigKicking = sigKickCfg !== null;
      const isAmberKicking = isAmber(f.def.id) && isPowerMove;
      if (isAnkharaKicking) {
        f.facing = f.ankharaAttackFacing;
        if (f.ankharaAttackPhase === "launch") {
          f.vx = f.ankharaAttackFacing * 170;
        } else if (f.ankharaAttackPhase === "spin") {
          f.vx = f.ankharaAttackFacing * 180;
        } else {
          f.vx = f.ankharaAttackFacing * 60;
        }
      } else if (isTwinSpinKicking) {
        f.facing = f.hollyAttackFacing;
        const arcStart = isIvoryKicking ? IVORY_ARC_START_MS : HOLLY_ARC_START_MS;
        const arcEnd = isIvoryKicking ? IVORY_ARC_END_MS : HOLLY_ARC_END_MS;
        const maxTravel = isIvoryKicking ? IVORY_MAX_FORWARD_TRAVEL : HOLLY_MAX_FORWARD_TRAVEL;
        const inArc = f.hollyAttackElapsedMs >= arcStart && f.hollyAttackElapsedMs <= arcEnd;
        const arcSpanSec = (arcEnd - arcStart) / 1e3;
        f.vx = inArc ? f.hollyAttackFacing * (maxTravel / arcSpanSec) : 0;
      } else if (isRubyKicking) {
        f.facing = f.rubyKickFacing;
        const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
        if (step.frame <= 3) {
          f.vx = f.rubyKickFacing * 140;
        } else if (step.frame <= 11) {
          f.vx = f.rubyKickFacing * 310;
        } else if (step.frame <= 13) {
          f.vx = f.rubyKickFacing * 140;
        } else {
          f.vx = 0;
        }
      } else if (isSigKicking && sigKickCfg) {
        f.facing = f.sigKickFacing;
        const { step } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
        f.vx = f.sigKickFacing * step.vx;
      } else if (isAmberKicking) {
        f.facing = f.amberKickFacing;
        f.vx = 0;
        f.vy = 0;
        f.y = 0;
      }
      const minX = f.state === "knockdown" ? ARENA_LEFT + 40 : ARENA_LEFT;
      const maxX = f.state === "knockdown" ? ARENA_RIGHT - 40 : ARENA_RIGHT;
      if (!isAmberKicking) {
        f.x = import_phaser9.default.Math.Clamp(f.x + f.vx * dt, minX, maxX);
      }
      if (!isTwinSpinKicking && !isAnkharaKicking && !isRubyKicking && !isSigKicking && !isAmberKicking && f.state === "kick" || f.state === "evade" || f.state === "hit" || f.state === "knockdown") {
        const decay = f.state === "evade" ? 0.16 : f.state === "knockdown" && f.y >= 0 ? 0.015 : 0.06;
        f.vx *= Math.pow(decay, dt);
        if (Math.abs(f.vx) < 8) {
          f.vx = 0;
        }
      }
      if (isAnkharaKicking) {
        if (f.ankharaAttackPhase === "launch") {
          const t = import_phaser9.default.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAUNCH_MS, 0, 1);
          f.y = -Math.sin(t * Math.PI * 0.5) * ANKHARA_AIR_EYE_LEVEL;
        } else if (f.ankharaAttackPhase === "spin") {
          const bob = Math.sin(f.ankharaPhaseElapsedMs / ANKHARA_SPIN_MS * Math.PI * 2) * 5;
          f.y = -ANKHARA_AIR_EYE_LEVEL + bob;
        } else {
          const t = import_phaser9.default.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAND_MS, 0, 1);
          f.y = -(1 - t) * ANKHARA_AIR_EYE_LEVEL;
        }
        f.vy = 0;
      } else if (isTwinSpinKicking) {
        const ms = f.hollyAttackElapsedMs;
        const arcStart = isIvoryKicking ? IVORY_ARC_START_MS : HOLLY_ARC_START_MS;
        const arcEnd = isIvoryKicking ? IVORY_ARC_END_MS : HOLLY_ARC_END_MS;
        if (isIvoryKicking && f.ivoryChainCount > 0 && ms < IVORY_SPIN_END_MS) {
          f.y = -0.98 * IVORY_ARC_PEAK_LOGICAL;
        } else if (ms >= arcStart && ms <= arcEnd) {
          const arcT = (ms - arcStart) / (arcEnd - arcStart);
          let liftFrac;
          if (arcT < 0.1) {
            liftFrac = Math.sin(arcT / 0.1 * (Math.PI * 0.5));
          } else if (arcT <= 0.88) {
            liftFrac = 0.96 + 0.04 * Math.sin((arcT - 0.1) / 0.78 * Math.PI);
          } else {
            liftFrac = 0.96 * Math.cos((arcT - 0.88) / 0.12 * (Math.PI * 0.5));
          }
          f.y = -liftFrac * IVORY_ARC_PEAK_LOGICAL;
        } else {
          f.y = 0;
        }
        f.vy = 0;
      } else if (isRubyKicking) {
        const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
        f.y = -step.airLift * RUBY_KICK_ARC_PEAK_LOGICAL;
        f.vy = 0;
      } else if (isSigKicking && sigKickCfg) {
        const { step } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
        f.y = -step.airLift * sigKickCfg.arcPeakLogical;
        f.vy = 0;
      } else if (isAmberKicking) {
        f.y = 0;
        f.vy = 0;
      } else if (f.y < 0 || f.vy < 0) {
        f.vy += GRAVITY * dt;
        f.y += f.vy * dt;
        if (f.y >= 0) {
          f.y = 0;
          f.vy = 0;
          if (f.state === "jump") {
            f.state = "idle";
            const onIce = this.stageDef.id === HOLLY_STAGE_ID && !isHolly;
            if (!onIce) {
              f.vx = 0;
            }
            if (isHolly) {
              f.hollyLandTimer = 0.12;
            }
          } else if (f.state === "knockdown") {
            audio.playSfx(this, "knockdown_thud", 0.72);
            this.cameras.main.shake(120, 6e-3);
          }
        }
      }
      if (f.state === "evade") {
        f.stateTimer -= dt;
        if (f.stateTimer <= 0) {
          f.state = "idle";
          f.vx = 0;
        }
      } else if (f.state === "kick") {
        if (isAnkharaKicking) {
          f.ankharaPhaseElapsedMs += dt * 1e3;
          if (f.ankharaAttackPhase === "launch" && f.ankharaPhaseElapsedMs >= ANKHARA_LAUNCH_MS) {
            f.ankharaAttackPhase = "spin";
            f.ankharaPhaseElapsedMs = 0;
            f.ankharaSpinHitConsumed = false;
            audio.playSfx(this, "kick_whoosh", 0.7, 1.04);
          } else if (f.ankharaAttackPhase === "spin" && f.ankharaPhaseElapsedMs >= ANKHARA_SPIN_MS) {
            const aiAutoChain = !f.isPlayer && this.roundPhase === "fighting" && f.ankharaSpinCount < (this.run.difficulty === "easy" ? 1 : 2) && f.kickHitsLanded > 0 && Math.random() < 0.65;
            if ((f.ankharaChainQueued || aiAutoChain) && this.roundPhase === "fighting") {
              f.ankharaChainQueued = false;
              f.ankharaSpinCount++;
              f.ankharaPhaseElapsedMs = 0;
              f.ankharaSpinHitConsumed = false;
              const rate = Math.min(1.36, 1.02 + Math.min(8, f.ankharaSpinCount) * 0.045);
              audio.playSfx(this, "kick_whoosh", 0.74, rate);
            } else {
              f.ankharaAttackPhase = "land";
              f.ankharaPhaseElapsedMs = 0;
            }
          } else if (f.ankharaAttackPhase === "land" && f.ankharaPhaseElapsedMs >= ANKHARA_LAND_MS) {
            f.state = "idle";
            f.y = 0;
            f.vx = 0;
            f.vy = 0;
            f.kickComboStep = 0;
            f.ankharaSpinCount = 0;
            f.ankharaChainQueued = false;
            f.kickCooldown = 0.06;
          }
        } else if (isTwinSpinKicking) {
          f.hollyAttackElapsedMs += dt * 1e3;
          if (f.def.id === IVORY_FIGHTER_ID && f.ivoryChainQueued && f.hollyAttackElapsedMs >= IVORY_SPIN_END_MS && this.roundPhase === "fighting") {
            this.chainIvorySpinCycle(f);
          }
          const { index, step, totalMs } = this.getWinterAttackStep(f.def.id, f.hollyAttackElapsedMs);
          if (index !== f.hollyLastStepIdx) {
            f.hollyLastStepIdx = index;
            if (step.whoosh) {
              const rate = step.strikeIndex % 3 === 1 ? import_phaser9.default.Math.FloatBetween(1.08, 1.16) : step.strikeIndex % 3 === 2 ? import_phaser9.default.Math.FloatBetween(0.92, 0.99) : import_phaser9.default.Math.FloatBetween(0.98, 1.05);
              audio.playSfx(this, "ivory_snow_wind", 0.74, rate);
            }
          }
          f.stateTimer = Math.max(0, (totalMs - f.hollyAttackElapsedMs) / 1e3);
          if (f.hollyAttackElapsedMs >= totalMs) {
            f.state = f.y < 0 ? "jump" : "idle";
            if (f.y >= 0) f.vx = 0;
            f.kickComboStep = 0;
            f.ivoryChainQueued = false;
            if (f.def.id === IVORY_FIGHTER_ID && f.kickHitsLanded > 0) {
              f.ivoryComboWindowTimer = 0.5;
              f.kickCooldown = 0.05;
            } else {
              f.kickCooldown = 0.14;
            }
          }
        } else if (isRubyKicking) {
          f.rubyKickElapsedMs += dt * 1e3;
          const { index, step, totalMs } = this.getRubyKickStep(f.rubyKickElapsedMs);
          if (index !== f.rubyLastStepIdx) {
            f.rubyLastStepIdx = index;
            if (step.frame === 4) {
              this.spawnRubyKickGlitter(f, 6, true);
            }
            if (step.whoosh) {
              const rate = step.strikeIndex === 1 ? import_phaser9.default.Math.FloatBetween(1.1, 1.18) : step.strikeIndex === 2 ? import_phaser9.default.Math.FloatBetween(0.92, 1) : import_phaser9.default.Math.FloatBetween(1.02, 1.1);
              audio.playSfx(this, "kick_whoosh", 0.68, rate);
            }
          }
          f.stateTimer = Math.max(0, (totalMs - f.rubyKickElapsedMs) / 1e3);
          if (f.rubyKickElapsedMs >= totalMs) {
            f.state = "idle";
            f.y = 0;
            f.vx = 0;
            f.vy = 0;
            f.kickComboStep = 0;
            f.kickCooldown = 0.12;
          }
        } else if (isSigKicking && sigKickCfg) {
          f.sigKickElapsedMs += dt * 1e3;
          const { index, step, totalMs } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
          if (index !== f.sigLastStepIdx) {
            f.sigLastStepIdx = index;
            if (step.fxBurst) {
              this.spawnSignatureKickFx(f, sigKickCfg, true);
            }
            if (step.whoosh) {
              const rate = step.strikeIndex === 1 ? import_phaser9.default.Math.FloatBetween(1.08, 1.16) : step.strikeIndex === 2 ? import_phaser9.default.Math.FloatBetween(0.92, 1) : import_phaser9.default.Math.FloatBetween(1, 1.08);
              audio.playSfx(this, "kick_whoosh", 0.68, rate);
            }
          }
          f.stateTimer = Math.max(0, (totalMs - f.sigKickElapsedMs) / 1e3);
          if (f.sigKickElapsedMs >= totalMs) {
            f.state = "idle";
            f.y = 0;
            f.vx = 0;
            f.vy = 0;
            f.kickComboStep = 0;
            f.kickCooldown = 0.12;
          }
        } else if (isAmberKicking) {
          f.amberKickElapsedMs += dt * 1e3;
          const logicalPerPxX = this.getAmberLogicalPerPxX();
          if (f.amberKickElapsedMs >= AMBER_CARTWHEEL_TOTAL_MS) {
            f.x = import_phaser9.default.Math.Clamp(
              f.amberKickAnchorX + f.amberKickFacing * AMBER_CARTWHEEL_END_OFFSET * logicalPerPxX,
              ARENA_LEFT,
              ARENA_RIGHT
            );
            f.y = 0;
            f.vx = 0;
            f.vy = 0;
            if (f.amberChainQueued && this.roundPhase === "fighting") {
              const opponent = f.isPlayer ? this.p2 : this.p1;
              if (Math.abs(opponent.x - f.x) > 12) {
                f.facing = opponent.x >= f.x ? 1 : -1;
              }
              const keepCombo = f.kickHitsLanded > 0;
              this.startAmberCartwheel(f, keepCombo);
              if (keepCombo) {
                this.spawnPopup(f.x, f.y - 225, "CARTWHEEL CHAIN!", "#fb923c", 1.06);
              }
            } else {
              f.state = "idle";
              f.kickComboStep = 0;
              f.amberChainQueued = false;
              if (f.kickHitsLanded > 0) {
                f.amberComboWindowTimer = 0.4;
                f.kickCooldown = 0.04;
              } else {
                f.kickCooldown = 0.12;
              }
            }
          } else {
            const { index, step, totalMs } = this.getAmberCartwheelStep(f.amberKickElapsedMs);
            if (index !== f.amberLastStepIdx) {
              f.amberLastStepIdx = index;
              if (step.whoosh) {
                const rate = step.strikeIndex === 1 ? import_phaser9.default.Math.FloatBetween(1.08, 1.16) : step.strikeIndex === 2 ? import_phaser9.default.Math.FloatBetween(0.92, 1) : import_phaser9.default.Math.FloatBetween(1, 1.08);
                audio.playSfx(this, "kick_whoosh", 0.68, rate);
              }
            }
            f.x = import_phaser9.default.Math.Clamp(
              f.amberKickAnchorX + f.amberKickFacing * step.offsetPx * logicalPerPxX,
              ARENA_LEFT,
              ARENA_RIGHT
            );
            f.stateTimer = Math.max(0, (totalMs - f.amberKickElapsedMs) / 1e3);
          }
        } else {
          f.stateTimer -= dt;
          if (f.stateTimer <= 0) {
            let comboStyle = f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
            if (f.kickComboStep < KICK_HIT_COUNT - 1 && this.roundPhase === "fighting") {
              f.kickComboStep++;
              if (f.activeKickCombo !== null) {
                comboStyle = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
              }
              f.kickStepDuration = comboStyle ? comboStyle.stepDurations[f.kickComboStep] : f.kickComboStep === KICK_HIT_COUNT - 1 ? KICK_FINAL_STEP_DURATION : KICK_STEP_DURATION;
              f.stateTimer = f.kickStepDuration;
              f.kickStepHasHit = false;
              const lungeBase = comboStyle ? Math.round(Math.max(78, f.def.kickLunge) * comboStyle.lungeMult * (f.kickComboStep === 2 ? 1.15 : 0.92)) : f.kickComboStep === KICK_HIT_COUNT - 1 ? 130 : 112;
              f.vx = f.facing * lungeBase;
              const whooshRate = f.kickComboStep === 1 ? import_phaser9.default.Math.FloatBetween(1.08, 1.16) : import_phaser9.default.Math.FloatBetween(0.88, 0.96);
              audio.playSfx(this, "kick_whoosh", 0.65, whooshRate);
              if (comboStyle) {
                this.spawnCyberSparks(f.x + f.facing * 26, f.y - 105, 5, comboStyle.color, f.facing);
              }
            } else {
              f.state = f.y < 0 ? "jump" : "idle";
              if (f.y >= 0) f.vx = 0;
              f.kickComboStep = 0;
              f.activeKickCombo = null;
              f.kickCooldown = comboStyle?.heavyFinisher ? 0.14 : 0.1;
            }
          }
        }
      } else if (f.state === "hit" || f.state === "electrocute") {
        f.stateTimer -= dt;
        if (f.stateTimer <= 0) {
          f.state = f.y < 0 ? "jump" : "idle";
          if (f.y >= 0) f.vx = 0;
        }
      } else if (f.state === "knockdown") {
        f.knockdownTime += dt;
      }
    }
    getFighterHurtbox(f) {
      const fighterScale = this.getFighterScale();
      const standH = 212 * fighterScale / Math.max(0.01, this.unitScale);
      const isCrouching = f.state === "crouch";
      const height = isCrouching ? standH * (f.feintTimer > 0 ? 0.66 : 0.51) : f.weightShift > 0 ? standH * 0.66 : standH;
      return {
        topY: f.y - height,
        bottomY: f.y,
        height
      };
    }
    checkKickHit(attacker, defender) {
      if (attacker.state !== "kick") return;
      if (defender.state === "knockdown") return;
      const comboStyle = attacker.activeKickCombo !== null ? getFighterComboStyle(attacker.def.id, attacker.activeKickCombo, attacker.kickComboStep) : null;
      const isPowerMove = comboStyle === null;
      const isHollyAttacker = isPowerMove && isWinterTwin(attacker.def.id);
      const isIvoryAttacker = isPowerMove && attacker.def.id === IVORY_FIGHTER_ID;
      const isAnkharaAttacker = isPowerMove && isAnkhara(attacker.def.id);
      const isRubyAttacker = isPowerMove && isRuby(attacker.def.id);
      const sigKickAttacker = isPowerMove ? getSignatureKickConfig(attacker.def.id) : null;
      const isAmberAttacker = isPowerMove && isAmber(attacker.def.id);
      let stepIdx = attacker.kickComboStep;
      let atkFacing = attacker.facing;
      if (isAnkharaAttacker) {
        if (attacker.ankharaAttackPhase !== "spin") return;
        if (attacker.ankharaSpinHitConsumed) return;
        if (attacker.ankharaPhaseElapsedMs < 25 || attacker.ankharaPhaseElapsedMs > 135) return;
        stepIdx = Math.min(2, attacker.ankharaSpinCount);
        atkFacing = attacker.ankharaAttackFacing;
      } else if (isHollyAttacker) {
        const { step } = this.getWinterAttackStep(attacker.def.id, attacker.hollyAttackElapsedMs);
        if (step.strikeIndex < 0) return;
        if (attacker.hollyStrikeConsumed[step.strikeIndex]) return;
        stepIdx = step.strikeIndex;
        atkFacing = attacker.hollyAttackFacing;
      } else if (isRubyAttacker) {
        const { step } = this.getRubyKickStep(attacker.rubyKickElapsedMs);
        if (step.strikeIndex < 0) return;
        if (attacker.rubyStrikeConsumed[step.strikeIndex]) return;
        stepIdx = step.strikeIndex;
        atkFacing = attacker.rubyKickFacing;
      } else if (sigKickAttacker) {
        const { step } = getSignatureKickStep(sigKickAttacker, attacker.sigKickElapsedMs);
        if (step.strikeIndex < 0) return;
        if (attacker.sigStrikeConsumed[step.strikeIndex]) return;
        stepIdx = step.strikeIndex;
        atkFacing = attacker.sigKickFacing;
      } else if (isAmberAttacker) {
        const { step } = this.getAmberCartwheelStep(attacker.amberKickElapsedMs);
        if (step.strikeIndex < 0 || step.shoeBoxes.length === 0) return;
        if (attacker.amberStrikeConsumed[step.strikeIndex]) return;
        stepIdx = step.strikeIndex;
        atkFacing = attacker.amberKickFacing;
      } else {
        if (attacker.kickStepHasHit) return;
        const stepDur = Math.max(0.01, attacker.kickStepDuration);
        const elapsed = stepDur - attacker.stateTimer;
        const progress = elapsed / stepDur;
        if (progress < 0.3 || progress > 0.8) return;
      }
      const fighterScale = this.getFighterScale();
      const charHLogical = 212 * fighterScale / Math.max(0.01, this.unitScale);
      const hurtbox = this.getFighterHurtbox(defender);
      if (isAmberAttacker) {
        const { step } = this.getAmberCartwheelStep(attacker.amberKickElapsedMs);
        const logicalPerPxX = this.getAmberLogicalPerPxX();
        const logicalPerPxY = this.getAmberLogicalPerPxY();
        const effectiveAnchorX = attacker.x - atkFacing * step.offsetPx * logicalPerPxX;
        const defHalfW = this.getFighterPushHalfWidth(defender);
        const defLeft = defender.x - defHalfW;
        const defRight = defender.x + defHalfW;
        let anyHorizontalOverlap = false;
        let anyFullOverlap = false;
        let allOverlapsAboveCrouch = true;
        for (const box of step.shoeBoxes) {
          const boxLeft = atkFacing === 1 ? effectiveAnchorX + (box.x0 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX : effectiveAnchorX - (box.x1 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX;
          const boxRight = atkFacing === 1 ? effectiveAnchorX + (box.x1 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX : effectiveAnchorX - (box.x0 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX;
          const boxTop = -(AMBER_CARTWHEEL_FLOOR_Y - box.y0) * logicalPerPxY;
          const boxBottom = -(AMBER_CARTWHEEL_FLOOR_Y - box.y1) * logicalPerPxY;
          if (boxRight >= defLeft && boxLeft <= defRight) {
            anyHorizontalOverlap = true;
            if (hurtbox.bottomY >= boxTop && hurtbox.topY <= boxBottom) {
              anyFullOverlap = true;
              allOverlapsAboveCrouch = false;
              break;
            }
            if (hurtbox.topY <= boxBottom) {
              allOverlapsAboveCrouch = false;
            }
          }
        }
        if (!anyHorizontalOverlap) return;
        if (!anyFullOverlap) {
          if ((defender.state === "crouch" || defender.weightShift > 0) && allOverlapsAboveCrouch) {
            defender.counterWindow = 0.34;
            attacker.amberStrikeConsumed[stepIdx] = true;
            attacker.kickComboStep = stepIdx;
            if (stepIdx === 0) {
              audio.playSfx(this, "kick_whoosh", 0.45, 1.25);
              this.spawnPopup(defender.x, defender.y - charHLogical * 0.68, "DUCK!", "#38bdf8", 1.05);
            }
          }
          return;
        }
      } else {
        const attackReach = comboStyle ? KICK_REACH + comboStyle.reachBonus : isHollyAttacker || isAnkharaAttacker ? IVORY_SPIN_KICK_REACH : isRubyAttacker ? RUBY_KICK_REACH : sigKickAttacker ? sigKickAttacker.reach : KICK_REACH;
        const dx = (defender.x - attacker.x) * atkFacing;
        if (dx < 8 || dx > attackReach) return;
        let kickTopY;
        let kickBottomY;
        if (comboStyle) {
          if (comboStyle.lowSweep) {
            kickTopY = attacker.y - charHLogical * 0.58;
            kickBottomY = attacker.y + 8;
          } else {
            kickTopY = attacker.y - charHLogical * 1.02;
            kickBottomY = attacker.y - charHLogical * 0.52;
          }
        } else if (isHollyAttacker) {
          const footY = attacker.y - charHLogical * 0.5;
          kickTopY = footY - 48;
          kickBottomY = footY + 38;
        } else if (isAnkharaAttacker) {
          const footY = attacker.y - charHLogical * 0.62;
          kickTopY = footY - 52;
          kickBottomY = footY + 46;
        } else if (isRubyAttacker) {
          kickTopY = attacker.y - charHLogical * 1.12;
          kickBottomY = attacker.y - charHLogical * 0.68;
        } else if (sigKickAttacker) {
          kickTopY = attacker.y - charHLogical * sigKickAttacker.hitboxTopFrac;
          kickBottomY = attacker.y - charHLogical * sigKickAttacker.hitboxBottomFrac;
        } else {
          kickTopY = attacker.y - charHLogical * 0.96;
          kickBottomY = attacker.y - charHLogical * 0.69;
        }
        if ((defender.state === "crouch" || defender.weightShift > 0) && hurtbox.topY > kickBottomY) {
          defender.counterWindow = 0.34;
          if (isAnkharaAttacker) {
            attacker.ankharaSpinHitConsumed = true;
          } else if (isHollyAttacker) {
            attacker.hollyStrikeConsumed[stepIdx] = true;
            attacker.kickComboStep = stepIdx;
          } else if (isRubyAttacker) {
            attacker.rubyStrikeConsumed[stepIdx] = true;
            attacker.kickComboStep = stepIdx;
          } else if (sigKickAttacker) {
            attacker.sigStrikeConsumed[stepIdx] = true;
            attacker.kickComboStep = stepIdx;
          } else {
            attacker.kickStepHasHit = true;
          }
          if (stepIdx === 0) {
            audio.playSfx(this, "kick_whoosh", 0.45, 1.25);
            this.spawnPopup(defender.x, defender.y - charHLogical * 0.68, "DUCK!", "#38bdf8", 1.05);
          }
          return;
        }
        const overlapsVertically = hurtbox.bottomY >= kickTopY && hurtbox.topY <= kickBottomY;
        if (!overlapsVertically) return;
      }
      if (isAnkharaAttacker) {
        attacker.ankharaSpinHitConsumed = true;
      } else if (isHollyAttacker) {
        attacker.hollyStrikeConsumed[stepIdx] = true;
        attacker.kickComboStep = stepIdx;
      } else if (isRubyAttacker) {
        attacker.rubyStrikeConsumed[stepIdx] = true;
        attacker.kickComboStep = stepIdx;
      } else if (sigKickAttacker) {
        attacker.sigStrikeConsumed[stepIdx] = true;
        attacker.kickComboStep = stepIdx;
      } else if (isAmberAttacker) {
        attacker.amberStrikeConsumed[stepIdx] = true;
        attacker.kickComboStep = stepIdx;
      } else {
        attacker.kickStepHasHit = true;
      }
      if (defender.state === "evade") {
        defender.counterWindow = 0.34;
        audio.playSfx(this, "kick_whoosh", 0.55, 1.38);
        this.spawnCyberSparks(defender.x, defender.y - charHLogical * 0.55, 8, 3718648, defender.evadeDir);
        this.spawnPopup(defender.x, defender.y - charHLogical * 0.96, "COUNTER!", "#67e8f9", 1.12);
        this.triggerStoryCallout(defender, "evade");
        return;
      }
      const isFinalKick = isAnkharaAttacker ? !attacker.ankharaChainQueued && attacker.ankharaSpinCount >= 2 : isAmberAttacker ? stepIdx === KICK_HIT_COUNT - 1 && !attacker.amberChainQueued : isHollyAttacker && !isIvoryAttacker ? stepIdx === HOLLY_SPIN_HIT_COUNT - 1 : stepIdx === KICK_HIT_COUNT - 1;
      defender.counterWindow = defender.feintTimer = 0;
      attacker.kickHitsLanded++;
      const hitNum = attacker.kickHitsLanded;
      const hitDamage = comboStyle ? comboStyle.stepDamages[Math.min(2, Math.max(0, stepIdx))] ?? 4 : isIvoryAttacker ? IVORY_SPIN_HIT_DAMAGES[Math.min(2, Math.max(0, stepIdx))] : isHollyAttacker ? HOLLY_KICK_HIT_DAMAGE : KICK_HIT_DAMAGE;
      defender.hp = Math.max(0, Math.round((defender.hp - hitDamage) * 100) / 100);
      attacker.kickComboDamage = Math.round((attacker.kickComboDamage + hitDamage) * 10) / 10;
      if (attacker.isPlayer) this.run.totalKicksLanded++;
      if (defender.hp > 0 && (isFinalKick || hitNum === 3)) {
        if (Math.random() < 0.55) {
          this.triggerStoryCallout(attacker, "hit_landed");
        } else {
          this.triggerStoryCallout(defender, "hit_taken");
        }
      }
      audio.playKungFuKick(this, hitNum);
      const heavyHit = !!comboStyle?.heavyFinisher && isFinalKick;
      this.hitStopTimer = heavyHit ? 0.072 : isFinalKick || hitNum >= 3 ? 0.058 : 0.028;
      this.cameras.main.shake(
        heavyHit ? 155 : isFinalKick ? 130 : 75,
        heavyHit ? 0.01 : isFinalKick ? 8e-3 : 45e-4
      );
      defender.flashTimer = heavyHit ? 0.16 : isFinalKick ? 0.14 : 0.09;
      const burstColor = comboStyle ? comboStyle.color : isAnkharaAttacker ? hitNum >= 3 ? 3003583 : 16436245 : hitNum > 3 ? 8246268 : hitNum >= 3 ? 16486972 : 16707722;
      const burstScale = hitNum > 3 ? 1.38 : hitNum >= 3 ? 1.28 : hitNum === 2 ? 1.02 : 0.86;
      {
        this.drawImpactBurst(
          import_phaser9.default.Math.Linear(attacker.x, defender.x, 0.74),
          defender.y - charHLogical * (0.8 + stepIdx * 0.03),
          burstColor,
          burstScale
        );
      }
      this.spawnBloodSpitAndSplatter(attacker, defender, hitNum);
      const popupX = defender.x + (hitNum % 3 === 1 ? -atkFacing * 18 : hitNum % 3 === 2 ? atkFacing * 18 : 0);
      const popupY = defender.y - charHLogical * (0.9 + Math.min(3, (hitNum - 1) % 4) * 0.11);
      const dmgLabel = Number.isInteger(hitDamage) ? `${hitDamage}%` : `${hitDamage.toFixed(1)}%`;
      const totalDmg = attacker.kickComboDamage;
      const totalDmgLabel = Number.isInteger(totalDmg) ? `${totalDmg}%` : `${totalDmg.toFixed(1)}%`;
      const moveTitle = comboStyle ? `${comboStyle.name}!` : attacker.def.kickName;
      if (hitNum === 1) {
        this.spawnPopup(popupX, popupY, `POW! -${dmgLabel}`, comboStyle ? comboStyle.hex : "#fde047", 0.98);
      } else if (hitNum === 2) {
        this.spawnPopup(popupX, popupY, `2 HIT! CRACK!`, comboStyle ? comboStyle.hex : "#fb923c", 1.06);
      } else if (hitNum === 3) {
        this.spawnPopup(popupX, popupY, `3 HIT! ${moveTitle} -${totalDmgLabel}`, "#fde047", 1.18);
      } else {
        const comboTag = isAnkharaAttacker ? "RODA COMBO!" : isAmberAttacker ? "CARTWHEEL COMBO!" : "ANGOLA COMBO!";
        const label = hitNum % 3 === 0 ? `${hitNum} HIT! ${moveTitle} -${totalDmgLabel}` : `${hitNum} HIT! ${comboTag} -${totalDmgLabel}`;
        const scale = Math.min(1.38, 1.2 + (hitNum - 3) * 0.04);
        this.spawnPopup(
          popupX,
          popupY,
          label,
          hitNum % 3 === 0 ? isAnkharaAttacker ? "#2dd4bf" : isAmberAttacker ? "#fb923c" : "#7dd3fc" : "#fde047",
          scale
        );
      }
      if (defender.hp <= 0) {
        this.triggerKnockdown(defender, atkFacing);
        this.handleRoundKO(attacker.isPlayer);
      } else {
        defender.state = "hit";
        defender.activeKickCombo = null;
        defender.ankharaHitVariant = (defender.ankharaHitVariant + 1) % 2;
        defender.kickComboStep = 0;
        defender.ivoryChainQueued = false;
        defender.ivoryComboWindowTimer = 0;
        defender.ankharaChainQueued = false;
        defender.amberChainQueued = false;
        defender.amberComboWindowTimer = 0;
        if (heavyHit) {
          defender.stateTimer = 0.38;
          defender.hollyHitDuration = 0.38;
          defender.vx = atkFacing * 440;
        } else if (isHollyAttacker) {
          defender.stateTimer = isIvoryAttacker ? 0.56 : 0.44;
          defender.hollyHitDuration = defender.stateTimer;
          defender.vx = atkFacing * (isFinalKick ? 160 : 48);
        } else if (isAnkharaAttacker) {
          defender.stateTimer = 0.36;
          defender.hollyHitDuration = 0.36;
          defender.vx = atkFacing * (isFinalKick ? 200 : 38);
        } else if (isAmberAttacker) {
          if (stepIdx < KICK_HIT_COUNT - 1) {
            defender.stateTimer = 0.34;
            defender.hollyHitDuration = 0.34;
            defender.vx = atkFacing * 40;
          } else {
            defender.stateTimer = attacker.amberChainQueued ? 0.56 : 0.36;
            defender.hollyHitDuration = defender.stateTimer;
            defender.vx = atkFacing * (attacker.amberChainQueued ? 120 : 240);
          }
        } else if (isFinalKick) {
          defender.stateTimer = 0.34;
          defender.hollyHitDuration = 0.34;
          defender.vx = atkFacing * 340;
        } else {
          defender.stateTimer = 0.32;
          defender.hollyHitDuration = 0.32;
          defender.vx = atkFacing * 42;
          if (!isHollyAttacker) {
            attacker.vx = atkFacing * 68;
          }
        }
      }
    }
    spawnIceShards(target, count, isShatter) {
      const sx = this.toScreenX(target.x);
      const sy = this.toScreenY(target.y);
      const charHPx = 212 * this.getFighterScale();
      const u = Math.max(0.55, this.unitScale);
      const palette = [14742270, 8246268, 3718648, 16777215];
      for (let i = 0; i < count; i++) {
        if (this.iceShards.length >= 90) {
          this.iceShards.shift();
        }
        const ang = isShatter ? import_phaser9.default.Math.FloatBetween(-Math.PI, 0) : import_phaser9.default.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
        const spd = (isShatter ? import_phaser9.default.Math.FloatBetween(130, 320) : import_phaser9.default.Math.FloatBetween(70, 170)) * u;
        this.iceShards.push({
          x: sx + import_phaser9.default.Math.FloatBetween(-42, 42) * u,
          y: sy - import_phaser9.default.Math.FloatBetween(0.15, 0.92) * charHPx,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (isShatter ? 80 : 30) * u,
          size: import_phaser9.default.Math.FloatBetween(isShatter ? 7 : 5, isShatter ? 16 : 11) * u,
          angle: import_phaser9.default.Math.FloatBetween(0, Math.PI * 2),
          vAngle: import_phaser9.default.Math.FloatBetween(-9, 9),
          life: isShatter ? import_phaser9.default.Math.FloatBetween(0.38, 0.62) : import_phaser9.default.Math.FloatBetween(0.24, 0.42),
          maxLife: isShatter ? 0.62 : 0.42,
          color: palette[i % palette.length]
        });
      }
    }
    spawnBloodSpitAndSplatter(attacker, defender, hitNumber = 1) {
      if (!this.textures.exists("blood_splatter")) return;
      this.ensureBloodAnimations();
      const fighterScale = this.getFighterScale();
      const charHPx = 212 * fighterScale;
      const defSx = this.toScreenX(defender.x);
      const defSy = this.toScreenY(defender.y);
      const hitSx = this.toScreenX(import_phaser9.default.Math.Linear(attacker.x, defender.x, 0.74));
      const dir = isWinterTwin(attacker.def.id) ? attacker.hollyAttackFacing : attacker.facing;
      const scaleBoost = hitNumber >= 3 ? 1.18 : hitNumber === 2 ? 1 : 0.86;
      const heightBias = hitNumber >= 3 ? 0.86 : hitNumber === 2 ? 0.83 : 0.8;
      if (!isWinterTwin(defender.def.id)) {
        const spit = this.add.sprite(defSx + dir * 24 * fighterScale, defSy - charHPx * 0.82, "blood_splatter", 0).setOrigin(0.25, 0.5).setDepth(34).setScale(fighterScale * 0.62 * scaleBoost).setFlipX(dir === -1).setAngle(dir * import_phaser9.default.Math.FloatBetween(-12, 10));
        spit.play("blood_spit");
        this.tweens.add({
          targets: spit,
          x: spit.x + dir * (48 + hitNumber * 12) * fighterScale,
          y: spit.y + (14 + hitNumber * 4) * fighterScale,
          duration: 260,
          ease: "Cubic.Out"
        });
        spit.once(import_phaser9.default.Animations.Events.ANIMATION_COMPLETE, () => {
          if (spit && spit.active) spit.destroy();
        });
      }
      const burst = this.add.sprite(hitSx + dir * 10 * fighterScale, defSy - charHPx * heightBias, "blood_splatter", 4).setOrigin(0.5, 0.5).setDepth(33).setScale(fighterScale * 0.58 * scaleBoost).setAngle(import_phaser9.default.Math.Between(-30, 30));
      burst.play("blood_burst");
      burst.once(import_phaser9.default.Animations.Events.ANIMATION_COMPLETE, () => {
        if (burst && burst.active) burst.destroy();
      });
    }
    triggerKnockdown(f, launchDir) {
      f.state = "knockdown";
      f.stateTimer = 2;
      f.knockdownTime = 0;
      f.vx = launchDir * 350;
      f.vy = -320;
      f.y = -2;
      audio.playSfx(this, "ko_gong", 0.75);
    }
    updateElectricalHazard(dt) {
      const hz = this.hazard;
      hz.timer -= dt;
      if (hz.phase === "idle" && hz.timer <= 0) {
        hz.phase = "telegraph";
        hz.timer = 1.15;
        hz.x = import_phaser9.default.Math.Between(300, 980);
        hz.hitPlayer = false;
        hz.hitEnemy = false;
      } else if (hz.phase === "telegraph" && hz.timer <= 0) {
        hz.phase = "active";
        hz.timer = 0.95;
        audio.playSfx(this, "electric_zap", 0.65);
      } else if (hz.phase === "active") {
        for (const f of [this.p1, this.p2]) {
          const alreadyHit = f.isPlayer ? hz.hitPlayer : hz.hitEnemy;
          if (alreadyHit || f.state === "knockdown" || f.state === "electrocute" || f.state === "evade") continue;
          if (Math.abs(f.x - hz.x) < hz.halfWidth && f.y > -78) {
            if (f.isPlayer) hz.hitPlayer = true;
            else hz.hitEnemy = true;
            this.triggerElectrocution(f);
          }
        }
        if (hz.timer <= 0) {
          hz.phase = "idle";
          hz.timer = this.stageDef.hazardIntervalMs / 1e3 * import_phaser9.default.Math.FloatBetween(0.85, 1.15);
        }
      }
    }
    triggerElectrocution(f, popupLabel = "ZAP! -10%") {
      f.state = "electrocute";
      f.activeKickCombo = null;
      f.stateTimer = 0.76;
      f.kickComboStep = 0;
      f.ivoryChainQueued = false;
      f.ivoryComboWindowTimer = 0;
      f.ankharaChainQueued = false;
      f.vx = 0;
      f.hp = Math.max(0, f.hp - HAZARD_DAMAGE);
      audio.playSfx(this, "electric_zap", 0.85, 1.12);
      this.cameras.main.shake(110, 5e-3);
      this.spawnPopup(f.x, f.y - 235, popupLabel, "#38bdf8", 1.12);
      if (f.hp <= 0) {
        this.triggerKnockdown(f, -f.facing);
        this.handleRoundKO(!f.isPlayer);
      }
    }
    handleRoundKO(playerWonRound) {
      if (this.roundPhase === "round_end") return;
      this.stopDialogue();
      this.roundPhase = "round_end";
      this.roundWinnerIsPlayer = playerWonRound;
      const winner = playerWonRound ? this.p1 : this.p2;
      if (winner.def.id === IVORY_FIGHTER_ID && winner.state !== "knockdown") {
        winner.state = "idle";
        winner.y = 0;
        winner.vx = 0;
        winner.vy = 0;
        winner.kickComboStep = 0;
      }
      let seriesConcluded = false;
      if (playerWonRound) {
        this.p1RoundsWon++;
        if (this.p1RoundsWon >= this.roundsToWin) {
          seriesConcluded = true;
          this.run.wins++;
          this.showBanner("VICTORY!", "#fde047", 1.45);
        } else {
          this.showBanner(`ROUND ${this.currentRound} WON!`, "#86efac", 1.05);
        }
      } else {
        this.p2RoundsWon++;
        if (this.p2RoundsWon >= this.roundsToWin) {
          seriesConcluded = true;
          this.run.losses++;
          this.showBanner(this.run.fightIndex + 1 === this.totalFights ? "DEFEATED!" : "DEFEATED \u2022 NEXT HALL!", "#f87171", 1.45);
        } else {
          this.showBanner(`ROUND ${this.currentRound} LOST`, "#fca5a5", 1.05);
        }
      }
      this.voiceWaitElapsed = 0;
      this.pendingWinVoice = null;
      if (seriesConcluded) {
        const winnerDef = playerWonRound ? this.p1Def : this.p2Def;
        const winVoiceKey = `skull_win_${String(winnerDef.id).padStart(2, "0")}`;
        const baseWait = 2.5;
        const winLine = getSkullWinLine(winnerDef.id, winnerDef.name);
        if (audio.isAnyVoicePlaying()) {
          this.pendingWinVoice = { line: winLine, minWait: baseWait, voiceKey: winVoiceKey };
          this.roundEndTimer = 0.25;
        } else {
          const talkDur = this.triggerSkullAnnouncement(winLine, baseWait, winVoiceKey);
          this.roundEndTimer = Math.max(baseWait, talkDur);
        }
      } else {
        this.roundEndTimer = 1.45;
      }
      const loser = playerWonRound ? this.p2 : this.p1;
      const postLines = getStoryPostMatchLines(
        this.p1Def.id,
        this.p2Def.id,
        playerWonRound,
        this.run.fightIndex + this.currentRound
      );
      winner.commentTxt.setText(postLines.winnerLine);
      winner.commentDelay = 0;
      winner.commentTimer = seriesConcluded ? 4.4 : 1.5;
      if (seriesConcluded) {
        loser.commentTxt.setText(postLines.loserLine);
        loser.commentDelay = 0.25;
        loser.commentTimer = 3.2;
      }
      this.refreshHudBars();
    }
    advanceAfterRound() {
      if (this.p1RoundsWon >= this.roundsToWin || this.p2RoundsWon >= this.roundsToWin) {
        const nextFight = this.run.fightIndex + 1;
        if (nextFight >= this.totalFights) {
          this.scene.start("EndingComicScene", {
            run: {
              ...this.run,
              fightIndex: this.totalFights,
              finalChallengerId: this.p2Def.id
            }
          });
          return;
        }
        this.scene.start("FightScene", {
          run: { ...this.run, fightIndex: nextFight }
        });
        return;
      }
      this.currentRound++;
      this.resetRoundEntities();
      this.roundWinnerIsPlayer = null;
      this.roundPhase = "fighting";
      this.showBanner(`ROUND ${this.currentRound} \u2022 FIGHT!`, "#fde047", 1);
    }
    resetRoundEntities() {
      this.openingTime = 0.9;
      this.gingaClock = 0;
      this.cyberSparks = [];
      const resetOne = (f, startX, facing) => {
        f.x = startX;
        f.y = 0;
        f.vx = 0;
        f.vy = 0;
        f.actualVx = 0;
        f.facing = facing;
        f.hp = 100;
        f.displayHp = 100;
        f.state = "idle";
        f.stateTimer = 0;
        f.walkCycle = 0;
        f.lastWalkStepInt = 0;
        f.kickComboStep = 0;
        f.kickStepDuration = KICK_STEP_DURATION;
        f.kickStepHasHit = false;
        f.kickHitsLanded = 0;
        f.kickComboDamage = 0;
        f.kickCooldown = 0;
        f.feintTimer = f.feintCooldown = f.counterWindow = f.weightShift = 0;
        f.role = false;
        f.activeKickCombo = null;
        f.flashTimer = 0;
        f.knockdownTime = 0;
        f.hollyAttackElapsedMs = 0;
        f.hollyAttackFacing = facing;
        f.hollyStrikeConsumed = [false, false, false];
        f.hollyLastStepIdx = -1;
        f.hollyCrouchLevel = 0;
        f.hollyLandTimer = 0;
        f.hollyHitDuration = 0.3;
        f.ivoryChainQueued = false;
        f.ivoryChainCount = 0;
        f.ivoryComboWindowTimer = 0;
        f.ankharaAttackPhase = "launch";
        f.ankharaPhaseElapsedMs = 0;
        f.ankharaAttackFacing = facing;
        f.ankharaSpinCount = 0;
        f.ankharaSpinHitConsumed = false;
        f.ankharaChainQueued = false;
        f.ankharaHitVariant = 0;
        f.ankharaCrouchLevel = 0;
        f.rubyKickElapsedMs = 0;
        f.rubyKickFacing = facing;
        f.rubyStrikeConsumed = [false, false, false];
        f.rubyLastStepIdx = -1;
        f.amberKickElapsedMs = 0;
        f.amberKickFacing = facing;
        f.amberKickAnchorX = startX;
        f.amberStrikeConsumed = [false, false, false];
        f.amberLastStepIdx = -1;
        f.amberChainQueued = false;
        f.amberComboWindowTimer = 0;
        f.hollyBreathSprite?.setVisible(false);
        f.hollySnowSprite?.setVisible(false);
        f.sprite.setVisible(true).setTexture(f.def.key, 0).clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY).setAngle(0);
      };
      resetOne(this.p1, P1_START_X, 1);
      resetOne(this.p2, P2_START_X, -1);
      this.iceShards = [];
      this.rubyGlitter = [];
      this.iceOverlayGfx?.clear();
      this.hazard.phase = "idle";
      this.hazard.timer = this.stageDef.hazardIntervalMs * 0.7 / 1e3;
    }
    getFighterScale() {
      const targetCharH = this.viewH * 0.47;
      return Math.min(targetCharH / 212, this.viewW * 0.34 / 140);
    }
    syncHollySprite(f, sx, sy, baseSpriteScale, charHPx) {
      const hollyScale = baseSpriteScale * HOLLY_SCALE_FACTOR;
      const prefix = getWinterAtlasPrefix(f.def.id);
      const turnKey = `${prefix}_turn`;
      const kickKey = `${prefix}_kick`;
      const fwdKey = `${prefix}_forward`;
      const backKey = `${prefix}_backward`;
      const crouchKey = `${prefix}_crouch`;
      const hitKey = `${prefix}_hit`;
      let texKey = f.def.key;
      let frame = 0;
      let flipX = f.facing === -1;
      let angle = 0;
      let offsetX = 0;
      let offsetY = 0;
      f.hollyBreathSprite?.setVisible(false);
      f.hollySnowSprite?.setVisible(false);
      const hasTex = (k) => this.textures.exists(k);
      const isIvoryVictory = this.roundPhase === "round_end" && f.def.id === IVORY_FIGHTER_ID && this.roundWinnerIsPlayer === f.isPlayer && f.state !== "knockdown" && f.state !== "hit" && f.state !== "electrocute" && hasTex("ivory_victory");
      if (isIvoryVictory) {
        texKey = "ivory_victory";
        frame = Math.floor(this.time.now / 210) % 4;
        flipX = f.facing === -1;
      } else if (f.state === "evade") {
        texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
        frame = 2;
        angle = f.evadeDir * 12;
      } else if (f.state === "kick" && f.activeKickCombo !== null) {
        const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
        const stepDur = Math.max(0.01, f.kickStepDuration);
        const prog = import_phaser9.default.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
        const spinA = `${prefix}_spin_a`;
        const useSpin = style.index >= 2 && hasTex(spinA);
        texKey = useSpin ? spinA : hasTex(kickKey) ? kickKey : f.def.key;
        frame = Math.min(3, Math.floor(prog * 4));
        flipX = useSpin ? f.facing === -1 : f.facing === 1;
        const arc = Math.sin(prog * Math.PI);
        offsetX = f.facing * 18 * arc * this.unitScale;
        offsetY = -style.liftPx * 0.45 * arc * this.unitScale;
      } else if (f.state === "kick") {
        const { step } = this.getWinterAttackStep(f.def.id, f.hollyAttackElapsedMs);
        const resolvedAtlas = step.atlas === "holly_turn" ? turnKey : step.atlas === "holly_kick" ? kickKey : step.atlas === "fighter_09" ? f.def.key : step.atlas;
        texKey = hasTex(resolvedAtlas) ? resolvedAtlas : f.def.key;
        frame = step.frame;
        flipX = step.invertFlip ? f.hollyAttackFacing === 1 : f.hollyAttackFacing === -1;
        if (step.strikeIndex >= 0) {
          offsetX = f.hollyAttackFacing * 18 * this.unitScale;
        }
      } else if (f.state === "walk_fwd") {
        if (Math.abs(f.actualVx) < 12) {
          texKey = f.def.key;
          frame = Math.floor(this.time.now / 180) % 4;
        } else {
          texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
          frame = Math.floor(f.walkCycle * 0.5) % 4;
          if (f.hollySnowSprite && hasTex("holly_snow")) {
            const snowFrame = Math.floor(f.walkCycle * 0.5) % 4;
            const moveDir = f.actualVx >= 0 ? 1 : -1;
            f.hollySnowSprite.setTexture("holly_snow", snowFrame).setOrigin(0.5, 0.78).setFlipX(moveDir === -1).setScale(hollyScale * 0.72).setAlpha(0.86).setPosition(sx - moveDir * 44 * this.unitScale, this.floorScreenY + 2 * this.unitScale).setVisible(true);
          }
        }
      } else if (f.state === "walk_back") {
        if (Math.abs(f.actualVx) < 12) {
          texKey = f.def.key;
          frame = Math.floor(this.time.now / 180) % 4;
        } else {
          texKey = hasTex(backKey) ? backKey : f.def.key;
          frame = Math.floor(f.walkCycle * 0.5) % 4;
          if (f.hollySnowSprite && hasTex("holly_snow")) {
            const snowFrame = Math.floor(f.walkCycle * 0.5) % 4;
            const moveDir = f.actualVx >= 0 ? 1 : -1;
            f.hollySnowSprite.setTexture("holly_snow", snowFrame).setOrigin(0.5, 0.78).setFlipX(moveDir === -1).setScale(hollyScale * 0.72).setAlpha(0.86).setPosition(sx - moveDir * 44 * this.unitScale, this.floorScreenY + 2 * this.unitScale).setVisible(true);
          }
        }
      } else if (f.state === "crouch") {
        texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
        frame = Math.min(3, Math.floor(f.hollyCrouchLevel));
      } else if (f.state === "jump") {
        const arcProg = import_phaser9.default.Math.Clamp((f.vy - JUMP_VEL) / (-2 * JUMP_VEL), 0, 0.999);
        const jumpPhase = [0, 1, 2, 1, 3][Math.min(4, Math.floor(arcProg * 5))];
        if (jumpPhase === 0) {
          texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
          frame = 1;
        } else if (jumpPhase === 1) {
          texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
          frame = 0;
        } else if (jumpPhase === 2) {
          texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
          frame = 1;
        } else {
          texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
          frame = 2;
        }
      } else if (f.state === "hit") {
        texKey = hasTex(hitKey) ? hitKey : f.def.key;
        const dur = Math.max(0.05, f.hollyHitDuration);
        const prog = import_phaser9.default.Math.Clamp((dur - f.stateTimer) / dur, 0, 0.999);
        frame = Math.min(3, Math.floor(prog * 4));
        if (f.stateTimer > dur * 0.5) {
          offsetX = -f.facing * 6 * this.unitScale;
        }
      } else if (f.state === "electrocute") {
        const xrayKey = `${prefix}_xray`;
        const strobe = Math.floor(this.time.now / 55) % 2;
        if (hasTex(xrayKey)) {
          texKey = xrayKey;
          frame = strobe;
        } else {
          texKey = hasTex(hitKey) ? hitKey : f.def.key;
          frame = strobe === 0 ? 1 : 2;
        }
        offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
      } else if (f.state === "knockdown") {
        const fallKey = `${prefix}_fall`;
        if (hasTex(fallKey)) {
          texKey = fallKey;
          angle = 0;
          offsetY = 0;
          if (f.knockdownTime < 0.15) {
            frame = 0;
          } else if (f.knockdownTime < 0.31) {
            frame = 1;
          } else if (f.knockdownTime < 0.52) {
            frame = 2;
          } else {
            frame = 3;
          }
        } else {
          texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
          frame = 3;
          angle = 0;
        }
      } else {
        if (f.hollyLandTimer > 0 && hasTex(crouchKey)) {
          texKey = crouchKey;
          frame = f.hollyLandTimer > 0.06 ? 2 : 1;
        } else if (f.hollyCrouchLevel > 0.15 && hasTex(crouchKey)) {
          texKey = crouchKey;
          frame = Math.min(2, Math.floor(f.hollyCrouchLevel));
        } else {
          texKey = f.def.key;
          frame = Math.floor(this.time.now / 180) % 4;
          if (f.hollyBreathSprite && hasTex("holly_breath")) {
            const breathCycle = (this.time.now + (f.isPlayer ? 0 : 900)) % 2400 / 1e3;
            if (breathCycle < 1.35) {
              const bFrame = Math.min(3, Math.floor(breathCycle / 1.35 * 4));
              const bAlpha = breathCycle < 0.2 ? breathCycle / 0.2 : breathCycle > 1 ? (1.35 - breathCycle) / 0.35 : 0.82;
              f.hollyBreathSprite.setTexture("holly_breath", bFrame).setOrigin(f.facing === 1 ? 0.18 : 0.82, 0.52).setFlipX(f.facing === -1).setScale(hollyScale * 0.42).setAlpha(import_phaser9.default.Math.Clamp(bAlpha, 0, 0.85)).setPosition(
                sx + f.facing * 18 * this.unitScale,
                sy - charHPx * 0.83
              ).setVisible(true);
            }
          }
        }
      }
      if (f.sprite.texture.key !== texKey) {
        f.sprite.setTexture(texKey, frame);
      } else {
        f.sprite.setFrame(frame);
      }
      f.sprite.setOrigin(HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y).setFlipX(flipX).setScale(hollyScale, hollyScale).setAngle(angle).setPosition(sx + offsetX, sy + offsetY);
      if (f.state === "electrocute") {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else if (f.flashTimer > 0) {
        f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      }
    }
    syncAnkharaSprite(f, sx, sy, baseSpriteScale) {
      const ankharaScale = baseSpriteScale * ANKHARA_SCALE_FACTOR;
      const hasTex = (k) => this.textures.exists(k);
      let texKey = f.def.key;
      let frame = 0;
      let flipX = f.facing === -1;
      let angle = 0;
      let offsetX = 0;
      let offsetY = 0;
      let scaleYMult = 1;
      if ((f.state === "walk_fwd" || f.state === "walk_back") && Math.abs(f.actualVx) >= 12) {
        const walkAnimKey = f.state === "walk_fwd" ? "ankhara_walk_fwd" : "ankhara_walk_back";
        const metaKey = `${walkAnimKey}__anims`;
        const meta = this.cache.json.get(metaKey);
        if (!this.anims.exists(walkAnimKey) && meta) {
          this.anims.fromJSON(meta);
        }
        if (this.anims.exists(walkAnimKey)) {
          const originX = meta?.origin?.[0] ?? 0.5;
          const originY = meta?.origin?.[1] ?? 0.9922;
          const cycleSeconds = meta?.cycleSeconds ?? (f.state === "walk_fwd" ? 1.4 : 1.1);
          const strideHeights = meta?.strideHeights ?? 0.72;
          const onScreenHeight = 212 * baseSpriteScale;
          const speedPx = Math.abs(f.actualVx) * (this.viewW / ARENA_W);
          const gaitRate = import_phaser9.default.Math.Clamp(
            speedPx * cycleSeconds / (strideHeights * Math.max(1, onScreenHeight)),
            0.55,
            2.2
          );
          if (f.sprite.anims.currentAnim?.key !== walkAnimKey || !f.sprite.anims.isPlaying) {
            f.sprite.play(walkAnimKey, true);
          }
          f.sprite.anims.timeScale = gaitRate;
          const walkScale = ankharaScale * 0.91;
          f.sprite.setOrigin(originX, originY).setFlipX(flipX).setScale(walkScale, walkScale).setAngle(0).setPosition(sx, sy);
          if (f.flashTimer > 0) {
            f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          } else {
            f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          }
          return;
        }
      }
      if (f.sprite.anims.isPlaying) {
        f.sprite.anims.stop();
      }
      f.sprite.anims.timeScale = 1;
      if (f.state === "evade") {
        texKey = hasTex("ankhara_move") ? "ankhara_move" : f.def.key;
        frame = 2;
        angle = f.evadeDir * 14;
      } else if (f.state === "kick" && f.activeKickCombo !== null) {
        const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
        const stepDur = Math.max(0.01, f.kickStepDuration);
        const prog = import_phaser9.default.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
        texKey = hasTex("ankhara_kick") ? "ankhara_kick" : f.def.key;
        frame = (f.kickComboStep + Math.floor(prog * 4)) % 4;
        const arc = Math.sin(prog * Math.PI);
        offsetX = f.facing * 20 * arc * this.unitScale;
        offsetY = -style.liftPx * 0.5 * arc * this.unitScale;
      } else if (f.state === "kick") {
        flipX = f.ankharaAttackFacing === -1;
        if (f.ankharaAttackPhase === "launch") {
          texKey = hasTex("ankhara_move") ? "ankhara_move" : f.def.key;
          const p = import_phaser9.default.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAUNCH_MS, 0, 0.999);
          frame = p < 0.3 ? 0 : p < 0.65 ? 1 : 3;
        } else if (f.ankharaAttackPhase === "spin") {
          texKey = hasTex("ankhara_kick") ? "ankhara_kick" : f.def.key;
          const p = import_phaser9.default.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_SPIN_MS, 0, 0.999);
          frame = Math.min(3, Math.floor(p * 4));
        } else {
          texKey = hasTex("ankhara_move") ? "ankhara_move" : f.def.key;
          frame = 2;
        }
      } else if (f.state === "walk_fwd") {
        if (Math.abs(f.actualVx) < 12) {
          texKey = f.def.key;
          frame = 0;
        } else {
          const step = Math.floor(f.walkCycle * 0.5) % 4;
          if (step === 1 || step === 3) {
            texKey = hasTex("ankhara_move") ? "ankhara_move" : f.def.key;
            frame = 0;
          } else {
            texKey = f.def.key;
            frame = step === 0 ? 0 : 1;
          }
        }
      } else if (f.state === "walk_back") {
        if (Math.abs(f.actualVx) < 12) {
          texKey = f.def.key;
          frame = 0;
        } else {
          const step = Math.floor(f.walkCycle * 0.5) % 4;
          texKey = f.def.key;
          frame = step === 1 || step === 3 ? 1 : 0;
        }
      } else if (f.state === "crouch") {
        texKey = f.def.key;
        frame = Math.min(3, Math.max(1, Math.floor(f.ankharaCrouchLevel)));
      } else if (f.state === "jump") {
        texKey = hasTex("ankhara_move") ? "ankhara_move" : f.def.key;
        if (f.vy < -140) {
          frame = 1;
        } else if (f.vy < 180) {
          frame = 2;
        } else {
          frame = 1;
        }
      } else if (f.state === "hit") {
        texKey = hasTex("ankhara_hit") ? "ankhara_hit" : f.def.key;
        const dur = Math.max(0.05, f.hollyHitDuration);
        const prog = import_phaser9.default.Math.Clamp((dur - f.stateTimer) / dur, 0, 0.999);
        const base = f.ankharaHitVariant === 0 ? 0 : 3;
        frame = base + Math.min(2, Math.floor(prog * 3));
        if (f.stateTimer > dur * 0.5) {
          offsetX = -f.facing * 7 * this.unitScale;
        }
      } else if (f.state === "electrocute") {
        const strobe = Math.floor(this.time.now / 55) % 2;
        if (hasTex("ankhara_xray")) {
          texKey = "ankhara_xray";
          frame = strobe;
        } else {
          texKey = hasTex("ankhara_hit") ? "ankhara_hit" : f.def.key;
          frame = strobe === 0 ? 1 : 4;
        }
        offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
      } else if (f.state === "knockdown") {
        texKey = hasTex("ankhara_fall") ? "ankhara_fall" : f.def.key;
        if (f.knockdownTime < 0.16) {
          frame = 0;
        } else if (f.knockdownTime < 0.34) {
          frame = 1;
        } else if (f.knockdownTime < 0.54) {
          frame = 2;
        } else {
          frame = 3;
        }
      } else {
        texKey = f.def.key;
        if (f.ankharaCrouchLevel > 0.2) {
          frame = Math.min(2, Math.floor(f.ankharaCrouchLevel));
        } else {
          frame = 0;
        }
      }
      if (f.sprite.texture.key !== texKey) {
        f.sprite.setTexture(texKey, frame);
      } else {
        f.sprite.setFrame(frame);
      }
      f.sprite.setOrigin(ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y).setFlipX(flipX).setScale(ankharaScale, ankharaScale * scaleYMult).setAngle(angle).setPosition(sx + offsetX, sy + offsetY);
      if (f.state === "electrocute") {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else if (f.flashTimer > 0) {
        f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else if (f.state === "evade") {
        f.sprite.setTint(8246268).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      }
    }
    syncCustomMoveSprite(f, sx, sy, baseSpriteScale) {
      const isKei = isKeisha(f.def.id);
      const moveScale = isKei ? baseSpriteScale * KEISHA_SCALE_FACTOR : baseSpriteScale;
      const walkScale = isKei ? baseSpriteScale * KEISHA_WALK_SCALE : baseSpriteScale;
      let origX = isKei ? KEISHA_ORIGIN_X : COMBO_ORIGIN_X;
      let origY = isKei ? KEISHA_ORIGIN_Y : COMBO_ORIGIN_Y;
      let activeScale = moveScale;
      const sigKick = getSignatureKickConfig(f.def.id);
      const walkCfg = getWalkAtlasConfig(f.def.id);
      const kickKey = sigKick?.textureKey ?? "";
      const hasKick = this.textures.exists(kickKey);
      let texKey = f.def.key;
      let frame = 0;
      let flipX = f.facing === -1;
      let angle = 0;
      let offsetX = 0;
      let offsetY = 0;
      if (f.state === "idle") {
        frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
      } else if (f.state === "walk_fwd") {
        if (Math.abs(f.actualVx) < 12) {
          frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
        } else if (walkCfg && this.textures.exists(walkCfg.fwdKey)) {
          texKey = walkCfg.fwdKey;
          frame = walkCfg.fwdRowOffset + Math.floor(f.walkCycle * 0.5) % walkCfg.fwdFrames;
          origX = WALK_ORIGIN_X;
          origY = WALK_ORIGIN_Y;
          activeScale = walkScale;
        } else {
          const seq = [1, 2, 0, 11];
          frame = seq[Math.floor(f.walkCycle * 0.65) % seq.length];
        }
      } else if (f.state === "walk_back") {
        if (Math.abs(f.actualVx) < 12) {
          frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
        } else if (walkCfg && this.textures.exists(walkCfg.backKey)) {
          texKey = walkCfg.backKey;
          frame = walkCfg.backRowOffset + Math.floor(f.walkCycle * 0.5) % walkCfg.backFrames;
          origX = WALK_ORIGIN_X;
          origY = WALK_ORIGIN_Y;
          activeScale = walkScale;
        } else {
          const seq = [11, 0, 2, 1];
          frame = seq[Math.floor(f.walkCycle * 0.65) % seq.length];
        }
      } else if (f.state === "crouch") {
        frame = 5;
      } else if (f.state === "jump") {
        frame = f.vy > 220 ? 7 : 6;
      } else if (f.state === "evade") {
        frame = 10;
        angle = f.evadeDir * 10;
      } else if (f.state === "kick") {
        if (f.activeKickCombo !== null && hasKick) {
          const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
          const stepDur = Math.max(0.01, f.kickStepDuration);
          const prog = import_phaser9.default.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
          const comboFrameTables = {
            0: [[1, 2, 3], [4, 5, 6], [6, 7, 11]],
            1: [[2, 3, 8], [3, 4, 9], [7, 8, 11]],
            2: [[3, 5, 6], [5, 6, 7], [6, 7, 8]],
            3: [[0, 4, 5], [5, 6, 7], [6, 7, 9]]
          };
          const stepFrames = (comboFrameTables[style.index] ?? comboFrameTables[0])[Math.min(2, f.kickComboStep)];
          texKey = kickKey;
          frame = stepFrames[Math.min(stepFrames.length - 1, Math.floor(prog * stepFrames.length))];
          const arc = Math.sin(prog * Math.PI);
          offsetX = f.facing * 14 * arc * this.unitScale;
          offsetY = -style.liftPx * 0.35 * arc * this.unitScale;
        } else if (hasKick) {
          texKey = kickKey;
          if (sigKick) {
            const { step } = getSignatureKickStep(sigKick, f.sigKickElapsedMs);
            frame = step.frame;
            if (step.strikeIndex >= 0) {
              offsetX = f.facing * 10 * this.unitScale;
            }
          }
        }
      } else if (f.state === "hit") {
        frame = 8;
        const shake = f.stateTimer > 0.16 ? Math.sin(this.time.now * 0.08) * 5 * this.unitScale : 0;
        offsetX = -f.facing * 10 * this.unitScale + shake;
      } else if (f.state === "electrocute") {
        frame = 8;
        const strobe = Math.floor(this.time.now / 52) % 2;
        offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
      } else if (f.state === "knockdown") {
        frame = f.knockdownTime < 0.18 ? 8 : 9;
      }
      if (f.sprite.texture.key !== texKey) {
        f.sprite.setTexture(texKey, frame);
      } else {
        f.sprite.setFrame(frame);
      }
      f.sprite.setOrigin(origX, origY).setFlipX(flipX).setScale(activeScale, activeScale).setAngle(angle).setPosition(sx + offsetX, sy + offsetY).setAlpha(f.state === "evade" ? 0.72 : 1);
      if (f.state === "evade") {
        f.sprite.setTint(8246268).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else if (f.state === "electrocute") {
        const strobe = Math.floor(this.time.now / 52) % 2;
        f.sprite.setTint(strobe === 0 ? 6809849 : 14742270).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else if (f.flashTimer > 0) {
        f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      }
    }
    syncFighterDodgeSprite(f, dodgeKey, sx, sy, baseSpriteScale) {
      f.hollyBreathSprite?.setVisible(false);
      f.hollySnowSprite?.setVisible(false);
      if (f.sprite.anims.isPlaying) {
        f.sprite.anims.stop();
      }
      f.sprite.anims.timeScale = 1;
      const prog = import_phaser9.default.Math.Clamp((EVADE_DURATION - f.stateTimer) / EVADE_DURATION, 0, 0.999);
      const frame = prog < 0.16 ? 0 : prog < 0.56 ? 1 : prog < 0.84 ? 2 : 3;
      const dodgeScale = isKeisha(f.def.id) ? baseSpriteScale * KEISHA_DODGE_SCALE : baseSpriteScale;
      if (f.sprite.texture.key !== dodgeKey) {
        f.sprite.setTexture(dodgeKey, frame);
      } else {
        f.sprite.setFrame(frame);
      }
      f.sprite.setOrigin(DODGE_ORIGIN_X, DODGE_ORIGIN_Y).setFlipX(f.facing === -1).setScale(dodgeScale, dodgeScale).setAngle(0).setAlpha(0.9).setPosition(sx, sy);
      if (f.flashTimer > 0) {
        f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else {
        f.sprite.setTint(14742270).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      }
    }
    syncFighterComboSprite(f, comboKey, sx, sy, baseSpriteScale) {
      f.hollyBreathSprite?.setVisible(false);
      f.hollySnowSprite?.setVisible(false);
      if (f.sprite.anims.isPlaying) {
        f.sprite.anims.stop();
      }
      f.sprite.anims.timeScale = 1;
      const style = getFighterComboStyle(f.def.id, f.activeKickCombo ?? 0, f.kickComboStep);
      const row = import_phaser9.default.Math.Clamp(style.rowByStep?.[f.kickComboStep] ?? style.index, 0, 3);
      const stepDur = Math.max(0.01, f.kickStepDuration);
      const prog = import_phaser9.default.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
      const stepSeqs = [
        [0, 1, 2, 1],
        [1, 2, 2, 1],
        [0, 1, 2, 2, 3]
      ];
      const seq = stepSeqs[Math.min(2, f.kickComboStep)];
      const col = seq[Math.min(seq.length - 1, Math.floor(prog * seq.length))];
      const frame = row * 4 + col;
      const arc = Math.sin(prog * Math.PI);
      const lungePx = style.index === 2 ? 18 : style.index === 3 ? 16 : style.index === 1 ? 14 : 12;
      const liftPx = style.lowSweep ? 0 : style.index === 3 ? 18 : style.index === 0 ? 12 : 6;
      const offsetX = f.facing * lungePx * arc * this.unitScale;
      const offsetY = -liftPx * arc * this.unitScale;
      const comboScale = isKeisha(f.def.id) ? baseSpriteScale * KEISHA_COMBO_SCALE : baseSpriteScale;
      if (f.sprite.texture.key !== comboKey) {
        f.sprite.setTexture(comboKey, frame);
      } else {
        f.sprite.setFrame(frame);
      }
      f.sprite.setOrigin(COMBO_ORIGIN_X, COMBO_ORIGIN_Y).setFlipX(f.facing === -1).setScale(comboScale, comboScale).setAngle(0).setAlpha(1).setPosition(sx + offsetX, sy + offsetY);
      if (f.flashTimer > 0) {
        f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      } else {
        f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
      }
    }
    lowGameFrame(f) {
      if (this.openingTime > 0) return 5;
      if (f.state === "evade" && f.role) {
        const fraction = 1 - f.stateTimer / EVADE_DURATION;
        return import_phaser9.default.Math.Clamp(Math.floor(fraction * 6), 0, 5);
      }
      if (f.state === "crouch") return f.feintTimer > 0 ? 5 : 0;
      return f.weightShift > 0 && (f.state === "walk_fwd" || f.state === "walk_back") ? 5 : -1;
    }
    syncFighterSprites() {
      const baseSpriteScale = this.getFighterScale();
      const charHPx = 212 * baseSpriteScale;
      const shadowUnit = baseSpriteScale / 1.8;
      for (const f of [this.p1, this.p2]) {
        const sx = this.toScreenX(f.x);
        const sy = this.toScreenY(f.y);
        const baseKey = f.def.key;
        const actionsKey = `${f.def.key}_actions`;
        const walkKey = `${f.def.key}_walk`;
        const heightRatio = import_phaser9.default.Math.Clamp(1 + f.y / 360, 0.45, 1);
        const isLowComboSweep = f.state === "kick" && f.activeKickCombo !== null && getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep).lowSweep;
        const shadowScaleX = f.state === "knockdown" && f.knockdownTime >= 0.45 ? 1.55 : isLowComboSweep ? 1.32 : f.state === "crouch" || f.state === "evade" ? 1.14 : 1;
        f.shadow.setPosition(sx, this.floorScreenY + 4).setScale(shadowUnit * heightRatio * shadowScaleX, shadowUnit * 0.85 * heightRatio);
        f.sprite.setVisible(true).setAlpha(1);
        const dodgeCfg = f.state === "evade" ? getDodgeAtlasConfig(f.def.id) : null;
        const comboCfg = f.state === "kick" && f.activeKickCombo !== null ? getComboAtlasConfig(f.def.id) : null;
        const lowFrame = this.lowGameFrame(f);
        const lowSheet = "angola_" + f.def.id;
        if (lowFrame >= 0 && this.textures.exists(lowSheet)) {
          f.hollyBreathSprite?.setVisible(false);
          f.hollySnowSprite?.setVisible(false);
          if (f.sprite.anims.isPlaying) f.sprite.anims.stop();
          f.sprite.anims.timeScale = 1;
          f.sprite.setTexture(lowSheet, lowFrame).setOrigin(0.5, 240 / 256).setScale(baseSpriteScale).setFlipX(f.facing === -1).setPosition(sx, sy).setAngle(0).clearTint();
        } else if (this.roundPhase === "fighting" && f.state === "idle" && f.y >= 0 && this.textures.exists("ginga_" + f.def.id)) {
          f.hollyBreathSprite?.setVisible(false);
          f.hollySnowSprite?.setVisible(false);
          if (f.sprite.anims.isPlaying) f.sprite.anims.stop();
          f.sprite.anims.timeScale = 1;
          const gingaFrame = Math.floor(this.gingaClock / 0.39) % 4;
          f.sprite.setTexture("ginga_" + f.def.id, gingaFrame).setOrigin(0.5, 240 / 256).setScale(baseSpriteScale).setFlipX(f.facing === -1).setPosition(sx, sy).setAngle(0);
          if (f.flashTimer > 0) {
            f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          } else {
            f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          }
        } else if (dodgeCfg && this.textures.exists(dodgeCfg.textureKey)) {
          this.syncFighterDodgeSprite(f, dodgeCfg.textureKey, sx, sy, baseSpriteScale);
        } else if (comboCfg && this.textures.exists(comboCfg.textureKey)) {
          this.syncFighterComboSprite(f, comboCfg.textureKey, sx, sy, baseSpriteScale);
        } else if (isKeisha(f.def.id) || isCustomMoveFighter(f.def.id)) {
          this.syncCustomMoveSprite(f, sx, sy, baseSpriteScale);
        } else if (isAnkhara(f.def.id)) {
          this.syncAnkharaSprite(f, sx, sy, baseSpriteScale);
        } else if (isWinterTwin(f.def.id)) {
          this.syncHollySprite(f, sx, sy, baseSpriteScale, charHPx);
        } else if (f.state === "kick" && f.activeKickCombo === null && isAmber(f.def.id) && this.textures.exists("fighter_08_cartwheel")) {
          const { step } = this.getAmberCartwheelStep(f.amberKickElapsedMs);
          const cartwheelScale = this.getAmberCartwheelScale();
          const dir = f.amberKickFacing;
          const logicalPerPxX = this.getAmberLogicalPerPxX();
          const effectiveAnchorX = f.x - dir * step.offsetPx * logicalPerPxX;
          const anchorSx = this.toScreenX(effectiveAnchorX);
          const drawSx = anchorSx + dir * (AMBER_CARTWHEEL_CELL_W * 0.5 - AMBER_CARTWHEEL_ANCHOR_X) * cartwheelScale;
          if (f.sprite.texture.key !== "fighter_08_cartwheel") {
            f.sprite.setTexture("fighter_08_cartwheel", step.frame);
          } else {
            f.sprite.setFrame(step.frame);
          }
          f.sprite.setOrigin(0.5, AMBER_CARTWHEEL_FLOOR_Y / AMBER_CARTWHEEL_CELL_H).setFlipX(dir === -1).setScale(cartwheelScale, cartwheelScale).setAngle(0).setAlpha(1).setPosition(drawSx, this.floorScreenY);
          if (f.flashTimer > 0) {
            f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          } else {
            f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          }
        } else {
          let texKey = baseKey;
          let frame = 0;
          let angle = 0;
          let offsetY = 0;
          let offsetX = 0;
          if (f.state === "idle") {
            texKey = baseKey;
            const inhale = Math.sin(f.breathePhase) > 0.15;
            const blinking = f.blinkDuration > 0;
            frame = inhale ? blinking ? 13 : 12 : blinking ? 11 : 0;
          } else if (f.state === "walk_fwd") {
            if (Math.abs(f.actualVx) < 12) {
              texKey = baseKey;
              const inhale = Math.sin(f.breathePhase) > 0.15;
              const blinking = f.blinkDuration > 0;
              frame = inhale ? blinking ? 13 : 12 : blinking ? 11 : 0;
            } else if (this.textures.exists(walkKey)) {
              texKey = walkKey;
              frame = Math.floor(f.walkCycle) % 8;
            } else {
              texKey = actionsKey;
              frame = Math.floor(f.walkCycle * 0.5) % 4;
            }
          } else if (f.state === "walk_back") {
            const walkCfg = getWalkAtlasConfig(f.def.id);
            if (Math.abs(f.actualVx) < 12) {
              texKey = baseKey;
              const inhale = Math.sin(f.breathePhase) > 0.15;
              const blinking = f.blinkDuration > 0;
              frame = inhale ? blinking ? 13 : 12 : blinking ? 11 : 0;
            } else if (walkCfg && this.textures.exists(walkCfg.backKey)) {
              texKey = walkCfg.backKey;
              frame = walkCfg.backRowOffset + Math.floor(f.walkCycle * 0.5) % walkCfg.backFrames;
            } else if (this.textures.exists(walkKey)) {
              texKey = walkKey;
              frame = 7 - Math.floor(f.walkCycle) % 8;
            } else {
              texKey = actionsKey;
              const backSeq = [3, 2, 1, 0];
              frame = backSeq[Math.floor(f.walkCycle * 0.5) % 4];
            }
          } else if (f.state === "crouch") {
            texKey = actionsKey;
            frame = 12;
          } else if (f.state === "evade") {
            texKey = actionsKey;
            frame = 5;
            angle = f.evadeDir * 14;
          } else if (f.state === "jump") {
            texKey = actionsKey;
            frame = f.vy < -140 ? 4 : f.vy < 180 ? 5 : 4;
          } else if (f.state === "kick") {
            const stepDur = Math.max(0.01, f.kickStepDuration);
            const progress = import_phaser9.default.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
            const comboStyle = f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
            if (comboStyle) {
              texKey = f.def.key;
              frame = Math.floor(progress * 9);
              if (progress >= 0.22 && progress <= 0.84) {
                const strikeArc = Math.sin((progress - 0.22) / 0.62 * Math.PI);
                offsetX = f.facing * (20 + comboStyle.index * 4) * strikeArc * this.unitScale;
                offsetY = -comboStyle.liftPx * strikeArc * this.unitScale;
              }
            } else if (isRuby(f.def.id) && this.textures.exists("fighter_06_kick")) {
              texKey = "fighter_06_kick";
              const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
              frame = step.frame;
              if (step.frame >= 4 && step.frame <= 11) {
                offsetX = f.facing * 8 * this.unitScale;
              }
            } else {
              const sigKick = getSignatureKickConfig(f.def.id);
              if (sigKick && this.textures.exists(sigKick.textureKey)) {
                texKey = sigKick.textureKey;
                const { step } = getSignatureKickStep(sigKick, f.sigKickElapsedMs);
                frame = step.frame;
                if (step.strikeIndex >= 0) {
                  offsetX = f.facing * 8 * this.unitScale;
                }
              } else {
                texKey = f.def.key;
                frame = Math.floor(progress * 9);
                if (progress >= 0.24 && progress <= 0.84) {
                  const strikeArc = Math.sin((progress - 0.24) / 0.6 * Math.PI);
                  offsetX = f.facing * 24 * strikeArc * this.unitScale;
                  offsetY = -44 * strikeArc * this.unitScale;
                }
              }
            }
          } else if (f.state === "hit") {
            texKey = actionsKey;
            frame = 7;
            const shake = f.stateTimer > 0.16 ? Math.sin(this.time.now * 0.08) * 5 * this.unitScale : 0;
            offsetX = -f.facing * 10 * this.unitScale + shake;
          } else if (f.state === "electrocute") {
            texKey = baseKey;
            const strobe = Math.floor(this.time.now / 52) % 2;
            frame = strobe === 0 ? 9 : 10;
            offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
          } else if (f.state === "knockdown") {
            texKey = actionsKey;
            if (f.knockdownTime < 0.16) frame = 8;
            else if (f.knockdownTime < 0.34) frame = 9;
            else if (f.knockdownTime < 0.56) frame = 10;
            else frame = 11;
          }
          if (f.sprite.texture.key !== texKey) {
            f.sprite.setTexture(texKey, frame);
          } else {
            f.sprite.setFrame(frame);
          }
          const activeSigKick = f.state === "kick" && f.activeKickCombo === null ? getSignatureKickConfig(f.def.id) : null;
          const originX = activeSigKick && texKey === activeSigKick.textureKey ? activeSigKick.originX : 0.5;
          const originY = activeSigKick && texKey === activeSigKick.textureKey ? activeSigKick.originY : 0.968;
          f.sprite.setOrigin(originX, originY).setFlipX(f.facing === -1).setScale(baseSpriteScale, baseSpriteScale).setAngle(angle).setAlpha(f.state === "evade" ? 0.72 : 1).setPosition(sx + offsetX, sy + offsetY);
          if (f.state === "evade") {
            f.sprite.setTint(8246268).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          } else if (f.flashTimer > 0 && f.state !== "electrocute") {
            f.sprite.setTint(16739179).setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          } else {
            f.sprite.clearTint().setTintMode(import_phaser9.default.TintModes.MULTIPLY);
          }
        }
        if (f.state === "kick" && (f.commentTimer <= 0 || f.commentDelay > 0)) {
          const comboStyle = f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
          if (comboStyle) {
            f.styleBadge.setVisible(true).setText(`${comboStyle.name}!`).setColor(comboStyle.hex).setPosition(sx, Math.max(108, sy - charHPx - 16));
          } else {
            f.styleBadge.setVisible(true).setText(f.def.kickName).setColor(f.def.accentHex).setPosition(sx, Math.max(108, sy - charHPx - 16));
          }
        } else {
          f.styleBadge.setVisible(false);
        }
        f.commentGfx.clear();
        if (f.commentDelay <= 0 && f.commentTimer > 0 && (this.roundPhase === "fighting" || this.roundPhase === "round_end")) {
          const fadeAlpha = import_phaser9.default.Math.Clamp(f.commentTimer / 0.45, 0, 1);
          const compact = this.viewH < 500 || this.viewW < 860;
          f.commentTxt.setFontSize(compact ? 9.5 : 11.5).setWordWrapWidth(compact ? 175 : 235).setAlpha(fadeAlpha).setVisible(true);
          const padX = compact ? 10 : 14;
          const padY = compact ? 6 : 8;
          const bw = f.commentTxt.width + padX * 2;
          const bh = f.commentTxt.height + padY * 2;
          const visualH = f.state === "crouch" ? charHPx * 0.72 : charHPx;
          const minTop = Math.max(this.viewH * 0.275, compact ? 114 : 184) + bh / 2;
          const targetY = Math.max(minTop, sy - visualH - bh / 2 - 12);
          const sideOffset = (f.isPlayer ? -115 : 115) * this.unitScale;
          const minX = f.isPlayer ? bw / 2 + 12 : Math.max(bw / 2 + 12, this.viewW * 0.51 + bw / 2);
          const maxX = f.isPlayer ? Math.min(this.viewW - bw / 2 - 12, this.viewW * 0.49 - bw / 2) : this.viewW - bw / 2 - 12;
          const clampedX = minX <= maxX ? import_phaser9.default.Math.Clamp(sx + sideOffset, minX, maxX) : import_phaser9.default.Math.Clamp(sx, bw / 2 + 12, this.viewW - bw / 2 - 12);
          f.commentTxt.setPosition(clampedX, targetY);
          f.commentGfx.fillStyle(591377, 0.88 * fadeAlpha);
          f.commentGfx.fillRoundedRect(clampedX - bw / 2 + 4, targetY - bh / 2 + 4, bw, bh, 12);
          f.commentGfx.fillStyle(16776171, 0.98 * fadeAlpha);
          f.commentGfx.lineStyle(3, 591377, fadeAlpha);
          f.commentGfx.fillRoundedRect(clampedX - bw / 2, targetY - bh / 2, bw, bh, 12);
          f.commentGfx.strokeRoundedRect(clampedX - bw / 2, targetY - bh / 2, bw, bh, 12);
          const tailX = import_phaser9.default.Math.Clamp(sx, clampedX - bw / 2 + 16, clampedX + bw / 2 - 16);
          f.commentGfx.fillStyle(16776171, 0.98 * fadeAlpha);
          f.commentGfx.fillTriangle(
            tailX - 7,
            targetY + bh / 2 - 2,
            tailX + 7,
            targetY + bh / 2 - 2,
            tailX,
            targetY + bh / 2 + 10
          );
          f.commentGfx.lineBetween(tailX - 7, targetY + bh / 2, tailX, targetY + bh / 2 + 10);
          f.commentGfx.lineBetween(tailX + 7, targetY + bh / 2, tailX, targetY + bh / 2 + 10);
        } else {
          f.commentTxt.setVisible(false);
        }
      }
    }
    updateAndDrawIceAndShockEffects(dt) {
      const g = this.iceOverlayGfx;
      if (!g) return;
      g.clear();
      const u = Math.max(0.55, this.unitScale);
      const charHPx = 212 * this.getFighterScale();
      for (const f of [this.p1, this.p2]) {
        const sx = this.toScreenX(f.x);
        const sy = this.toScreenY(f.y);
        const bodyH = isWinterTwin(f.def.id) ? charHPx * 1.04 : charHPx;
        if (f.state === "electrocute") {
          const strobe = Math.floor(this.time.now / 55) % 2;
          const arcCol = strobe === 0 ? 3718648 : 16638023;
          for (let b = 0; b < 3; b++) {
            const side = b === 0 ? -1 : b === 1 ? 1 : 0;
            const startX = sx + side * bodyH * 0.24 + import_phaser9.default.Math.FloatBetween(-12, 12) * u;
            const startY = sy - bodyH * (0.95 - b * 0.1);
            const endY = sy - bodyH * 0.08;
            g.lineStyle((b === 2 ? 3.2 : 2.2) * u, b === 2 ? 16777215 : arcCol, 0.92);
            g.beginPath();
            g.moveTo(startX, startY);
            const segs = 5;
            for (let s = 1; s <= segs; s++) {
              const frac = s / segs;
              const bx = sx + side * bodyH * (0.28 - frac * 0.08) + import_phaser9.default.Math.FloatBetween(-18, 18) * u;
              const by = import_phaser9.default.Math.Linear(startY, endY, frac);
              g.lineTo(bx, by);
            }
            g.strokePath();
          }
        }
      }
      for (let i = this.iceShards.length - 1; i >= 0; i--) {
        const sh = this.iceShards[i];
        sh.life -= dt;
        if (sh.life <= 0) {
          this.iceShards.splice(i, 1);
          continue;
        }
        sh.vy += 680 * u * dt;
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        sh.angle += sh.vAngle * dt;
        const alpha = import_phaser9.default.Math.Clamp(sh.life / Math.max(0.01, sh.maxLife * 0.65), 0, 1);
        const ca = Math.cos(sh.angle);
        const sa = Math.sin(sh.angle);
        const s = sh.size;
        const p1x = sh.x + ca * s;
        const p1y = sh.y + sa * s;
        const p2x = sh.x - sa * s * 0.55;
        const p2y = sh.y + ca * s * 0.55;
        const p3x = sh.x - ca * s * 0.85;
        const p3y = sh.y - sa * s * 0.85;
        const p4x = sh.x + sa * s * 0.45;
        const p4y = sh.y - ca * s * 0.45;
        g.fillStyle(sh.color, alpha * 0.92);
        g.lineStyle(1.8 * u, 591377, alpha * 0.95);
        g.beginPath();
        g.moveTo(p1x, p1y);
        g.lineTo(p2x, p2y);
        g.lineTo(p3x, p3y);
        g.lineTo(p4x, p4y);
        g.closePath();
        g.fillPath();
        g.strokePath();
      }
      for (let i = this.rubyGlitter.length - 1; i >= 0; i--) {
        const p = this.rubyGlitter[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.rubyGlitter.splice(i, 1);
          continue;
        }
        const drag = Math.pow(0.18, dt);
        p.vx *= drag;
        p.vy *= drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const ageFrac = 1 - p.life / p.maxLife;
        const fade = ageFrac < 0.16 ? ageFrac / 0.16 : Math.pow(Math.max(0, 1 - (ageFrac - 0.16) / 0.84), 1.35);
        const twinkle = 0.55 + 0.45 * Math.sin(p.twinklePhase + ageFrac * p.twinkleSpeed);
        const alpha = p.maxAlpha * fade * twinkle;
        if (alpha <= 0.015) continue;
        const sx = this.toScreenX(p.x);
        const sy = this.toScreenY(p.y);
        const r = p.size * u;
        if (p.isStar) {
          g.fillStyle(p.color, alpha * 0.28);
          g.fillCircle(sx, sy, r * 0.95);
          g.lineStyle(1.25 * u, p.color, alpha);
          g.lineBetween(sx - r, sy, sx + r, sy);
          g.lineBetween(sx, sy - r, sx, sy + r);
          g.fillStyle(16777215, Math.min(0.65, alpha * 1.15));
          g.fillCircle(sx, sy, Math.max(1.1, r * 0.28));
        } else {
          g.fillStyle(p.color, alpha * 0.85);
          g.fillCircle(sx, sy, Math.max(1.2, r * 0.52));
        }
      }
      for (let i = this.sigKickFx.length - 1; i >= 0; i--) {
        const p = this.sigKickFx[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.sigKickFx.splice(i, 1);
          continue;
        }
        const drag = Math.pow(0.22, dt);
        p.vx *= drag;
        p.vy *= drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.angle += p.vAngle * dt;
        const ageFrac = 1 - p.life / p.maxLife;
        const fade = ageFrac < 0.15 ? ageFrac / 0.15 : Math.pow(Math.max(0, 1 - (ageFrac - 0.15) / 0.85), 1.25);
        const alpha = p.maxAlpha * fade;
        if (alpha <= 0.015) continue;
        const sx = this.toScreenX(p.x);
        const sy = this.toScreenY(p.y);
        const s = p.size * u;
        if (p.kind === "emerald_crescent") {
          g.lineStyle(2.6 * u, p.color, alpha * 0.9);
          g.beginPath();
          g.arc(sx, sy, s, p.angle - 0.65, p.angle + 0.65, false);
          g.strokePath();
          g.lineStyle(1.1 * u, 16777215, alpha * 0.65);
          g.beginPath();
          g.arc(sx, sy, s * 0.94, p.angle - 0.45, p.angle + 0.45, false);
          g.strokePath();
        } else if (p.kind === "crimson_tornado") {
          const len = s * (1.2 + ageFrac * 0.5);
          g.lineStyle(2.4 * u, p.color, alpha * 0.92);
          g.lineBetween(sx - p.facing * len, sy, sx + p.facing * len * 0.35, sy - 2 * u);
          g.lineStyle(1.1 * u, 16707722, alpha * 0.65);
          g.lineBetween(sx - p.facing * len * 0.6, sy, sx + p.facing * len * 0.2, sy - 1 * u);
        } else if (p.kind === "frost_glacial") {
          g.fillStyle(p.color, alpha * 0.35);
          g.fillCircle(sx, sy, s * 0.85);
          g.lineStyle(1.5 * u, p.color, alpha);
          g.lineBetween(sx - s, sy, sx + s, sy);
          g.lineBetween(sx, sy - s, sx, sy + s);
          g.fillStyle(16777215, Math.min(0.85, alpha * 1.2));
          g.fillCircle(sx, sy, Math.max(1.2, s * 0.3));
        } else if (p.kind === "teal_cyclone") {
          const rx = s * (0.85 + ageFrac * 0.55);
          const ry = rx * 0.28;
          g.lineStyle(2 * u, p.color, alpha * 0.85);
          g.strokeEllipse(sx, sy, rx * 2, ry * 2);
        }
      }
      for (let i = this.cyberSparks.length - 1; i >= 0; i--) {
        const sp = this.cyberSparks[i];
        sp.life -= dt;
        if (sp.life <= 0) {
          this.cyberSparks.splice(i, 1);
          continue;
        }
        sp.vy += 980 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        if (sp.y > 0) {
          sp.y = 0;
          sp.vy *= -0.35;
          sp.vx *= 0.72;
        }
        const alpha = import_phaser9.default.Math.Clamp(sp.life / sp.maxLife, 0, 1);
        const sx = this.toScreenX(sp.x);
        const sy = this.toScreenY(sp.y);
        const speed = Math.hypot(sp.vx, sp.vy) || 1;
        const dx = sp.vx / speed * sp.len * u;
        const dy = sp.vy / speed * sp.len * u;
        g.lineStyle(2.4 * u, sp.color, 0.92 * alpha);
        g.lineBetween(sx, sy, sx - dx, sy - dy);
        g.fillStyle(16777215, 0.9 * alpha);
        g.fillRect(sx - 1.5 * u, sy - 1.5 * u, 3 * u, 3 * u);
      }
    }
    spawnRubyKickGlitter(f, count, isLaunchBurst) {
      const palette = [16777215, 16698835, 16622767, 16708551];
      const dir = f.rubyKickFacing;
      for (let i = 0; i < count; i++) {
        if (this.rubyGlitter.length >= 44) {
          this.rubyGlitter.shift();
        }
        const spreadX = isLaunchBurst ? import_phaser9.default.Math.FloatBetween(-36, 48) * dir : import_phaser9.default.Math.FloatBetween(-42, 44) + dir * 10;
        const offsetY = isLaunchBurst ? import_phaser9.default.Math.FloatBetween(-210, -48) : import_phaser9.default.Math.FloatBetween(-185, -18);
        const maxLife = isLaunchBurst ? import_phaser9.default.Math.FloatBetween(0.24, 0.42) : import_phaser9.default.Math.FloatBetween(0.28, 0.5);
        const isStar = i % 2 === 0;
        this.rubyGlitter.push({
          x: f.x + spreadX,
          y: f.y + offsetY,
          vx: dir * import_phaser9.default.Math.FloatBetween(-12, 34) + import_phaser9.default.Math.FloatBetween(-22, 22),
          vy: import_phaser9.default.Math.FloatBetween(-95, -28),
          size: isStar ? import_phaser9.default.Math.FloatBetween(3.6, 6.2) : import_phaser9.default.Math.FloatBetween(2.2, 4),
          life: maxLife,
          maxLife,
          maxAlpha: isStar ? import_phaser9.default.Math.FloatBetween(0.28, 0.46) : import_phaser9.default.Math.FloatBetween(0.2, 0.36),
          twinklePhase: import_phaser9.default.Math.FloatBetween(0, Math.PI * 2),
          twinkleSpeed: import_phaser9.default.Math.FloatBetween(11, 18),
          color: palette[i % palette.length],
          isStar
        });
      }
    }
    spawnSignatureKickFx(f, cfg, isStrikeBurst) {
      const dir = f.sigKickFacing;
      const count = cfg.fxKind === "teal_cyclone" ? isStrikeBurst ? 2 : 1 : cfg.fxKind === "emerald_crescent" ? isStrikeBurst ? 2 : 1 : isStrikeBurst ? 5 : 3;
      for (let i = 0; i < count; i++) {
        if (this.sigKickFx.length >= 48) {
          this.sigKickFx.shift();
        }
        const color = cfg.fxColors[i % cfg.fxColors.length];
        if (cfg.fxKind === "emerald_crescent") {
          this.sigKickFx.push({
            kind: cfg.fxKind,
            x: f.x + dir * import_phaser9.default.Math.FloatBetween(18, 44),
            y: f.y - import_phaser9.default.Math.FloatBetween(115, 168),
            vx: dir * import_phaser9.default.Math.FloatBetween(18, 45),
            vy: import_phaser9.default.Math.FloatBetween(-25, 35),
            facing: dir,
            size: import_phaser9.default.Math.FloatBetween(38, 56),
            angle: dir === 1 ? import_phaser9.default.Math.FloatBetween(-1.2, -0.2) : import_phaser9.default.Math.FloatBetween(2.1, 3.3),
            vAngle: dir * 2.2,
            life: 0.24,
            maxLife: 0.24,
            maxAlpha: 0.46,
            color
          });
        } else if (cfg.fxKind === "crimson_tornado") {
          this.sigKickFx.push({
            kind: cfg.fxKind,
            x: f.x + dir * import_phaser9.default.Math.FloatBetween(-28, 48),
            y: f.y - import_phaser9.default.Math.FloatBetween(68, 175),
            vx: -dir * import_phaser9.default.Math.FloatBetween(70, 145),
            vy: import_phaser9.default.Math.FloatBetween(-18, 18),
            facing: dir,
            size: import_phaser9.default.Math.FloatBetween(22, 38),
            angle: 0,
            vAngle: 0,
            life: 0.22,
            maxLife: 0.22,
            maxAlpha: 0.5,
            color
          });
        } else if (cfg.fxKind === "frost_glacial") {
          this.sigKickFx.push({
            kind: cfg.fxKind,
            x: f.x + dir * import_phaser9.default.Math.FloatBetween(10, 68),
            y: f.y - import_phaser9.default.Math.FloatBetween(72, 185),
            vx: dir * import_phaser9.default.Math.FloatBetween(20, 75),
            vy: import_phaser9.default.Math.FloatBetween(-55, 25),
            facing: dir,
            size: import_phaser9.default.Math.FloatBetween(4.2, 7.5),
            angle: 0,
            vAngle: 0,
            life: 0.32,
            maxLife: 0.32,
            maxAlpha: 0.56,
            color
          });
        } else if (cfg.fxKind === "teal_cyclone") {
          this.sigKickFx.push({
            kind: cfg.fxKind,
            x: f.x + dir * import_phaser9.default.Math.FloatBetween(-6, 22),
            y: f.y - import_phaser9.default.Math.FloatBetween(86, 152),
            vx: dir * 18,
            vy: -14,
            facing: dir,
            size: import_phaser9.default.Math.FloatBetween(42, 60),
            angle: 0,
            vAngle: 0,
            life: 0.26,
            maxLife: 0.26,
            maxAlpha: 0.42,
            color
          });
        }
      }
    }
    drawStageHazard() {
      this.hazardGfx.clear();
      const hz = this.hazard;
      if (hz.phase === "idle") return;
      const sx = this.toScreenX(hz.x);
      const hw = hz.halfWidth / ARENA_W * this.viewW;
      const fy = this.floorScreenY;
      const compact = this.viewH < 500 || this.viewW < 860;
      const ceilingY = compact ? 74 : 96;
      if (hz.phase === "telegraph") {
        const blink = 0.4 + 0.5 * Math.abs(Math.sin(this.time.now * 0.02));
        this.hazardGfx.fillStyle(this.stageDef.hazardColor, blink * 0.45);
        this.hazardGfx.fillEllipse(sx, ceilingY + 6 * this.unitScale, hw * 1.9, 24 * this.unitScale);
        this.hazardGfx.fillStyle(16777215, blink * 0.9);
        this.hazardGfx.fillEllipse(sx, ceilingY + 4 * this.unitScale, hw * 0.85, 10 * this.unitScale);
        this.hazardGfx.lineStyle(2 * this.unitScale, this.stageDef.hazardColor, blink * 0.35);
        this.hazardGfx.lineBetween(sx - hw * 0.55, ceilingY + 14 * this.unitScale, sx - hw * 0.55, fy);
        this.hazardGfx.lineBetween(sx + hw * 0.55, ceilingY + 14 * this.unitScale, sx + hw * 0.55, fy);
        for (let i = 0; i < 4; i++) {
          const bx = sx + import_phaser9.default.Math.FloatBetween(-hw * 0.65, hw * 0.65);
          const dropLen = import_phaser9.default.Math.FloatBetween(38, 86) * this.unitScale;
          this.hazardGfx.lineStyle(2.2 * this.unitScale, i === 0 ? 16777215 : this.stageDef.hazardColor, blink);
          this.hazardGfx.beginPath();
          this.hazardGfx.moveTo(bx, ceilingY);
          this.hazardGfx.lineTo(bx + import_phaser9.default.Math.FloatBetween(-14, 14) * this.unitScale, ceilingY + dropLen * 0.5);
          this.hazardGfx.lineTo(bx + import_phaser9.default.Math.FloatBetween(-16, 16) * this.unitScale, ceilingY + dropLen);
          this.hazardGfx.strokePath();
        }
      } else if (hz.phase === "active") {
        const boltSpan = fy - ceilingY;
        this.hazardGfx.fillStyle(this.stageDef.hazardColor, 0.24);
        this.hazardGfx.fillRect(sx - hw, ceilingY, hw * 2, boltSpan);
        this.hazardGfx.fillStyle(16777215, 0.92);
        this.hazardGfx.fillEllipse(sx, ceilingY + 6 * this.unitScale, hw * 1.4, 20 * this.unitScale);
        for (let b = 0; b < 4; b++) {
          const col = b === 0 ? 16777215 : this.stageDef.hazardColor;
          this.hazardGfx.lineStyle((b === 0 ? 4.5 : 2.6) * this.unitScale, col, 0.96);
          this.hazardGfx.beginPath();
          let curX = sx + import_phaser9.default.Math.FloatBetween(-hw * 0.35, hw * 0.35);
          let curY = ceilingY;
          this.hazardGfx.moveTo(curX, curY);
          const segs = 10;
          for (let s = 1; s <= segs; s++) {
            curX = sx + import_phaser9.default.Math.FloatBetween(-hw * 0.68, hw * 0.68);
            curY = ceilingY + boltSpan * s / segs;
            this.hazardGfx.lineTo(curX, curY);
          }
          this.hazardGfx.strokePath();
        }
        this.hazardGfx.fillStyle(16777215, 0.85);
        this.hazardGfx.fillEllipse(sx, fy, hw * 1.25, 14 * this.unitScale);
      }
    }
    drawImpactBurst(logicalX, logicalY, color, radiusScale = 1) {
      const sx = this.toScreenX(logicalX);
      const sy = this.toScreenY(logicalY);
      this.fxGfx.clear();
      const spikes = 10;
      const outerR = 44 * radiusScale * this.unitScale;
      const innerR = 19 * radiusScale * this.unitScale;
      this.fxGfx.fillStyle(color, 0.95);
      this.fxGfx.lineStyle(3.5 * this.unitScale, 591377, 1);
      this.fxGfx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const a = i / (spikes * 2) * Math.PI * 2;
        const r = i % 2 === 0 ? outerR : innerR;
        const px = sx + Math.cos(a) * r;
        const py = sy + Math.sin(a) * r;
        if (i === 0) this.fxGfx.moveTo(px, py);
        else this.fxGfx.lineTo(px, py);
      }
      this.fxGfx.closePath();
      this.fxGfx.fillPath();
      this.fxGfx.strokePath();
      if (this.impactClearTimer) {
        this.impactClearTimer.remove(false);
      }
      this.impactClearTimer = this.time.delayedCall(110, () => {
        if (this.fxGfx) this.fxGfx.clear();
        this.impactClearTimer = void 0;
      });
    }
    syncWindowState() {
      if (!window.game) return;
      const p1Combo = this.p1.activeKickCombo !== null ? getFighterComboStyle(this.p1.def.id, this.p1.activeKickCombo, this.p1.kickComboStep).name : null;
      window.game.state = {
        screen: "playing",
        score: this.run.wins * 1e3 + this.run.totalKicksLanded * 50,
        lives: Math.max(1, this.roundsToWin - this.p2RoundsWon),
        fightNumber: this.run.fightIndex + 1,
        totalFights: this.totalFights,
        gameMode: "arcade",
        wins: this.run.wins,
        losses: this.run.losses,
        difficulty: this.run.difficulty,
        player: {
          name: this.p1Def.name,
          hp: this.p1.hp,
          x: Math.round(this.p1.x),
          y: Math.round(this.p1.y),
          state: this.p1.state,
          grounded: this.p1.y >= 0,
          activeCombo: p1Combo,
          evading: this.p1.state === "evade"
        },
        enemy: {
          name: this.p2Def.name,
          hp: this.p2.hp,
          x: Math.round(this.p2.x),
          y: Math.round(this.p2.y),
          state: this.p2.state
        }
      };
    }
  };
  __publicField(_FightScene, "WINTER_CHAR_SUFFIXES", [
    "turn",
    "kick",
    "forward",
    "backward",
    "crouch",
    "hit",
    "fall",
    "xray"
  ]);
  __publicField(_FightScene, "ANKHARA_CHAR_SUFFIXES", [
    "move",
    "fall",
    "hit",
    "xray"
  ]);
  __publicField(_FightScene, "WINTER_FX_ATLASES", ["holly_breath", "holly_snow"]);
  __publicField(_FightScene, "HOLLY_SPIN_ATLASES", [
    "holly_launch",
    "holly_spin_a",
    "holly_spin_b",
    "holly_land"
  ]);
  __publicField(_FightScene, "IVORY_SPIN_ATLASES", [
    "ivory_launch",
    "ivory_spin_a",
    "ivory_spin_b",
    "ivory_land",
    "ivory_victory"
  ]);
  var FightScene = _FightScene;

  // src/scenes/MenuScene.ts
  var import_phaser10 = __toESM(require_phaser());
  var GINGA_PERIOD = 1.56;
  var COLUMNS = 4;
  var PAGE_SIZE = COLUMNS * 2;
  var SERIES_OPTIONS = [
    { mode: "auto", label: "AUTO 3-5-7-9" },
    { mode: "bo3", label: "BEST OF 3" },
    { mode: "bo5", label: "BEST OF 5" },
    { mode: "bo7", label: "BEST OF 7" },
    { mode: "bo9", label: "BEST OF 9" },
    { mode: "bo31", label: "BEST OF 31" }
  ];
  var MenuScene = class extends import_phaser10.default.Scene {
    constructor() {
      super({ key: "MenuScene" });
      __publicField(this, "selectedFighterIdx", 0);
      __publicField(this, "difficulty", "normal");
      __publicField(this, "seriesIdx", 0);
      __publicField(this, "focusSection", "roster");
      __publicField(this, "starting", false);
      // Display objects
      __publicField(this, "bgImg");
      __publicField(this, "bgDarken");
      __publicField(this, "mistParticles", []);
      __publicField(this, "skullIcon");
      __publicField(this, "skullGlow");
      __publicField(this, "titleText");
      __publicField(this, "officialTitle");
      __publicField(this, "storyBox");
      __publicField(this, "storyText");
      __publicField(this, "previewPanel");
      __publicField(this, "previewSpotlight");
      __publicField(this, "previewFloorShadow");
      __publicField(this, "previewSprite");
      __publicField(this, "previewSpriteBaseY", 0);
      __publicField(this, "previewSpriteBaseScale", 1);
      __publicField(this, "previewName");
      __publicField(this, "previewSeal");
      __publicField(this, "previewPower");
      __publicField(this, "previewStage");
      __publicField(this, "previewTitle");
      __publicField(this, "previewBio");
      __publicField(this, "previewKickTimer", 0.35);
      __publicField(this, "rosterSlots", []);
      __publicField(this, "diffPanel");
      __publicField(this, "diffLabel");
      __publicField(this, "diffEasyBtn");
      __publicField(this, "diffEasyTxt");
      __publicField(this, "diffNormalBtn");
      __publicField(this, "diffNormalTxt");
      __publicField(this, "seriesPanel");
      __publicField(this, "seriesLabel");
      __publicField(this, "seriesValueTxt");
      __publicField(this, "startBtn");
      __publicField(this, "startTxt");
      __publicField(this, "ageBadge");
      __publicField(this, "ageNotice");
      __publicField(this, "rosterPage");
      __publicField(this, "controlsBar");
      __publicField(this, "guideBadge");
      __publicField(this, "guidePlate");
      __publicField(this, "controlsTxt");
      __publicField(this, "gamepadBadge");
      __publicField(this, "onResizeBound");
    }
    init() {
      this.starting = false;
      this.focusSection = "roster";
      this.selectedFighterIdx = Math.min(this.selectedFighterIdx, FIGHTERS.length - 1);
      this.previewKickTimer = 0.35;
      this.rosterSlots = [];
      this.mistParticles = [];
    }
    preload() {
      if (!this.textures.exists("fighter_06_kick")) {
        this.load.spritesheet("fighter_06_kick", "assets/sprites/fighter_06_kick.webp", {
          frameWidth: 256,
          frameHeight: 256
        });
      }
      for (const sig of SIGNATURE_KICK_LIST) {
        if (!this.textures.exists(sig.textureKey)) {
          this.load.spritesheet(sig.textureKey, sig.assetPath, {
            frameWidth: sig.cellWidth,
            frameHeight: sig.cellHeight
          });
        }
      }
      if (!this.textures.exists("fighter_08_cartwheel")) {
        this.load.spritesheet("fighter_08_cartwheel", "assets/sprites/fighter_08_cartwheel.webp", {
          frameWidth: AMBER_CARTWHEEL_CELL_W,
          frameHeight: AMBER_CARTWHEEL_CELL_H
        });
      }
      if (!this.textures.exists("ankhara_kick")) {
        this.load.spritesheet("ankhara_kick", "assets/sprites/ankhara/ankhara_kick.webp", {
          frameWidth: ANKHARA_CELL_SIZE,
          frameHeight: ANKHARA_CELL_SIZE
        });
      }
      for (const key of ["holly_spin_a", "holly_spin_b"]) {
        if (!this.textures.exists(key)) {
          this.load.spritesheet(key, `assets/sprites/holly/${key}.webp`, {
            frameWidth: HOLLY_CELL_SIZE,
            frameHeight: HOLLY_CELL_SIZE
          });
        }
      }
      for (const key of ["ivory_spin_a", "ivory_spin_b"]) {
        if (!this.textures.exists(key)) {
          this.load.spritesheet(key, `assets/sprites/ivory/${key}.webp`, {
            frameWidth: HOLLY_CELL_SIZE,
            frameHeight: HOLLY_CELL_SIZE
          });
        }
      }
    }
    getOriginFor(fighterId) {
      if (isWinterTwin(fighterId)) return [HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y];
      if (isAnkhara(fighterId)) return [ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y];
      if (isKeisha(fighterId)) return [KEISHA_ORIGIN_X, KEISHA_ORIGIN_Y];
      return [0.5, 0.96875];
    }
    getScaleFactorFor(fighterId) {
      if (isWinterTwin(fighterId)) return HOLLY_SCALE_FACTOR;
      if (isAnkhara(fighterId)) return ANKHARA_SCALE_FACTOR;
      if (isKeisha(fighterId)) return KEISHA_SCALE_FACTOR;
      return 1;
    }
    ensureSpotlightTexture() {
      if (this.textures.exists("menu_card_spotlight")) return;
      const size = 256;
      const tex = this.textures.createCanvas("menu_card_spotlight", size, size);
      if (!tex) return;
      const ctx = tex.getContext();
      ctx.clearRect(0, 0, size, size);
      const grad = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.04, size * 0.5, size * 0.48, size * 0.49);
      grad.addColorStop(0, "rgba(248, 250, 255, 0.58)");
      grad.addColorStop(0.38, "rgba(210, 222, 248, 0.36)");
      grad.addColorStop(0.72, "rgba(130, 122, 190, 0.14)");
      grad.addColorStop(1, "rgba(30, 24, 58, 0.0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      const topGrad = ctx.createLinearGradient(0, 0, 0, size * 0.45);
      topGrad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
      topGrad.addColorStop(1, "rgba(255, 255, 255, 0.0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, size, size * 0.45);
      tex.refresh();
    }
    getBgmTrackForFighter(fighterId) {
      if (isWinterTwin(fighterId)) return "bgm_frosted";
      if (isHeather(fighterId)) return "bgm_heather";
      if (isPrisma(fighterId)) return "bgm_prisma";
      if (isZelia(fighterId)) return "bgm_zelia";
      if (isSteampunkFighter(fighterId)) return "bgm_steampunk";
      if (isGothicNewFighter(fighterId)) return "bgm_gothic";
      return "bgm";
    }
    create() {
      inputManager.resetEdges();
      this.ensureSpotlightTexture();
      audio.setBgmTrack(this, this.getBgmTrackForFighter(FIGHTERS[this.selectedFighterIdx].id));
      this.events.on("resume", inputManager.resetEdges, inputManager);
      inputManager.onFirstGesture(() => audio.unlockAndStartBgm(this));
      if (window.game) {
        window.game.state.screen = "title";
        window.game.state.player = null;
        window.game.state.enemy = null;
      }
      this.bgImg = this.add.image(0, 0, "stage_12").setOrigin(0.5);
      this.bgDarken = this.add.rectangle(0, 0, 100, 100, 459790, 0.61);
      applyHiDpiCamera(this);
      const { width: initW, height: initH } = getLogicalSize(this);
      for (let i = 0; i < 18; i++) {
        const mote = this.add.circle(
          import_phaser10.default.Math.Between(0, initW),
          import_phaser10.default.Math.Between(0, initH),
          import_phaser10.default.Math.Between(2, 5),
          i % 2 === 0 ? 3462041 : 11032055,
          0.25
        );
        this.mistParticles.push({
          g: mote,
          vx: import_phaser10.default.Math.FloatBetween(-18, 18),
          baseAlpha: import_phaser10.default.Math.FloatBetween(0.15, 0.38)
        });
      }
      this.skullGlow = this.add.circle(0, 0, 28, 2278750, 0.35);
      this.skullIcon = this.add.image(0, 0, "hud_skull").setOrigin(0.5);
      this.titleText = this.add.text(0, 0, "DARK RODA", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "56px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 9
      }).setOrigin(0.5);
      this.officialTitle = this.add.text(0, 0, "THE OFFICIAL RODA GAME", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#f3dfb0"
      }).setOrigin(0.5);
      this.storyBox = this.add.rectangle(0, 0, 800, 56, 1183006, 0.95).setStrokeStyle(3, 591377, 1);
      this.storyText = this.add.text(0, 0, PHANTOM_STORY_INTRO, {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "11.5px",
        color: "#f7dfb2",
        align: "center",
        wordWrap: { width: 760 }
      }).setOrigin(0.5);
      this.previewPanel = this.add.rectangle(0, 0, 280, 320, 1511463, 0.93).setStrokeStyle(3.5, 591377, 1);
      this.previewSpotlight = this.add.image(0, 0, "menu_card_spotlight").setOrigin(0.5).setAlpha(0.95);
      this.previewSeal = this.add.graphics();
      this.previewFloorShadow = this.add.ellipse(0, 0, 128, 20, 591377, 0.48);
      this.previewSprite = this.add.sprite(0, 0, FIGHTERS[this.selectedFighterIdx].key, 0).setOrigin(0.5, 1);
      this.previewStage = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#ffdfa0"
      }).setOrigin(0.5);
      this.previewPower = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#ffe074"
      }).setOrigin(0.5);
      this.previewName = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "26px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 6
      }).setOrigin(0.5);
      this.previewTitle = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#fef3c7"
      }).setOrigin(0.5);
      this.previewBio = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "10.5px",
        color: "#e2e8f0",
        align: "center",
        wordWrap: { width: 250 }
      }).setOrigin(0.5);
      for (let i = 0; i < FIGHTERS.length; i++) {
        const f = FIGHTERS[i];
        const bg = this.add.rectangle(0, 0, 110, 82, 2629704, 0.96).setStrokeStyle(2.5, 5983626);
        const spotlight = this.add.image(0, 0, "menu_card_spotlight").setOrigin(0.5).setAlpha(0.82);
        const shadow = this.add.ellipse(0, 0, 68, 12, 591377, 0.42);
        const [ox, oy] = this.getOriginFor(f.id);
        const spr = this.add.sprite(0, 0, f.key, 0).setOrigin(ox, oy);
        const nameBar = this.add.rectangle(0, 0, 110, 20, 854300, 0.88);
        const lbl = this.add.text(0, 0, f.name, {
          fontFamily: "Bangers, Georgia, serif",
          fontSize: "15px",
          color: "#f8fafc",
          stroke: "#090611",
          strokeThickness: 3
        }).setOrigin(0.5);
        const initialKickTimer = i * 0.38 % 1.85;
        this.rosterSlots.push({
          bg,
          spotlight,
          shadow,
          sprite: spr,
          nameBar,
          label: lbl,
          baseY: 0,
          baseScale: 1,
          kickTimer: initialKickTimer,
          idx: i
        });
      }
      this.diffPanel = this.add.rectangle(0, 0, 220, 56, 1445928, 0.94).setStrokeStyle(3, 591377);
      this.diffLabel = this.add.text(0, 0, "DIFFICULTY", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "10.5px",
        color: "#fef3c7"
      }).setOrigin(0.5);
      this.diffEasyBtn = this.add.rectangle(0, 0, 86, 28, 1976635).setStrokeStyle(2, 591377);
      this.diffEasyTxt = this.add.text(0, 0, "EASY", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.diffNormalBtn = this.add.rectangle(0, 0, 92, 28, 1976635).setStrokeStyle(2, 591377);
      this.diffNormalTxt = this.add.text(0, 0, "NORMAL", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "12px",
        color: "#ffffff"
      }).setOrigin(0.5);
      this.seriesPanel = this.add.rectangle(0, 0, 220, 56, 1445928, 0.94).setStrokeStyle(3, 591377);
      this.seriesLabel = this.add.text(0, 0, "ROUNDS PER BOUT", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "10.5px",
        color: "#fef3c7"
      }).setOrigin(0.5);
      this.seriesValueTxt = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "18px",
        color: "#fde047",
        stroke: "#090611",
        strokeThickness: 3
      }).setOrigin(0.5);
      this.startBtn = this.add.rectangle(0, 0, 260, 56, 16436245).setStrokeStyle(3.5, 591377);
      this.startTxt = this.add.text(0, 0, `ENTER THE CASTLE   \u2022   ${TOTAL_FIGHTS} FIGHTS`, {
        fontFamily: "Bangers, Georgia, serif",
        fontSize: "21px",
        color: "#090611"
      }).setOrigin(0.5);
      this.ageBadge = this.add.text(0, 0, "17+", {
        fontFamily: "Bangers, Georgia, serif",
        color: "#ffd55a",
        stroke: "#230914",
        strokeThickness: 3
      }).setOrigin(0, 0.5);
      this.ageNotice = this.add.text(0, 0, "BLOODY VIOLENCE\nOCCULT HORROR", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#ffddcd"
      }).setOrigin(0, 0.5);
      this.rosterPage = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#fde047"
      }).setOrigin(1, 0.5);
      this.controlsBar = this.add.rectangle(0, 0, 1e3, 30, 591377, 0.92);
      this.controlsTxt = this.add.text(
        0,
        0,
        "D-PAD / LEFT STICK   SELECT     DOWN   MATCH OPTIONS     A / START   CONFIRM",
        {
          fontFamily: "ChakraPetch, sans-serif",
          fontSize: "10.5px",
          color: "#fef3c7",
          align: "center"
        }
      ).setOrigin(0.5);
      this.guidePlate = this.add.rectangle(0, 0, 100, 32, 3811680).setStrokeStyle(1.5, 11242475);
      this.guideBadge = this.add.text(0, 0, "X    RODA GUIDE", {
        fontFamily: "ChakraPetch, sans-serif",
        color: "#fff4cf"
      }).setOrigin(0.5);
      this.gamepadBadge = this.add.text(0, 0, "", {
        fontFamily: "ChakraPetch, sans-serif",
        fontSize: "11px",
        color: "#4ade80"
      }).setOrigin(1, 0.5);
      this.layout(initW, initH);
      this.onResizeBound = (size) => {
        applyHiDpiCamera(this);
        const { width, height } = getLogicalSizeFromResize(size);
        this.layout(width, height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.events.off("resume", inputManager.resetEdges, inputManager);
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
    }
    layout(w, h) {
      const compact = h < 500 || w < 860;
      const scaleBg = Math.max(w / 2048, h / 1024);
      this.bgImg.setPosition(w / 2, h / 2).setScale(scaleBg);
      this.bgDarken.setPosition(w / 2, h / 2).setSize(w, h);
      const unit = import_phaser10.default.Math.Clamp(Math.min(w / 1280, h / 720), 0.44, 1.7);
      const contentW = Math.min(w - 32 * unit, 1390 * unit);
      const leftEdge = (w - contentW) / 2;
      const headerY = 31 * unit;
      this.titleText.setFontSize(41 * unit).setPosition(Math.round(w / 2 + 23 * unit), 23 * unit);
      this.officialTitle.setFontSize(Math.max(9, 13 * unit)).setPosition(this.titleText.x, 50 * unit);
      const skullX = Math.round(this.titleText.x - Math.max(this.titleText.width, this.officialTitle.width) / 2 - 31 * unit);
      this.skullIcon.setPosition(skullX, headerY).setScale(0.19 * unit);
      this.skullGlow.setPosition(skullX, headerY).setRadius(23 * unit);
      this.ageBadge.setPosition(leftEdge, headerY).setFontSize(33 * unit);
      this.ageNotice.setPosition(this.ageBadge.x + this.ageBadge.width + 8 * unit, headerY).setFontSize(Math.max(8, 13 * unit));
      this.rosterPage.setPosition(w - leftEdge, headerY + 10 * unit).setFontSize(Math.max(10, 16 * unit));
      this.gamepadBadge.setPosition(w - leftEdge, headerY - 10 * unit).setFontSize(Math.max(9, 14 * unit));
      const storyY = 83 * unit;
      const storyH = 40 * unit;
      this.storyBox.setPosition(Math.round(w / 2), storyY).setSize(contentW, storyH).setStrokeStyle(1.5 * unit, 10253110);
      this.storyText.setPosition(Math.round(w / 2), storyY).setFontSize(Math.max(10, 15 * unit)).setWordWrapWidth(contentW - 26 * unit);
      this.storyText.setScale(Math.min(1, (storyH - 4 * unit) / this.storyText.height));
      const topBand = storyY + storyH / 2 + 13 * unit;
      const availH = h - topBand - 130 * unit;
      const prevW = Math.round(contentW * 0.335);
      const prevX = Math.round(leftEdge + prevW / 2);
      const prevY = Math.round(topBand + availH / 2);
      this.previewPanel.setPosition(prevX, prevY).setSize(prevW, availH);
      const portraitH = availH - 164 * unit;
      this.previewSpotlight.setPosition(prevX, topBand + portraitH * 0.52).setDisplaySize(prevW, portraitH * 1.04);
      this.previewStage.setPosition(prevX, topBand + 17 * unit).setFontSize(Math.max(10, 14 * unit));
      this.previewSpriteBaseY = Math.round(topBand + portraitH - 10 * unit);
      this.previewFloorShadow.setPosition(prevX, this.previewSpriteBaseY - 2 * unit).setSize(Math.round(prevW * 0.42), 16 * unit);
      this.previewSprite.setPosition(prevX, this.previewSpriteBaseY);
      this.previewName.setPosition(prevX, topBand + portraitH + 18 * unit).setFontSize(34 * unit);
      this.previewTitle.setPosition(prevX, topBand + portraitH + 51 * unit).setFontSize(Math.max(10, 15 * unit));
      this.previewBio.setPosition(prevX, topBand + portraitH + 97 * unit).setFontSize(Math.max(10, 14 * unit)).setWordWrapWidth(prevW - 28 * unit);
      this.previewPower.setPosition(prevX, topBand + availH - 20 * unit).setFontSize(Math.max(10, 15 * unit));
      const gridGap = Math.round(10 * unit);
      const gridLeft = leftEdge + prevW + 16 * unit;
      const gridW = contentW - prevW - 16 * unit;
      const cols = COLUMNS;
      const rows = Math.ceil(Math.min(PAGE_SIZE, this.rosterSlots.length) / cols);
      const cellW = (gridW - gridGap * (cols - 1)) / cols;
      const cellH = (availH - gridGap * (rows - 1)) / rows;
      const nameBarH = 30 * unit;
      const slotSprScale = Math.min((cellH - nameBarH - 10 * unit) / 248, cellW * 0.94 / 256);
      for (let i = 0; i < this.rosterSlots.length; i++) {
        const localIdx = i % PAGE_SIZE;
        const col = localIdx % cols;
        const row = Math.floor(localIdx / cols);
        const pageCount = Math.min(PAGE_SIZE, this.rosterSlots.length - i + localIdx);
        const itemsInRow = Math.min(cols, pageCount - row * cols);
        const rowOffsetY = pageCount <= cols && rows > 1 ? (cellH + gridGap) / 2 : 0;
        const rowW = itemsInRow * cellW + (itemsInRow - 1) * gridGap;
        const rowOffsetX = (gridW - rowW) / 2;
        const cx = Math.round(gridLeft + rowOffsetX + col * (cellW + gridGap) + cellW / 2);
        const cy = Math.round(topBand + rowOffsetY + row * (cellH + gridGap) + cellH / 2);
        const slot = this.rosterSlots[i];
        const fId = FIGHTERS[i].id;
        slot.bg.setPosition(cx, cy).setSize(cellW, cellH);
        slot.spotlight.setPosition(cx, Math.round(cy - nameBarH * 0.42)).setDisplaySize(cellW * 0.96, (cellH - nameBarH) * 1.05);
        const feetY = Math.round(cy + cellH / 2 - nameBarH - 2 * unit);
        slot.baseY = feetY;
        const slotScale = slotSprScale * this.getScaleFactorFor(fId);
        const [ox, oy] = this.getOriginFor(fId);
        slot.baseScale = slotScale;
        slot.shadow.setPosition(cx, feetY - 1).setSize(Math.round(Math.min(cellW * 0.42, 74)), compact ? 8 : 11);
        slot.sprite.setOrigin(ox, oy).setPosition(cx, feetY).setScale(slotScale);
        const barY2 = Math.round(cy + cellH / 2 - nameBarH / 2 - 1);
        slot.nameBar.setPosition(cx, barY2).setSize(Math.max(10, cellW - 4), nameBarH);
        slot.label.setPosition(cx, barY2).setFontSize(Math.max(11, 19 * unit));
        slot.label.setScale(Math.min(1, Math.max(1, cellW - 10) / slot.label.width));
      }
      const actionY = h - 86 * unit;
      const panelH = 58 * unit;
      const rowGap = contentW * 0.012;
      const diffW = contentW * 0.28;
      const seriesW = contentW * 0.28;
      const startW = contentW - diffW - seriesW - rowGap * 2;
      const diffX = leftEdge + diffW / 2;
      this.diffPanel.setPosition(diffX, actionY).setSize(diffW, panelH);
      this.diffLabel.setPosition(diffX, actionY - panelH * 0.28).setFontSize(Math.max(9, 13 * unit));
      const subBtnW = Math.max(40, diffW * 0.44);
      const subBtnH = 27 * unit;
      this.diffEasyBtn.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
      this.diffEasyTxt.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(Math.max(9, 14 * unit));
      this.diffNormalBtn.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
      this.diffNormalTxt.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(Math.max(9, 14 * unit));
      const seriesX = leftEdge + diffW + rowGap + seriesW / 2;
      this.seriesPanel.setPosition(seriesX, actionY).setSize(seriesW, panelH);
      this.seriesLabel.setPosition(seriesX, actionY - panelH * 0.26).setFontSize(Math.max(9, 13 * unit));
      this.seriesValueTxt.setPosition(seriesX, actionY + panelH * 0.15).setFontSize(Math.max(12, 21 * unit));
      const startX = leftEdge + diffW + rowGap + seriesW + rowGap + startW / 2;
      this.startBtn.setPosition(startX, actionY).setSize(startW, panelH);
      this.startTxt.setPosition(startX, actionY).setFontSize(Math.max(14, 24 * unit));
      this.startTxt.setScale(Math.min(1, (startW - 20) / this.startTxt.width));
      const barY = h - 24 * unit;
      const guideW = 206 * unit;
      this.controlsBar.setPosition(w / 2, barY).setSize(w, 48 * unit);
      this.guidePlate.setPosition(w - leftEdge - guideW / 2, barY).setSize(guideW, 34 * unit);
      this.guideBadge.setPosition(this.guidePlate.x, barY).setFontSize(Math.max(10, 16 * unit));
      this.controlsTxt.setPosition(w / 2 - guideW / 2, barY).setFontSize(Math.max(10, 15 * unit));
      this.refreshVisuals();
    }
    refreshVisuals() {
      const f = FIGHTERS[this.selectedFighterIdx];
      const { width, height } = getLogicalSize(this);
      const unit = import_phaser10.default.Math.Clamp(Math.min(width / 1280, height / 720), 0.44, 1.7);
      const prevW = this.previewPanel.width;
      const portraitH = this.previewPanel.height - 164 * unit;
      const sprScale = Math.min((portraitH - 42 * unit) / 248, prevW * 0.91 / 256);
      audio.setBgmTrack(this, this.getBgmTrackForFighter(f.id));
      const [pox, poy] = this.getOriginFor(f.id);
      this.previewSpriteBaseScale = sprScale * this.getScaleFactorFor(f.id);
      this.previewSprite.setTexture(f.key, 0).setOrigin(pox, poy).setScale(this.previewSpriteBaseScale);
      this.previewName.setText(f.name).setColor("#ffe37a");
      this.previewTitle.setText(f.title);
      this.previewBio.setText(f.bio);
      this.previewPower.setText("A    \u2022    " + f.kickName);
      const stage = STAGES.find((s) => s.id === FIGHTER_HOME_STAGE_ID[f.id]);
      this.previewStage.setText(stage ? stage.name.toUpperCase() : "DARK RODA");
      for (const label of [this.previewName, this.previewStage, this.previewTitle, this.previewPower]) {
        label.setScale(Math.min(1, (prevW - 16 * unit) / label.width));
      }
      this.previewBio.setScale(Math.min(1, 59 * unit / this.previewBio.height));
      this.previewPanel.setStrokeStyle(2.5 * unit, f.accentColor);
      this.previewSpotlight.setTint(f.accentColor).setAlpha(0.76);
      const seal = this.previewSeal;
      const px = this.previewPanel.x;
      const py = this.previewSpriteBaseY;
      const bottom = this.previewPanel.y + this.previewPanel.height / 2;
      seal.clear().lineStyle(1.6 * unit, f.accentColor, 0.83);
      seal.strokeEllipse(px, py - 3 * unit, prevW * 0.76, 29 * unit);
      seal.lineStyle(1 * unit, 16768899, 0.52).strokeEllipse(px, py - 3 * unit, prevW * 0.68, 22 * unit);
      seal.lineBetween(px - prevW * 0.42, bottom - 39 * unit, px + prevW * 0.42, bottom - 39 * unit);
      const page = Math.floor(this.selectedFighterIdx / PAGE_SIZE);
      const pages = Math.ceil(FIGHTERS.length / PAGE_SIZE);
      this.rosterPage.setText(pages > 1 ? `LB    \u2039    PAGE ${page + 1} / ${pages}    \u203A    RB` : "");
      this.controlsTxt.setText(this.focusSection === "roster" ? "D-PAD / STICK    SELECT       LB / RB    PAGES       DOWN    OPTIONS       A / START    BEGIN" : "LEFT / RIGHT    CHANGE       UP / DOWN    OPTIONS       B    ROSTER       A / START    CONFIRM");
      this.controlsTxt.setScale(Math.min(1, (width - 266 * unit) / this.controlsTxt.width));
      for (const slot of this.rosterSlots) {
        const visible = Math.floor(slot.idx / PAGE_SIZE) === page;
        for (const part of [slot.bg, slot.spotlight, slot.shadow, slot.sprite, slot.nameBar, slot.label]) {
          part.setVisible(visible);
        }
        if (!visible) continue;
        const isSelected = slot.idx === this.selectedFighterIdx;
        const fighter = FIGHTERS[slot.idx];
        if (isSelected) {
          slot.bg.setFillStyle(3286084, 0.98);
          slot.bg.setStrokeStyle(
            this.focusSection === "roster" ? 4 : 3,
            this.focusSection === "roster" ? 16638023 : fighter.accentColor
          );
          slot.spotlight.setAlpha(1);
          slot.nameBar.setFillStyle(16766276, 1);
          slot.label.setColor("#1b1026").setStroke("#ffdf6c", 1);
        } else {
          slot.bg.setFillStyle(1643308, 0.89);
          slot.bg.setStrokeStyle(2, 5983626);
          slot.spotlight.setAlpha(0.82);
          slot.nameBar.setFillStyle(854300, 0.88);
          slot.label.setColor("#fff2d1").setStroke("#090611", 3);
        }
      }
      this.diffPanel.setStrokeStyle(
        this.focusSection === "difficulty" ? 3.5 : 2.5,
        this.focusSection === "difficulty" ? 16638023 : 591377
      );
      this.diffEasyBtn.setFillStyle(this.difficulty === "easy" ? 1483594 : 1976635);
      this.diffEasyBtn.setStrokeStyle(2, this.difficulty === "easy" ? 16638023 : 591377);
      this.diffNormalBtn.setFillStyle(this.difficulty === "normal" ? 14427686 : 1976635);
      this.diffNormalBtn.setStrokeStyle(2, this.difficulty === "normal" ? 16638023 : 591377);
      this.seriesPanel.setStrokeStyle(
        this.focusSection === "series" ? 3.5 : 2.5,
        this.focusSection === "series" ? 16638023 : 591377
      );
      this.seriesLabel.setText("ROUNDS PER BOUT");
      this.seriesValueTxt.setText(`< ${SERIES_OPTIONS[this.seriesIdx].label} >`);
      this.startTxt.setText(`ENTER THE CASTLE   \u2022   ${TOTAL_FIGHTS} FIGHTS`);
      this.startBtn.setFillStyle(this.focusSection === "start" ? 16707722 : 16436245);
      this.startBtn.setStrokeStyle(this.focusSection === "start" ? 4 : 3, this.focusSection === "start" ? 16777215 : 591377);
    }
    getPreviewKickTiming(fighterId, isSlot) {
      const guardSec = GINGA_PERIOD;
      if (isRuby(fighterId)) return { guardSec, kickSec: RUBY_KICK_TOTAL_MS / 1e3 };
      const sigKick = getSignatureKickConfig(fighterId);
      if (sigKick) return { guardSec, kickSec: sigKick.totalMs / 1e3 };
      if (isAmber(fighterId)) return { guardSec, kickSec: AMBER_CARTWHEEL_TOTAL_MS / 1e3 };
      return { guardSec, kickSec: isSlot ? 1 : 0.95 };
    }
    getRubyTimelineStep(elapsedMs) {
      let acc = 0;
      for (let i = 0; i < RUBY_KICK_TIMELINE.length; i++) {
        acc += RUBY_KICK_TIMELINE[i].durationMs;
        if (elapsedMs < acc) return RUBY_KICK_TIMELINE[i];
      }
      return RUBY_KICK_TIMELINE[RUBY_KICK_TIMELINE.length - 1];
    }
    getAmberTimelineStep(elapsedMs) {
      let acc = 0;
      for (let i = 0; i < AMBER_CARTWHEEL_TIMELINE.length; i++) {
        acc += AMBER_CARTWHEEL_TIMELINE[i].durationMs;
        if (elapsedMs < acc) return AMBER_CARTWHEEL_TIMELINE[i];
      }
      return AMBER_CARTWHEEL_TIMELINE[AMBER_CARTWHEEL_TIMELINE.length - 1];
    }
    animateFighterKick(sprite, fighter, cycleTimer, baseY, baseScale, liftPx, realTimeMs, guardSec, kickSec) {
      const setTexFrame = (key, frame) => {
        if (sprite.texture.key !== key) {
          sprite.setTexture(key, frame);
        } else if (sprite.frame.name !== String(frame)) {
          sprite.setFrame(frame);
        }
      };
      const sigKick = getSignatureKickConfig(fighter.id);
      const gingaKey = "ginga_" + fighter.id;
      if (cycleTimer < guardSec) {
        sprite.y = baseY;
        if (this.textures.exists(gingaKey)) {
          const frame = Math.floor(cycleTimer * 4 / GINGA_PERIOD) % 4;
          const scale = baseScale / this.getScaleFactorFor(fighter.id) * (212 / 188);
          setTexFrame(gingaKey, frame);
          sprite.setOrigin(0.5, 240 / 256).setScale(scale);
          return;
        }
        if (sprite.texture.key === "fighter_08_cartwheel" || sigKick && sprite.texture.key === sigKick.textureKey) {
          const [ox, oy] = this.getOriginFor(fighter.id);
          sprite.setOrigin(ox, oy).setScale(baseScale);
        }
        if (isWinterTwin(fighter.id)) {
          const guardFrame = Math.floor(realTimeMs / 180) % 4;
          setTexFrame(fighter.key, guardFrame);
        } else if (isAnkhara(fighter.id)) {
          setTexFrame(fighter.key, 0);
        } else if (isKeisha(fighter.id) || isCustomMoveFighter(fighter.id)) {
          const gingaFrame = Math.sin(realTimeMs * 45e-4) > 0.2 ? 11 : 0;
          setTexFrame(fighter.key, gingaFrame);
        } else {
          const inhale = Math.sin(realTimeMs * 45e-4 + fighter.id) > 0.15;
          const blinking = (realTimeMs + fighter.id * 370) % 2900 < 130;
          const idleFrame = inhale ? blinking ? 13 : 12 : blinking ? 11 : 0;
          setTexFrame(fighter.key, idleFrame);
        }
        return;
      }
      if (sprite.texture.key === gingaKey) {
        const [ox, oy] = this.getOriginFor(fighter.id);
        sprite.setOrigin(ox, oy).setScale(baseScale);
      }
      const kickElapsedMs = Math.max(0, (cycleTimer - guardSec) * 1e3);
      const prog = import_phaser10.default.Math.Clamp((cycleTimer - guardSec) / kickSec, 0, 0.999);
      if (isWinterTwin(fighter.id)) {
        const prefix = fighter.id === IVORY_FIGHTER_ID ? "ivory" : "holly";
        const spinA = `${prefix}_spin_a`;
        const spinB = `${prefix}_spin_b`;
        if (this.textures.exists(spinA) && this.textures.exists(spinB)) {
          const seq = [
            [spinA, 0],
            [spinA, 1],
            [spinA, 2],
            [spinA, 3],
            [spinB, 1],
            [spinB, 2],
            [spinB, 3],
            [spinB, 0]
          ];
          const idx = Math.floor(prog * seq.length) % seq.length;
          const [texKey, frame] = seq[idx];
          setTexFrame(texKey, frame);
          sprite.y = Math.round(baseY - Math.sin(prog * Math.PI) * liftPx);
        } else {
          setTexFrame(fighter.key, Math.floor(realTimeMs / 160) % 4);
          sprite.y = baseY;
        }
      } else if (isAnkhara(fighter.id)) {
        if (this.textures.exists("ankhara_kick")) {
          const spinFrame = Math.floor(prog * 8) % 4;
          setTexFrame("ankhara_kick", spinFrame);
          sprite.y = baseY;
        } else {
          setTexFrame(fighter.key, 0);
          sprite.y = baseY;
        }
      } else if (isRuby(fighter.id) && this.textures.exists("fighter_06_kick")) {
        const step = this.getRubyTimelineStep(kickElapsedMs);
        setTexFrame("fighter_06_kick", step.frame);
        sprite.y = Math.round(baseY - step.airLift * liftPx);
      } else if (sigKick && this.textures.exists(sigKick.textureKey)) {
        const { step } = getSignatureKickStep(sigKick, kickElapsedMs);
        setTexFrame(sigKick.textureKey, step.frame);
        sprite.setOrigin(sigKick.originX, sigKick.originY).setScale(baseScale);
        sprite.y = Math.round(baseY - step.airLift * liftPx);
      } else if (isAmber(fighter.id) && this.textures.exists("fighter_08_cartwheel")) {
        const step = this.getAmberTimelineStep(kickElapsedMs);
        const cartwheelScale = 212 * baseScale / AMBER_CARTWHEEL_STAND_H;
        const originX = (AMBER_CARTWHEEL_ANCHOR_X + step.offsetPx) / AMBER_CARTWHEEL_CELL_W;
        const originY = AMBER_CARTWHEEL_FLOOR_Y / AMBER_CARTWHEEL_CELL_H;
        setTexFrame("fighter_08_cartwheel", step.frame);
        sprite.setOrigin(originX, originY).setScale(cartwheelScale);
        sprite.y = baseY;
      } else {
        const stdKickFrames = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8];
        const frame = stdKickFrames[Math.min(stdKickFrames.length - 1, Math.floor(prog * stdKickFrames.length))];
        setTexFrame(fighter.key, frame);
        sprite.y = baseY;
      }
    }
    launchArcade() {
      if (this.starting) return;
      this.starting = true;
      audio.playSfx(this, "menu_confirm", 0.8);
      const playerId = FIGHTERS[this.selectedFighterIdx].id;
      const run = {
        playerFighterId: playerId,
        gameMode: "arcade",
        difficulty: this.difficulty,
        seriesMode: SERIES_OPTIONS[this.seriesIdx].mode,
        fightIndex: 0,
        wins: 0,
        losses: 0,
        totalKicksLanded: 0,
        totalBlocks: 0,
        finalChallengerId: playerId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID
      };
      this.scene.start("FightScene", { run });
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      const pulse = 0.25 + 0.2 * Math.sin(_time * 5e-3);
      this.skullGlow.setAlpha(pulse);
      const { width: viewW, height: viewH } = getLogicalSize(this);
      for (const m of this.mistParticles) {
        m.g.x += m.vx * dt;
        m.g.y -= 10 * dt;
        m.g.setAlpha(m.baseAlpha + 0.1 * Math.sin(_time * 3e-3 + m.g.x));
        if (m.g.y < -10) m.g.y = viewH + 10;
        if (m.g.x < -10) m.g.x = viewW + 10;
        if (m.g.x > viewW + 10) m.g.x = -10;
      }
      const sel = FIGHTERS[this.selectedFighterIdx];
      if (sel) {
        const { guardSec: previewGuardSec, kickSec: previewKickSec } = this.getPreviewKickTiming(sel.id, false);
        const previewCycle = previewGuardSec + previewKickSec;
        this.previewKickTimer = (this.previewKickTimer + dt) % previewCycle;
        this.animateFighterKick(
          this.previewSprite,
          sel,
          this.previewKickTimer,
          this.previewSpriteBaseY,
          this.previewSpriteBaseScale,
          12,
          _time,
          previewGuardSec,
          previewKickSec
        );
      }
      for (const slot of this.rosterSlots) {
        if (!slot.bg.visible) continue;
        const f = FIGHTERS[slot.idx];
        if (!f) continue;
        const { guardSec: slotGuardSec, kickSec: slotKickSec } = this.getPreviewKickTiming(f.id, true);
        const slotCycle = slotGuardSec + slotKickSec;
        slot.kickTimer = (slot.kickTimer + dt) % slotCycle;
        this.animateFighterKick(
          slot.sprite,
          f,
          slot.kickTimer,
          slot.baseY,
          slot.baseScale,
          5,
          _time,
          slotGuardSec,
          slotKickSec
        );
      }
      const inp = inputManager.poll();
      this.gamepadBadge.setText(inp.gamepadConnected ? FIGHTERS.length + " FIGHTERS" : "");
      if (this.starting) return;
      if (inp.comboJustPressed === 1 && inp.gamepadConnected) {
        inputManager.resetEdges();
        this.scene.launch("GuideScene", { fighterId: FIGHTERS[this.selectedFighterIdx].id });
        this.scene.pause();
        return;
      }
      let changed = false;
      const prevSelected = this.selectedFighterIdx;
      const localIdx = prevSelected % PAGE_SIZE;
      const pageStart = prevSelected - localIdx;
      const pageEnd = Math.min(pageStart + PAGE_SIZE, FIGHTERS.length);
      const pages = Math.ceil(FIGHTERS.length / PAGE_SIZE);
      if (this.focusSection !== "roster" && inp.backJustPressed) {
        this.focusSection = "roster";
        changed = true;
      } else if (this.focusSection === "roster") {
        if (pages > 1 && (inp.evadeJustPressed || inp.comboJustPressed === 3)) {
          const delta2 = inp.evadeJustPressed ? -1 : 1;
          const page = (pageStart / PAGE_SIZE + delta2 + pages) % pages;
          this.selectedFighterIdx = Math.min(FIGHTERS.length - 1, page * PAGE_SIZE + localIdx);
          changed = true;
        } else if (inp.rightJustPressed || inp.leftJustPressed) {
          const delta2 = inp.rightJustPressed ? 1 : -1;
          this.selectedFighterIdx = (prevSelected + delta2 + FIGHTERS.length) % FIGHTERS.length;
          changed = true;
        } else if (inp.downJustPressed) {
          if (localIdx < COLUMNS && pageEnd > pageStart + COLUMNS) {
            this.selectedFighterIdx = Math.min(pageEnd - 1, prevSelected + COLUMNS);
          } else {
            this.focusSection = "difficulty";
          }
          changed = true;
        } else if (inp.upJustPressed && localIdx >= COLUMNS) {
          this.selectedFighterIdx -= COLUMNS;
          changed = true;
        } else if (inp.confirmJustPressed) {
          audio.unlockAndStartBgm(this);
          this.launchArcade();
          return;
        }
      } else if (this.focusSection === "difficulty") {
        if (inp.leftJustPressed || inp.rightJustPressed) {
          this.difficulty = this.difficulty === "easy" ? "normal" : "easy";
          changed = true;
        } else if (inp.upJustPressed) {
          this.focusSection = "roster";
          changed = true;
        } else if (inp.downJustPressed) {
          this.focusSection = "series";
          changed = true;
        } else if (inp.confirmJustPressed) {
          this.focusSection = "start";
          changed = true;
        }
      } else if (this.focusSection === "series") {
        if (inp.rightJustPressed) {
          this.seriesIdx = (this.seriesIdx + 1) % SERIES_OPTIONS.length;
          changed = true;
        } else if (inp.leftJustPressed) {
          this.seriesIdx = (this.seriesIdx + SERIES_OPTIONS.length - 1) % SERIES_OPTIONS.length;
          changed = true;
        } else if (inp.upJustPressed) {
          this.focusSection = "difficulty";
          changed = true;
        } else if (inp.downJustPressed || inp.confirmJustPressed) {
          this.focusSection = "start";
          changed = true;
        }
      } else if (this.focusSection === "start") {
        if (inp.upJustPressed || inp.leftJustPressed) {
          this.focusSection = "series";
          changed = true;
        } else if (inp.confirmJustPressed) {
          audio.unlockAndStartBgm(this);
          this.launchArcade();
          return;
        }
      }
      if (changed) {
        if (this.selectedFighterIdx !== prevSelected) {
          this.previewKickTimer = 0.35;
        }
        audio.unlockAndStartBgm(this);
        audio.playSfx(this, "menu_move", 0.55);
        this.refreshVisuals();
      }
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const renderer = game.renderer;
    const nodes = renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser11.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser11.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  function bootGame() {
    installHiDpiTextPatch();
    const dpr = updateActiveDpr();
    const cssW = Math.max(1, Math.floor(window.innerWidth));
    const cssH = Math.max(1, Math.floor(window.innerHeight));
    const config = {
      type: import_phaser11.default.AUTO,
      parent: "game-root",
      input: { keyboard: false, mouse: false, touch: false, gamepad: false },
      width: Math.round(cssW * dpr),
      height: Math.round(cssH * dpr),
      backgroundColor: "#090611",
      scale: {
        mode: import_phaser11.default.Scale.NONE,
        autoCenter: import_phaser11.default.Scale.NO_CENTER,
        zoom: 1 / dpr
      },
      render: {
        antialias: true,
        roundPixels: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [BootScene, SplashScene, MenuScene, FightScene, EndingComicScene, EndingScene, GuideScene]
    };
    const game = new import_phaser11.default.Game(config);
    const syncHiDpiSize = () => {
      if (!game.isBooted || !game.scale || !game.canvas) return;
      const nextDpr = updateActiveDpr();
      const nextCssW = Math.max(1, Math.floor(window.innerWidth));
      const nextCssH = Math.max(1, Math.floor(window.innerHeight));
      const physW = Math.round(nextCssW * nextDpr);
      const physH = Math.round(nextCssH * nextDpr);
      if (game.scale.width !== physW || game.scale.height !== physH || Math.abs(game.scale.zoom - 1 / nextDpr) > 1e-4) {
        game.scale.setZoom(1 / nextDpr);
        game.scale.resize(physW, physH);
      }
      game.canvas.style.width = `${nextCssW}px`;
      game.canvas.style.height = `${nextCssH}px`;
      game.scale.updateBounds();
      for (const sc of game.scene.getScenes(true)) {
        applyHiDpiCamera(sc);
      }
    };
    game.events.once("ready", () => {
      syncHiDpiSize();
      window.addEventListener("resize", syncHiDpiSize);
      window.visualViewport?.addEventListener("resize", syncHiDpiSize);
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
        canvas.addEventListener("webglcontextrestored", () => {
          syncHiDpiSize();
        });
      }
    });
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 2,
        fightNumber: 1,
        totalFights: TOTAL_FIGHTS,
        wins: 0,
        losses: 0,
        difficulty: "normal",
        player: null,
        enemy: null
      },
      sim(seconds) {
        const fight = game.scene.getScene("FightScene");
        if (fight && fight.scene.isActive()) {
          const steps = Math.max(1, Math.round(seconds * 60));
          for (let i = 0; i < steps; i++) {
            fight.stepSimulation(1 / 60);
          }
        }
      },
      pause() {
        game.loop.sleep();
      },
      resume() {
        game.loop.wake();
      },
      startQuickMatch(fighterId = 1, difficulty = "normal") {
        game.scene.stop("SplashScene");
        game.scene.stop("GuideScene");
        game.scene.stop("EndingComicScene");
        game.scene.stop("MenuScene");
        game.scene.stop("EndingScene");
        const run = {
          playerFighterId: fighterId,
          gameMode: "arcade",
          difficulty,
          seriesMode: "auto",
          fightIndex: 0,
          wins: 0,
          losses: 0,
          totalKicksLanded: 0,
          totalBlocks: 0,
          finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID
        };
        game.scene.start("FightScene", { run });
      },
      jumpToStage(stageId, fighterId = 1) {
        const idx = Math.max(0, Math.min(25, Math.floor(stageId) - 1));
        game.scene.stop("SplashScene");
        game.scene.stop("GuideScene");
        game.scene.stop("EndingComicScene");
        game.scene.stop("MenuScene");
        game.scene.stop("EndingScene");
        game.scene.start("FightScene", {
          run: {
            playerFighterId: fighterId,
            gameMode: "arcade",
            difficulty: "normal",
            seriesMode: "auto",
            fightIndex: idx,
            wins: idx,
            losses: 0,
            totalKicksLanded: idx * 10,
            totalBlocks: 0,
            finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID
          }
        });
      },
      jumpToFinalBoss(fighterId = 1) {
        game.scene.stop("SplashScene");
        game.scene.stop("GuideScene");
        game.scene.stop("EndingComicScene");
        game.scene.stop("MenuScene");
        game.scene.stop("EndingScene");
        game.scene.start("FightScene", {
          run: {
            playerFighterId: fighterId,
            gameMode: "arcade",
            difficulty: "normal",
            seriesMode: "auto",
            fightIndex: TOTAL_FIGHTS - 1,
            wins: TOTAL_FIGHTS - 1,
            losses: 0,
            totalKicksLanded: (TOTAL_FIGHTS - 1) * 10,
            totalBlocks: 0,
            finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID
          }
        });
      },
      jumpToEnding(fighterId = 1, finalChallengerId, wins, losses) {
        game.scene.stop("SplashScene");
        game.scene.stop("GuideScene");
        game.scene.stop("EndingComicScene");
        game.scene.stop("MenuScene");
        game.scene.stop("FightScene");
        game.scene.start("EndingScene", {
          run: {
            playerFighterId: fighterId,
            gameMode: "arcade",
            difficulty: "normal",
            seriesMode: "auto",
            fightIndex: TOTAL_FIGHTS,
            wins: wins ?? TOTAL_FIGHTS,
            losses: losses ?? 2,
            totalKicksLanded: TOTAL_FIGHTS * 10,
            totalBlocks: 0,
            finalChallengerId: finalChallengerId ?? (fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID)
          }
        });
      }
    };
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(bootGame).catch(bootGame);
  } else {
    bootGame();
  }
})();
