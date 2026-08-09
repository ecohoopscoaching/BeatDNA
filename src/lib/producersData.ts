import { ProducerDNA } from "../types/dna";

export const POPULAR_PRODUCERS = [
  "Dr. Dre",
  "Quincy Jones",
  "DJ Premier",
  "Timbaland",
  "Kanye West",
  "Pharrell Williams",
  "J Dilla",
  "Just Blaze",
  "Pete Rock",
  "The Alchemist",
  "RZA",
  "Metro Boomin",
  "Madlib",
  "No I.D.",
  "Rick Rubin"
];

export const BASELINE_PRODUCERS: Record<string, ProducerDNA> = {
  "quincy jones": {
    producer: "Quincy Jones",
    eras: [
      {
        eraName: "Big Band & Jazz Arranger",
        years: "1950s-1960s",
        description: "Dense brass orchestrations, complex jazz harmonies, swing rhythms.",
        keyCharacteristics: ["Tight brass sections", "Modal jazz chords", "Walking basslines"]
      },
      {
        eraName: "70s Funk & Crossover Soul",
        years: "1970-1978",
        description: "Warm Rhodes electric pianos, rich string arrangements, funky rhythm sections.",
        keyCharacteristics: ["Fender Rhodes keys", "Sweeping live strings", "Slap bass and funky percussion"]
      },
      {
        eraName: "Michael Jackson Golden Era",
        years: "1979-1987",
        description: "Pristine, expansive pop-funk-soul production. Flawless sonic balance, live brass, synth pop layers.",
        keyCharacteristics: ["Tight synth brass & live horn stacks", "Driving rhythmic basslines", "Vocal arrangement depth"]
      }
    ],
    selectedEra: "Michael Jackson Golden Era",
    genres: ["Soul", "Funk", "Pop", "Jazz", "R&B", "Orchestral Pop"],
    signatureTechniques: [
      "Layered live brass and string orchestration",
      "Sophisticated jazz-influenced chord voicings (7ths, 9ths, 11ths)",
      "Uncluttered vocal pocket with dynamic arrangement swells",
      "Live rhythm section interplay paired with modern synthesizers"
    ],
    rhythm: { feel: "driving yet fluid groove", swing: "subtle, organic swing" },
    drums: { kick: "punchy, tightly controlled low end", snare: "crisp, centered, dry snare with subtle room ambience", hats: "precise 8th/16th notes", texture: "clean, high-fidelity studio recording" },
    sampling: { style: "composed original recordings rather than sampling", density: "rich multi-tracked instrumentation" },
    bass: { type: "electric bass guitar & Minimoog synth bass combo", behavior: "melodic, rhythmic root-movement that carries the song" },
    harmony: { complexity: "rich", influences: ["jazz", "soul", "classical orchestration", "bossa nova"] },
    instrumentation: { coreElements: ["Fender Rhodes piano", "Live brass section (trumpets/trombones)", "Sweeping string orchestra", "Synthesizers", "Percussion"], liveVsSampled: "entirely live musicianship and arranged performances" },
    arrangement: { style: "cinematic building blocks, sparse verses expanding into massive hook brass", dynamicDensity: "masterful dynamic range" },
    texture: { character: "warm, polished, opulent, high-definition", saturation: "analog tape warmth without distortion" },
    mix: { characteristics: "crystal-clear frequency separation, wide stereo placement, deep acoustic depth" },
    traitEvidence: [
      { trait: "Extensive orchestrations with live horn and string sections", type: "documented", sources: ["Q: The Autobiography", "Sound on Sound Off The Wall sessions"], confidence: 0.98 },
      { trait: "Use of extended jazz chord structures in pop contexts", type: "documented", sources: ["Berklee College of Music archives"], confidence: 0.95 },
      { trait: "Pristine vocal space carved out in midrange", type: "inferred", sources: ["A/B Mix Analysis Thriller / Off The Wall"], confidence: 0.92 }
    ],
    sources: ["Q: The Autobiography of Quincy Jones", "Sound On Sound Studio Classics", "Billboard Producer Interviews"],
    confidence: 0.96
  },
  "dj premier": {
    producer: "DJ Premier",
    eras: [
      {
        eraName: "Gang Starr Foundation Golden Era",
        years: "1989-1995",
        description: "Hard-hitting boom-bap, chopped jazz samples, heavy acoustic bass lines.",
        keyCharacteristics: ["SP-1200 drum grit", "Chopped jazz loops", "Heavy vinyl crackle"]
      },
      {
        eraName: "Late 90s NYC Anthem Era",
        years: "1996-2002",
        description: "Signature scratch hooks, chopped single-note chops, iconic dry drums for Nas, Jay-Z, Biggie, Royce 5'9\".",
        keyCharacteristics: ["Signature scratch choruses", "Minimalist stabs", "Swung boom-bap pocket"]
      }
    ],
    selectedEra: "Late 90s NYC Anthem Era",
    genres: ["Boom-Bap", "East Coast Hip-Hop", "Hardcore Rap", "Underground Hip-Hop"],
    signatureTechniques: [
      "Meticulous SP-1200 / MPC sample chopping with micro-timing edits",
      "Signature turntablist scratch choruses using vocal stabs and phrase cuts",
      "Unquantized, heavy boom-bap drum groove sitting slightly behind the beat",
      "Stab-like horn, piano, or string chops over minimal bass holding the root"
    ],
    rhythm: { feel: "loose, heavy boom-bap pocket leaning back", swing: "pronounced MPC swing" },
    drums: { kick: "short, dense, thumping kick with low-mid punch", snare: "snapping dry acoustic snare with vinyl dirt", hats: "gritty 8th-note hats with natural swing", texture: "grimy 12-bit vinyl sampling character" },
    sampling: { style: "chopped single-note piano, jazz horn stabs, vocal cuts", density: "minimalist yet dense rhythmically" },
    bass: { type: "filtered sample bass or deep round sub-bass", behavior: "holds simple, heavy root notes under the chops" },
    harmony: { complexity: "moderate", influences: ["jazz", "funk", "soul", "hard bop"] },
    instrumentation: { coreElements: ["Chopped piano stabs", "Filtered jazz bass", "Turntable scratches", "Vinyl horn chops"], liveVsSampled: "sampled from rare vinyl records" },
    arrangement: { style: "verses driven by repeating sample chop loop, hook explodes with turntable scratches", dynamicDensity: "raw, open, rap-focused" },
    texture: { character: "grimy, dark, raw, dusty, authentic NYC street tone", saturation: "vinyl crackle, SP-1200 12-bit quantization noise" },
    mix: { characteristics: "mono-compatible heavy center, drums right in your face, bass locked with kick" },
    traitEvidence: [
      { trait: "Use of SP-1200 and Akai MPC60 for sample truncation and swing", type: "documented", sources: ["Scratch Magazine Premier Interview", "MPC Fly documentary"], confidence: 0.99 },
      { trait: "Signature scratch hooks using vocal cuts from classic rap tracks", type: "documented", sources: ["Red Bull Music Academy Lecture"], confidence: 0.97 }
    ],
    sources: ["Scratch Magazine", "Red Bull Music Academy", "HipHopDX Producer Breakdown"],
    confidence: 0.97
  },
  "dr. dre": {
    producer: "Dr. Dre",
    eras: [
      {
        eraName: "N.W.A & Early Ruthless",
        years: "1987-1991",
        description: "Aggressive speed, dense funk samples (P-Funk, Ohio Players), hard breaks.",
        keyCharacteristics: ["Fast tempos", "Layered funk breaks", "Screaming synth leads"]
      },
      {
        eraName: "Death Row G-Funk Era",
        years: "1992-1996",
        description: "Laid-back West Coast G-Funk, lazy synth glides, live bass replay, parliament groove.",
        keyCharacteristics: ["Whistling high-pitched synth glides", "Live electric bass replay", "Smooth gangsta groove"]
      },
      {
        eraName: "2001 & Aftermath Era",
        years: "1999-2005",
        description: "Hyper-clean, heavy bass weight, orchestral piano stabs, staccato pizzicato strings, wide stereo mix.",
        keyCharacteristics: ["Clean heavy kicks", "Pizzicato strings & piano stabs", "Huge low-end sub clarity"]
      }
    ],
    selectedEra: "2001 & Aftermath Era",
    genres: ["West Coast Hip-Hop", "G-Funk", "Cinematic Hip-Hop", "Gangsta Rap"],
    signatureTechniques: [
      "Re-recording sample interpolations with live studio musicians for pristine control",
      "Staccato piano chords and pizzicato string motifs",
      "Thunderous, immaculately engineered low-end kick and sub-bass balance",
      "High-pitched sine wave synth glides (Portamento)"
    ],
    rhythm: { feel: "laid-back, heavy-hitting West Coast bounce", swing: "tight yet relaxed" },
    drums: { kick: "heavy, ultra-clean, punchy sub kick", snare: "crisp, snappy, layered with clap/rim", hats: "precise, metallic, driving hats", texture: "crystal-clear digital mixed with warm analog desk warmth" },
    sampling: { style: "live replay/interpolation of classic funk/soul parts", density: "controlled and spacious" },
    bass: { type: "deep round sub-bass or clean Minimoog bass", behavior: "solid root note foundation with sub weight" },
    harmony: { complexity: "moderate", influences: ["funk", "70s soul", "classical motifs"] },
    instrumentation: { coreElements: ["Staccato grand piano", "Pizzicato strings", "Portamento synth lead", "Electric guitar licks"], liveVsSampled: "re-recorded live parts" },
    arrangement: { style: "spacious verse built for vocals, dramatic hook with added instruments", dynamicDensity: "clean, highly dynamic" },
    texture: { character: "crisp, expensive, heavyweight, polished, cinematic", saturation: "SSL console warmth with ultra-clean highs" },
    mix: { characteristics: "immaculate vocal space, subterranean sub-bass, crystal-clear transients" },
    traitEvidence: [
      { trait: "Use of live musicians to replay sample loops (Mike Elizondo, Scott Storch)", type: "documented", sources: ["Sound On Sound 2001 Album Breakdown"], confidence: 0.98 },
      { trait: "Pizzicato strings and piano stabs in C Minor / D Minor", type: "documented", sources: ["Mix Magazine Dre Feature"], confidence: 0.95 }
    ],
    sources: ["Sound On Sound", "Mix Magazine", "The Chronic 2001 Liner Notes"],
    confidence: 0.98
  },
  "timbaland": {
    producer: "Timbaland",
    eras: [
      {
        eraName: "Late 90s Futuristic R&B / Rap",
        years: "1996-2001",
        description: "Off-beat syncopated mouth percussion, baby laughs, beatboxing, stuttering hi-hats for Aaliyah, Missy Elliott, Ginuwine.",
        keyCharacteristics: ["Syncopated beatbox percussion", "Stutter hats", "Minimal bass, heavy bounce"]
      },
      {
        eraName: "Mid 2000s Global Pop / Urban Craze",
        years: "2006-2010",
        description: "World percussion, Indian/Middle Eastern textures, synth arpeggios for Justin Timberlake, Nelly Furtado, Jay-Z.",
        keyCharacteristics: ["Tabla and Indian percussion", "Synth arpeggiators", "Aggressive vocal chops"]
      }
    ],
    selectedEra: "Late 90s Futuristic R&B / Rap",
    genres: ["Futuristic R&B", "Experimental Hip-Hop", "Pop-Funk"],
    signatureTechniques: [
      "Unconventional percussion (mouth sounds, beatboxing, environmental samples)",
      "Polyrhythmic, highly syncopated drum patterns with negative space",
      "Stuttering 32nd-note hi-hat fills and pitching snare rolls",
      "Vocal stuttering and pitching effects used as melodic instrumentation"
    ],
    rhythm: { feel: "bounce-heavy, syncopated, off-grid polyrhythm", swing: "aggressive non-standard swing" },
    drums: { kick: "punchy, knock-heavy short kick", snare: "wood-block style rim or dry snap", hats: "rapid stuttering 16th/32nd note rolls with pitch glides", texture: "futuristic, dry, organic-meets-digital" },
    sampling: { style: "short vocal clips, foreign record chops, beatboxing", density: "sparse and rhythmic" },
    bass: { type: "bouncy synth bass or sub drops", behavior: "syncopated accent hits following the kick bounce" },
    harmony: { complexity: "simple to moderate", influences: ["Middle Eastern scales", "funk", "electronic pop"] },
    instrumentation: { coreElements: ["Mouth beatbox accents", "Ethnic percussion", "Synth stabs", "Pitch-shifted vocal loops"], liveVsSampled: "hybrid electronic sound design" },
    arrangement: { style: "hypnotic rhythmic groove with subtle vocal accent drops", dynamicDensity: "spacious with high movement" },
    texture: { character: "futuristic, eccentric, dry, bouncy, rhythmic", saturation: "clean punchy digital with tape transient shaping" },
    mix: { characteristics: "rhythmic elements panning around stereo field, wide open midrange" },
    traitEvidence: [
      { trait: "Use of Ensoniq ASR-10 for pitch-shifting and custom beatbox sampling", type: "documented", sources: ["Sound On Sound Timbaland Interview"], confidence: 0.98 }
    ],
    sources: ["Sound On Sound", "Vibe Magazine", "Red Bull Music Academy"],
    confidence: 0.96
  },
  "kanye west": {
    producer: "Kanye West",
    eras: [
      {
        eraName: "Chipmunk Soul Era",
        years: "2001-2004",
        description: "Speed-pitched vocal soul samples, warm gospel keys, slap-happy boom-bap drums for Jay-Z (The Blueprint), College Dropout.",
        keyCharacteristics: ["Speed-pitched vocal samples", "Warm gospel chords", "Thumping soulful drums"]
      },
      {
        eraName: "Orchestral Pop & Stadium Era",
        years: "2005-2007",
        description: "Jon Brion co-production, massive string sections, synthesizer leads, stadium drums (Late Registration, Graduation).",
        keyCharacteristics: ["Jon Brion live strings", "Synthesizer leads", "Stadium-sized drums"]
      },
      {
        eraName: "Minimalist / Experimental Industrial",
        years: "2008-2013",
        description: "Auto-Tune, distorted 808s, tribal drums, harsh synth textures (808s & Heartbreak, Yeezus).",
        keyCharacteristics: ["Distorted 808s", "Industrial synth buzz", "Tribal percussion"]
      }
    ],
    selectedEra: "Chipmunk Soul Era",
    genres: ["Soulful Hip-Hop", "Gospel Rap", "Orchestral Hip-Hop", "Experimental Pop"],
    signatureTechniques: [
      "Pitching soul vocal samples up 3-5 semitones ('Chipmunk soul')",
      "Gospel chord progressions (major 7ths, suspended 4ths, cadential movement)",
      "Layering acoustic live drums with heavy sampled drum hits",
      "Dramatic structural shifts and choral harmonies"
    ],
    rhythm: { feel: "triumphant, soulful bounce", swing: "warm, human swing" },
    drums: { kick: "warm, thumping kick with low-mid punch", snare: "snappy acoustic snare with rim layer", hats: "swung 8th notes with open hat accents", texture: "warm vintage vinyl & tape warmth" },
    sampling: { style: "speed-pitched soul vocals used as primary vocal melody", density: "melodic and emotional" },
    bass: { type: "warm acoustic upright bass or deep sub-bass", behavior: "follows gospel chord roots" },
    harmony: { complexity: "rich", influences: ["70s soul", "gospel", "prog rock"] },
    instrumentation: { coreElements: ["Pitched soul vocal sample", "Acoustic grand piano", "Warm bass", "Brass fanfares"], liveVsSampled: "sample-based core with live instrumentation overlays" },
    arrangement: { style: "verse centered on vocal sample hook, bridge swells with extra harmonies", dynamicDensity: "emotional, dynamic" },
    texture: { character: "warm, nostalgic, triumphant, emotional", saturation: "analog tape saturation, classic vinyl warmth" },
    mix: { characteristics: "vocal sample sits proudly in the center, drums punch through" },
    traitEvidence: [
      { trait: "Akai MPC2000XL pitch shifting soul records", type: "documented", sources: ["Resolution Magazine Kanye Interview"], confidence: 0.97 }
    ],
    sources: ["Resolution Magazine", "Rolling Stone", "Complex Music"],
    confidence: 0.97
  }
};
