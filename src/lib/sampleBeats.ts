import { BeatDNA } from "../types/dna";

export interface SampleBeat {
  id: string;
  title: string;
  genre: string;
  bpm: number;
  key: string;
  description: string;
  audioUrl?: string; // High quality audio preview synthesized or hosted
  beatDna: BeatDNA;
}

export const SAMPLE_BEATS: SampleBeat[] = [
  {
    id: "sample-1",
    title: "Midnight Soul Reflection",
    genre: "Soulful Boom-Bap",
    bpm: 91,
    key: "D Minor",
    description: "Laid-back 90s NYC style beat with warm Rhodes, loose swung drums, and a deep, breathing bassline.",
    beatDna: {
      id: "sample-1-dna",
      title: "Midnight Soul Reflection",
      sourceType: "upload",
      tempo: { bpm: 91, feel: "swung laid-back pocket", confidence: 0.96 },
      keyHarmony: { estimatedKey: "D Minor", tonality: "minor", character: "soulful, nostalgic, reflective", chordMovement: "Dm7 - Gm7 - C7 - Fmaj7", harmonicRhythm: "changes every 2 bars", complexity: "rich", confidence: 0.94 },
      drums: { kickCharacter: "short, dense, thumping kick that gets out of the way fast", snareCharacter: "dry, gritty 90s snare with vinyl dirt", hiHatDensity: "swung 8th notes with subtle open hat accents", percussion: "restrained shaker and rimshot", quantization: "loose human timing", texture: "dusty 12-bit SP1200 sampled character", explanation: "The snare sits a little behind the beat, so the groove feels relaxed instead of rushed." },
      bass: { type: "filtered electric bass guitar", movement: "holds long root notes and moves gently on phrase endings", relationshipWithKick: "kick hits quickly, bass holds the sustain", attackSustain: "soft attack, warm long sustain", explanation: "The bass mostly holds long notes and moves when the harmony changes." },
      instruments: { primary: ["Rhodes-style electric piano", "Muted horn stabs", "Filtered bass"], soundFamilies: ["keys", "brass", "bass"], sampledFeel: true, liveFeel: false },
      texture: { qualities: ["warm", "dusty", "saturated", "lo-fi"], artifacts: ["vinyl crackle", "subtle pitch wobble"], reverbDelay: "short plate reverb on keys, dry drums" },
      arrangement: [
        { timestamp: "0:00", sectionName: "Intro", description: "Filtered Rhodes chords with subtle vinyl crackle" },
        { timestamp: "0:11", sectionName: "Main Beat", description: "Drums and bass enter with full swung groove" },
        { timestamp: "0:42", sectionName: "Hook Change", description: "Muted horn stabs enter, bass line becomes more active" },
        { timestamp: "1:08", sectionName: "Verse", description: "Horns drop out, leaving open midrange for vocals" }
      ],
      mix: { lowEndBalance: "heavy centered kick and warm sub bass", vocalSpace: "wide open midrange between 500Hz and 3kHz", stereoWidth: "narrow drums, wide Rhodes panned slightly left/right", brightness: "warm roll-off above 8kHz", perceivedLoudness: "dynamic, uncompressed" },
      mood: ["soulful", "reflective", "mournful", "relaxed"],
      genreEra: "1990s East Coast boom-bap influence",
      simpleSummary: "This is a slow, soulful instrumental beat with loose drums, warm keys and a deep bass line. The music changes slowly, providing a full standalone instrumental track with no vocals.",
      thirdGradeSummary: "This beat sounds like a cozy rainy afternoon! It has a slow, head-nodding drum beat, warm piano keys that sound like a gentle lullaby, and a smooth deep bass that hums like a big friendly bear.",
      whyItWorks: "The low-end sub bass and kick drum stay crisp because the kick hits quickly and ducks out, allowing the warm bass notes to sustain. The high-end instruments are kept quiet and spread out to the left and right, leaving the middle frequency zone completely clear.",
      thirdGradeWhyItWorks: "Imagine the kick drum and bass line taking turns going down a slide! The kick drum does a fast hop down the slide and lands quickly. Then the bass steps onto the slide and glides smoothly. Because they take turns, they never crash into each other or make a muddy mess!",
      fullBreakdown: {
        rhythm: { summary: "Loose boom-bap pocket leaning back", technicalDetail: "Snare transients occur approximately 15-20ms behind the quantized 16th-note grid.", thirdGrade: "The drum beats feel relaxed and easygoing, like someone swinging gently on a playground swing." },
        drums: { summary: "Gritty acoustic drum samples with vintage vinyl crunch", technicalDetail: "12-bit frequency truncation around 11kHz with subtle harmonic saturation.", thirdGrade: "The drums sound crisp like stepping on dry autumn leaves with a nice warm crackle." },
        bass: { summary: "Round, low-pass filtered electric bass holding the root", technicalDetail: "Fundamental energy focused between 45Hz and 110Hz with 12dB/octave lowpass filter at 220Hz.", thirdGrade: "The bass is a deep, warm rumble that feels like holding a purring cat in your lap." },
        harmony: { summary: "Rich jazz-soul chord progression in D Minor", technicalDetail: "Uses ii-V-I-IV cadential movement with minor 7th and major 7th extensions.", thirdGrade: "The piano music sounds like a gentle story moving from sad to happy and back." },
        instruments: { summary: "Fender Rhodes electric piano with tremolo", technicalDetail: "Stereo tremolo panning at 1.2Hz with subtle bell-tone harmonic overtone.", thirdGrade: "The electric piano wiggles softly from your left ear to your right ear like a gentle wave." },
        arrangement: { summary: "Classic verse-hook structure with layered entrances", technicalDetail: "Frequency dynamic swelling at 0:42 with 3dB energy lift in 1kHz-4kHz range.", thirdGrade: "New instruments join in step-by-step like friends arriving one by one at a party." },
        mix: { summary: "Spacious mix with deep center and warm analog warmth", technicalDetail: "Crest factor of 14dB maintaining high dynamic range without brickwall limiting.", thirdGrade: "Every instrument has its own spot in the room so nothing sounds crowded." }
      },
      confidenceScores: { bpm: 0.98, key: 0.95, drums: 0.92, harmony: 0.91, overall: 0.94 },
      createdAt: new Date().toISOString()
    }
  },
  {
    id: "sample-2",
    title: "West Coast Sunset Drive",
    genre: "Cinematic West Coast / G-Funk",
    bpm: 96,
    key: "C Minor",
    description: "Crisp, heavy-hitting West Coast beat featuring staccato grand piano stabs, gliding sine synth leads, and a sub-bass knock.",
    beatDna: {
      id: "sample-2-dna",
      title: "West Coast Sunset Drive",
      sourceType: "upload",
      tempo: { bpm: 96, feel: "tight driving bounce", confidence: 0.98 },
      keyHarmony: { estimatedKey: "C Minor", tonality: "minor", character: "cinematic, confident, dark, expensive", chordMovement: "Cm - Ab - Fm - G7", harmonicRhythm: "1 chord per bar", complexity: "moderate", confidence: 0.96 },
      drums: { kickCharacter: "heavy, ultra-clean sub kick with punchy attack", snareCharacter: "crisp, centered snare layered with a clean clap", hiHatDensity: "precise 16th notes with tight closed hat", percussion: "subtle shaker and rim accent", quantization: "hard quantized", texture: "crystal-clear digital mixed with console warmth", explanation: "The kick is short and heavy. It hits hard, then gets out of the way so the bass has room." },
      bass: { type: "sub-bass / Minimoog synth bass", movement: "steady sub foundation with pitch glides at section changes", relationshipWithKick: "tightly locked with the kick transient", attackSustain: "fast attack, sustained sub tail", explanation: "The bass locks directly onto the kick drum, reinforcing the low-end punch." },
      instruments: { primary: ["Staccato grand piano", "Pizzicato strings", "Portamento sine synth lead"], soundFamilies: ["keys", "strings", "synth"], sampledFeel: false, liveFeel: true },
      texture: { qualities: ["clean", "polished", "expensive", "spacious"], artifacts: [], reverbDelay: "clean studio hall reverb on piano and strings" },
      arrangement: [
        { timestamp: "0:00", sectionName: "Intro", description: "Piano stabs with whistling synth glide" },
        { timestamp: "0:10", sectionName: "Main Drop", description: "Heavy kick and sub-bass enter with full bounce" },
        { timestamp: "0:50", sectionName: "Hook", description: "Pizzicato strings layer over the piano stabs" }
      ],
      mix: { lowEndBalance: "ultra-clean sub-bass below 60Hz", vocalSpace: "pristine center vocal pocket", stereoWidth: "panned piano stabs, wide stereo strings", brightness: "crisp highs above 10kHz", perceivedLoudness: "punchy and modern" },
      mood: ["cinematic", "confident", "dark", "triumphant"],
      genreEra: "2000s West Coast Dr. Dre influence",
      simpleSummary: "This is a heavy, confident West Coast beat with crisp drums, sharp piano stabs, and a smooth synth lead. It feels expensive and clean, with lots of low-end bass punch.",
      thirdGradeSummary: "This beat sounds like a cool superhero walking down the street! It has sharp piano chops like karate kicks, a whistling synth lead high up in the air, and a booming sub-bass that rattles the windows.",
      whyItWorks: "The sharp piano stabs cut through the top of the mix while the sub-bass owns the bottom. That contrast leaves the entire middle open for vocals.",
      thirdGradeWhyItWorks: "Think of this beat like building a high-tech Lego castle! The sharp piano goes way up on the roof, the heavy sub-bass sits like a solid concrete floor at the bottom, and the whistling synth zooms around in the sky. Because everything stays in its own floor, the castle stays super clean!",
      fullBreakdown: {
        rhythm: { summary: "Tight, punchy driving pocket", technicalDetail: "Hard 16th note grid alignment with 54% shuffle.", thirdGrade: "The drum beat hits right on time like a ticking clock, making you want to bounce." },
        drums: { summary: "Layered digital-analog drums with short decay", technicalDetail: "Transient emphasis at 2.5kHz on snare layer.", thirdGrade: "The snare drum snaps loud and clear like popping bubble wrap!" },
        bass: { summary: "Monophonic synth sub bass with portamento glide", technicalDetail: "Glide time set to 85ms between octave intervals.", thirdGrade: "The bass is a booming synth that slides up and down like a racecar on a track." },
        harmony: { summary: "Cinematic minor key progression with dominant turn", technicalDetail: "Uses harmonic minor scale for tension on the G7 chord.", thirdGrade: "The piano keys sound exciting and mysterious, like a movie scene before an epic race." },
        instruments: { summary: "Staccato grand piano with string orchestration", technicalDetail: "Damped piano hammers recorded with stereo pair.", thirdGrade: "The piano plays short quick stabs, then violin strings sweep in high above." },
        arrangement: { summary: "High impact intro with heavy drop", technicalDetail: "Low-frequency cut prior to drop at 0:09.", thirdGrade: "It starts with piano and whistle, then BOOM—the heavy bass drops in!" },
        mix: { summary: "Ultra-wide mix with pristine separation", technicalDetail: "Mid-side processing to keep low end under 120Hz strictly mono.", thirdGrade: "The sound is super clear like looking through a crystal clean window." }
      },
      confidenceScores: { bpm: 0.99, key: 0.97, drums: 0.96, harmony: 0.94, overall: 0.96 },
      createdAt: new Date().toISOString()
    }
  }
];
