export interface TempoInfo {
  bpm: number;
  possibleDoubleTime?: number;
  possibleHalfTime?: number;
  feel: string; // e.g. "straight", "swung", "laid-back", "pushed"
  confidence: number;
}

export interface KeyHarmonyInfo {
  estimatedKey: string; // e.g. "D Minor", "F# Major"
  tonality: string; // e.g. "minor", "major", "modal"
  character: string; // e.g. "soulful", "dark", "gospel-influenced", "chromatic"
  chordMovement: string;
  harmonicRhythm: string;
  complexity: "simple" | "moderate" | "rich" | "complex";
  confidence: number;
}

export interface DrumInfo {
  kickCharacter: string; // e.g. "short and heavy", "boomy 808", "punchy vintage"
  snareCharacter: string; // e.g. "dry and dirty", "clapped layer", "crisp rimshot"
  hiHatDensity: string; // e.g. "sparse 8th notes", "fast 16th triplets", "swung open hats"
  percussion: string;
  quantization: "hard quantized" | "loose human timing" | "swung pocket";
  texture: string; // e.g. "sampled vinyl", "clean digital", "saturated tape"
  explanation: string;
}

export interface BassInfo {
  type: string; // e.g. "sub-bass", "electric bass", "808", "upright-style", "synth bass"
  movement: string; // e.g. "holds long root notes", "melodic walking bass", "syncopated bounces"
  relationshipWithKick: string;
  attackSustain: string;
  explanation: string;
}

export interface InstrumentInfo {
  primary: string[]; // e.g. ["Rhodes-style electric piano", "Strings"]
  soundFamilies: string[];
  sampledFeel: boolean;
  liveFeel: boolean;
}

export interface TextureInfo {
  qualities: string[]; // e.g. ["warm", "dusty", "saturated", "spacious"]
  artifacts: string[]; // e.g. ["vinyl crackle", "tape hiss", "filtering"]
  reverbDelay: string;
}

export interface SectionTimeline {
  timestamp: string; // e.g. "0:00"
  sectionName: string; // e.g. "Intro", "Main Beat", "Hook Change"
  description: string;
}

export interface MixInfo {
  lowEndBalance: string;
  vocalSpace: string; // e.g. "wide open midrange", "dense instrument layer"
  stereoWidth: string;
  brightness: string;
  perceivedLoudness: string;
}

export interface BeatDNA {
  id: string;
  title: string;
  sourceType: "youtube" | "upload" | "head" | "producer";
  youtubeUrl?: string;
  thumbnailUrl?: string;
  tempo: TempoInfo;
  keyHarmony: KeyHarmonyInfo;
  drums: DrumInfo;
  bass: BassInfo;
  instruments: InstrumentInfo;
  texture: TextureInfo;
  arrangement: SectionTimeline[];
  mix: MixInfo;
  mood: string[]; // e.g. ["soulful", "reflective", "dark"]
  genreEra: string; // e.g. "1990s East Coast boom-bap"
  simpleSummary: string; // What I'm Hearing in studio terms
  thirdGradeSummary?: string; // 3rd grade level version for non-musicians
  whyItWorks: string; // Producer cause and effect explanation
  thirdGradeWhyItWorks?: string; // 3rd grade level version of why the beat works
  fullBreakdown: {
    rhythm: { summary: string; technicalDetail: string; thirdGrade?: string };
    drums: { summary: string; technicalDetail: string; thirdGrade?: string };
    bass: { summary: string; technicalDetail: string; thirdGrade?: string };
    harmony: { summary: string; technicalDetail: string; thirdGrade?: string };
    instruments: { summary: string; technicalDetail: string; thirdGrade?: string };
    arrangement: { summary: string; technicalDetail: string; thirdGrade?: string };
    mix: { summary: string; technicalDetail: string; thirdGrade?: string };
  };
  confidenceScores: {
    bpm: number;
    key: number;
    drums: number;
    harmony: number;
    overall: number;
  };
  createdAt: string;
}

export interface TraitEvidence {
  trait: string;
  type: "documented" | "inferred";
  sources: string[];
  confidence: number;
}

export interface ProducerEra {
  eraName: string; // e.g. "N.W.A & Early Ruthless", "Death Row G-Funk", "2001 Era", "Aftermath Modern"
  years?: string;
  description: string;
  keyCharacteristics: string[];
}

export interface ProducerDNA {
  producer: string;
  eras: ProducerEra[];
  selectedEra?: string;
  genres: string[];
  signatureTechniques: string[];
  rhythm: { feel: string; swing: string };
  drums: { kick: string; snare: string; hats: string; texture: string };
  sampling: { style: string; density: string };
  bass: { type: string; behavior: string };
  harmony: { complexity: string; influences: string[] };
  instrumentation: { coreElements: string[]; liveVsSampled: string };
  arrangement: { style: string; dynamicDensity: string };
  texture: { character: string; saturation: string };
  mix: { characteristics: string };
  traitEvidence: TraitEvidence[];
  sources: string[];
  confidence: number;
}

export interface LockedTrait {
  id: string;
  key: string; // e.g. "drums", "bass", "groove", "bpm"
  name: string; // e.g. "Dirty Boom-Bap Drums"
  value: string | object;
  lockedAt: string;
}

export interface TraitOwnership {
  [layerKey: string]: string; // e.g. drums: "DJ Premier influence", harmony: "Quincy Jones influence"
}

export interface SoundDNA {
  id: string;
  title: string;
  tempo: {
    targetBpm: number;
    range: [number, number];
    feel: string;
  };
  mood: string[];
  rhythm: {
    feel: string;
    swing: string;
    quantization: string;
  };
  drums: {
    character: string;
    kick: string;
    snare: string;
    hats: string;
    saturation: string;
  };
  bass: {
    type: string;
    movement: string;
    weight: string;
  };
  harmony: {
    key?: string;
    complexity: string;
    influences: string[];
    character: string;
  };
  instrumentation: {
    liveFeel: boolean;
    elements: string[];
    featuredSolos?: string;
  };
  arrangement: {
    structure: string;
    density: string;
    hookGrowth: string;
  };
  texture: {
    character: string; // e.g. "warm vinyl gritty"
    space: string;
  };
  vocalSpace: {
    openMidrange: boolean;
    notes: string;
  };
  traitOwnership: TraitOwnership;
  lockedTraits: LockedTrait[];
  producerInfluences: {
    producer: string;
    assignedLayers: string[];
    weight?: number;
  }[];
  soundSummaryText?: string;
}

export interface PromptVersion {
  id: string;
  targetPlatform: "google_flow" | "suno" | "generic";
  promptText: string;
  timestamp: string;
  validationPassed: boolean;
  validationNotes: string[];
  soundDnaSnapshot: SoundDNA;
}

export interface Project {
  id: string;
  title: string;
  sourceType: "youtube" | "upload" | "head" | "producer" | "beat_analyzer" | "sound_describer" | "producer_dna";
  youtubeUrl?: string;
  youtubeMetadata?: {
    title: string;
    authorName?: string;
    thumbnailUrl?: string;
  };
  beatDna?: BeatDNA;
  producerDna?: ProducerDNA;
  soundDna?: SoundDNA;
  promptVersions?: PromptVersion[];
  createdAt: string;
  updatedAt: string;
}

export interface CustomSoundProfile {
  id: string;
  name: string;
  era: string;
  grit: "clean" | "warm" | "gritty";
  drumStyle: "hard" | "smooth" | "sampled";
  groove: "tight" | "loose" | "swung";
  layers: "simple" | "dense";
  soundDna: SoundDNA;
  createdAt: string;
}
