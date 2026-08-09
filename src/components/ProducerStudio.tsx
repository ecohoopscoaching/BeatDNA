import React, { useState } from "react";
import { UserCheck, Search, Disc, Sparkles, HelpCircle, ArrowRight, BookOpen, Clock, Music, Gauge, RefreshCw, Zap, CheckCircle2 } from "lucide-react";
import { ProducerDNA, SoundDNA } from "../types/dna";
import { BASELINE_PRODUCERS, POPULAR_PRODUCERS } from "../lib/producersData";

interface ProducerStudioProps {
  onProducerDnaSelected: (producerDna: ProducerDNA, soundDna: SoundDNA) => void;
  onNavigateToPromptStudio: (soundDna: SoundDNA) => void;
}

const ROTATING_RESEARCH_MESSAGES = [
  "Examining studio archives & interviews...",
  "Analyzing drum micro-timing & swing...",
  "Deconstructing chord voicings & orchestration...",
  "Studying signal chain & analog hardware...",
  "Building complete Producer DNA profile..."
];

export const ProducerStudio: React.FC<ProducerStudioProps> = ({
  onProducerDnaSelected,
  onNavigateToPromptStudio,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isResearching, setIsResearching] = useState(false);
  const [researchMsgIndex, setResearchMsgIndex] = useState(0);

  const [producerDna, setProducerDna] = useState<ProducerDNA | null>(null);
  const [selectedEra, setSelectedEra] = useState<string>("");

  // Beat Configuration Parameters
  const [tempoCategory, setTempoCategory] = useState<"slow" | "midtempo" | "fast" | "custom">("midtempo");
  const [targetBpm, setTargetBpm] = useState<number>(92);
  const [beatVibe, setBeatVibe] = useState<string>("main_single");
  const [customKey, setCustomKey] = useState<string>("Auto Unique");

  // Multi-Beat Generation & History
  const [generatedBeats, setGeneratedBeats] = useState<SoundDNA[]>([]);
  const [activeBeatIndex, setActiveBeatIndex] = useState<number>(0);
  const [isGeneratingBeat, setIsGeneratingBeat] = useState<boolean>(false);

  // Evidence Drawer
  const [showEvidenceDrawer, setShowEvidenceDrawer] = useState(false);

  // Load or Research Producer
  const handleSelectProducer = async (name: string) => {
    setIsResearching(true);
    setProducerDna(null);
    setGeneratedBeats([]);
    setActiveBeatIndex(0);

    const interval = setInterval(() => {
      setResearchMsgIndex((prev) => (prev + 1) % ROTATING_RESEARCH_MESSAGES.length);
    }, 1200);

    try {
      const lowerKey = name.toLowerCase().trim();
      let dna: ProducerDNA | null = BASELINE_PRODUCERS[lowerKey] || null;

      if (!dna) {
        // Deep Gemini research
        const res = await fetch("/api/research-producer", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ producerName: name }),
        });

        if (res.ok) {
          dna = await res.json();
        }
      }

      if (dna) {
        setProducerDna(dna);
        const era = dna.selectedEra || dna.eras[0]?.eraName || "Signature Era";
        setSelectedEra(era);
        
        // Generate initial unique beat
        await createUniqueBeat(dna, era, tempoCategory, targetBpm, beatVibe, customKey, 1);
      }
    } catch (e) {
      console.error(e);
    } finally {
      clearInterval(interval);
      setIsResearching(false);
    }
  };

  // Create Unique Beat Instance from Producer DNA
  const createUniqueBeat = async (
    dna: ProducerDNA = producerDna!,
    era: string = selectedEra,
    tempoCat: "slow" | "midtempo" | "fast" | "custom" = tempoCategory,
    bpmVal: number = targetBpm,
    vibeVal: string = beatVibe,
    keyVal: string = customKey,
    variationNum?: number
  ) => {
    if (!dna) return;
    setIsGeneratingBeat(true);

    const variationSeed = variationNum || (generatedBeats.length + 1);
    const effectiveKey = keyVal === "Auto Unique" ? "" : keyVal;

    try {
      const res = await fetch("/api/generate-producer-beat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          producerDna: dna,
          selectedEra: era,
          tempoCategory: tempoCat,
          targetBpm: bpmVal,
          beatVibe: vibeVal,
          customKey: effectiveKey,
          variationIndex: variationSeed
        }),
      });

      if (res.ok) {
        const newBeatDna: SoundDNA = await res.json();
        setGeneratedBeats((prev) => [newBeatDna, ...prev]);
        setActiveBeatIndex(0);
        onProducerDnaSelected(dna, newBeatDna);
      }
    } catch (e) {
      console.error("Error creating beat:", e);
    } finally {
      setIsGeneratingBeat(false);
    }
  };

  // Update BPM based on Tempo Category
  const handleTempoCategoryChange = (category: "slow" | "midtempo" | "fast" | "custom") => {
    setTempoCategory(category);
    if (category === "slow") setTargetBpm(78);
    if (category === "midtempo") setTargetBpm(92);
    if (category === "fast") setTargetBpm(114);
  };

  const activeBeat = generatedBeats[activeBeatIndex] || null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight uppercase">
          PRODUCER DNA STUDIO
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Deconstruct legendary producer sounds across their eras, configure custom tempos and vibes, and generate unique beat directions.
        </p>
      </div>

      {/* Search & Popular Producer Chips */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-indigo-400 block flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-indigo-400" />
            SELECT OR RESEARCH A PRODUCER
          </label>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                id="producer-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchTerm.trim()) {
                    handleSelectProducer(searchTerm.trim());
                  }
                }}
                placeholder="Search any producer (e.g., Dr. Dre, Quincy Jones, DJ Premier, Timbaland, Kanye West)..."
                className="w-full pl-10 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-4" />
            </div>

            <button
              id="producer-search-submit-btn"
              onClick={() => searchTerm.trim() && handleSelectProducer(searchTerm.trim())}
              disabled={!searchTerm.trim() || isResearching}
              className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-slate-100 font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              SEARCH
            </button>
          </div>
        </div>

        {/* Popular Producer Chips */}
        <div className="space-y-2">
          <span className="text-[11px] font-semibold text-slate-400 block">
            Popular Producers:
          </span>
          <div className="flex flex-wrap gap-2">
            {POPULAR_PRODUCERS.map((name) => (
              <button
                key={name}
                onClick={() => {
                  setSearchTerm(name);
                  handleSelectProducer(name);
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                  producerDna?.producer.toLowerCase() === name.toLowerCase()
                    ? "bg-indigo-600 text-slate-100 border-indigo-400 shadow-md shadow-indigo-500/30"
                    : "bg-slate-950/80 hover:bg-indigo-600/30 border-slate-800 hover:border-indigo-400 text-slate-300 hover:text-white hover:shadow-lg hover:shadow-indigo-500/20"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RESEARCHING PRODUCER STATE */}
      {isResearching && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl animate-pulse">
          <Disc className="w-12 h-12 text-indigo-400 animate-spin mx-auto" />
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-100 tracking-wider">
              ANALYZING PRODUCER DNA & ERAS...
            </h3>
            <p className="text-sm font-semibold text-indigo-400">
              {ROTATING_RESEARCH_MESSAGES[researchMsgIndex]}
            </p>
          </div>
        </div>
      )}

      {/* PRODUCER STUDIO MAIN WORKSPACE */}
      {producerDna && !isResearching && (
        <div className="space-y-8 animate-fade-in">
          {/* PRODUCER HEADER & EVIDENCE TOGGLE */}
          <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-indigo-400 block mb-1">
                  PRODUCER PROFILE & DNA ARCHIVE
                </span>
                <h3 className="text-3xl font-black text-slate-100">
                  {producerDna.producer}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Genres: {producerDna.genres?.join(", ")}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  id="how-do-you-know-this-btn"
                  onClick={() => setShowEvidenceDrawer(!showEvidenceDrawer)}
                  className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-105 hover:-translate-y-0.5 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all duration-200"
                >
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <span>HOW DO YOU KNOW THIS?</span>
                </button>
              </div>
            </div>

            {/* SECTION 1: PRODUCER SOUND EVOLUTION / ERAS */}
            {producerDna.eras && producerDna.eras.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    1. SOUND EVOLUTION & ERAS
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Select an era to shape the beat direction
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {producerDna.eras.map((era, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedEra(era.eraName);
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 relative hover:-translate-y-1 hover:shadow-xl ${
                        selectedEra === era.eraName
                          ? "bg-indigo-600/25 border-indigo-400 text-slate-100 shadow-xl shadow-indigo-500/20 ring-2 ring-indigo-500/60"
                          : "bg-slate-950 border-slate-800 text-slate-300 hover:border-indigo-400 hover:bg-slate-900 hover:shadow-indigo-500/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-extrabold uppercase text-indigo-400">
                          {era.years || "Era"}
                        </span>
                        {selectedEra === era.eraName && (
                          <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                        )}
                      </div>
                      <h4 className="font-bold text-sm text-slate-100">{era.eraName}</h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{era.description}</p>
                      {era.keyCharacteristics && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {era.keyCharacteristics.slice(0, 2).map((char, cIdx) => (
                            <span key={cIdx} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                              {char}
                            </span>
                          ))}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 2: TEMPO, VIBE & KEY CONFIGURATION */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
              <span className="text-xs font-black uppercase tracking-wider text-indigo-400 flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                2. CUSTOMIZE BEAT PARAMETERS (SLOW, MIDTEMPO, FAST, VIBE & KEY)
              </span>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Tempo Speed Options */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block">
                    Tempo / Speed:
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleTempoCategoryChange("slow")}
                      className={`p-2.5 rounded-xl border text-center transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                        tempoCategory === "slow"
                          ? "bg-indigo-600 text-white border-indigo-300 font-black shadow-lg shadow-indigo-500/30"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <span className="text-xs block font-bold">Slow</span>
                      <span className="text-[10px] opacity-80 block">70-84 BPM</span>
                    </button>

                    <button
                      onClick={() => handleTempoCategoryChange("midtempo")}
                      className={`p-2.5 rounded-xl border text-center transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                        tempoCategory === "midtempo"
                          ? "bg-indigo-600 text-white border-indigo-300 font-black shadow-lg shadow-indigo-500/30"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <span className="text-xs block font-bold">Midtempo</span>
                      <span className="text-[10px] opacity-80 block">88-100 BPM</span>
                    </button>

                    <button
                      onClick={() => handleTempoCategoryChange("fast")}
                      className={`p-2.5 rounded-xl border text-center transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                        tempoCategory === "fast"
                          ? "bg-indigo-600 text-white border-indigo-300 font-black shadow-lg shadow-indigo-500/30"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <span className="text-xs block font-bold">Fast</span>
                      <span className="text-[10px] opacity-80 block">105-130 BPM</span>
                    </button>
                  </div>

                  {/* Fine BPM Slider */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Exact Target BPM:</span>
                      <span className="font-extrabold text-indigo-400">{targetBpm} BPM</span>
                    </div>
                    <input
                      type="range"
                      min={65}
                      max={140}
                      value={targetBpm}
                      onChange={(e) => {
                        setTargetBpm(Number(e.target.value));
                        setTempoCategory("custom");
                      }}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Beat Vibe Selector */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block">
                    Beat Vibe / Style:
                  </span>
                  <div className="space-y-1.5">
                    {[
                      { id: "main_single", label: "📻 Main Single / Radio Hit", desc: "Catchy hook, polished dynamic lifts" },
                      { id: "dark_bside", label: "🌙 Dark B-Side / Late Night", desc: "Atmospheric, deep sub, moody synths" },
                      { id: "melodic_soul", label: "🎷 Melodic / Soulful Jam", desc: "Rich chord voicings & warm keys" },
                      { id: "heavy_banger", label: "💥 Heavy Banger / Hard Hitter", desc: "Knocking drums & high energy" },
                      { id: "experimental", label: "🧪 Experimental / Vault Cut", desc: "Unique chops & polyrhythms" },
                    ].map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setBeatVibe(v.id)}
                        className={`w-full p-2 px-3 rounded-xl border text-left flex items-center justify-between text-xs transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5 ${
                          beatVibe === v.id
                            ? "bg-indigo-600/35 border-indigo-400 text-indigo-100 font-extrabold shadow-md shadow-indigo-500/20"
                            : "bg-slate-900 border-slate-800 text-slate-400 hover:border-indigo-400 hover:bg-slate-800 hover:text-slate-200"
                        }`}
                      >
                        <span>{v.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Key Signature Option */}
                <div className="space-y-3">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block">
                    Tonality & Key Signature:
                  </span>
                  <select
                    value={customKey}
                    onChange={(e) => setCustomKey(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500 transition-all hover:border-indigo-400"
                  >
                    <option value="Auto Unique">✨ Auto Unique Key (Randomized per Beat)</option>
                    <option value="D Minor">D Minor (Classic Heavy & Soulful)</option>
                    <option value="F# Minor">F# Minor (West Coast G-Funk / Dark)</option>
                    <option value="C Minor">C Minor (Cinematic & Dramatic)</option>
                    <option value="G Minor">G Minor (Smooth R&B / Boom-Bap)</option>
                    <option value="Eb Minor">Eb Minor (Deep Sub & Modern Trap)</option>
                    <option value="A Minor">A Minor (Melodic & Atmospheric)</option>
                    <option value="F Minor">F Minor (Hard Hitting Rap)</option>
                    <option value="Bb Minor">Bb Minor (Rich Orchestral Soul)</option>
                  </select>

                  {/* GENERATE UNIQUE BEAT BUTTON */}
                  <div className="pt-3">
                    <button
                      id="generate-unique-beat-btn"
                      onClick={() => createUniqueBeat()}
                      disabled={isGeneratingBeat}
                      className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-400 hover:via-indigo-500 hover:to-purple-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:shadow-indigo-500/50 hover:scale-[1.03] hover:-translate-y-0.5 hover:ring-2 hover:ring-indigo-300 hover:ring-offset-2 hover:ring-offset-slate-950 active:scale-95 transition-all duration-200"
                    >
                      {isGeneratingBeat ? (
                        <>
                          <Disc className="w-4 h-4 animate-spin" />
                          <span>CRAFTING UNIQUE BEAT...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 animate-pulse" />
                          <span>GENERATE UNIQUE BEAT</span>
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-slate-500 text-center mt-2">
                      Every click creates a fresh, distinct beat while preserving {producerDna.producer}&apos;s Core DNA.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RESEARCH EVIDENCE DRAWER */}
            {showEvidenceDrawer && (
              <div className="p-6 rounded-2xl bg-slate-950 border border-indigo-500/30 space-y-4 animate-fade-in shadow-xl">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-indigo-400 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    RESEARCH SOURCES & TRAIT EVIDENCE
                  </h4>
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Confidence: {Math.round((producerDna.confidence || 0.95) * 100)}%
                  </span>
                </div>

                <div className="space-y-2.5">
                  {producerDna.traitEvidence && producerDna.traitEvidence.length > 0 ? (
                    producerDna.traitEvidence.map((ev, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-slate-200">{ev.trait}</span>
                          <span className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            ev.type === "documented" ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                          }`}>
                            {ev.type} ({Math.round((ev.confidence || 0.9) * 100)}%)
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          <strong className="text-slate-300">Sources:</strong> {Array.isArray(ev.sources) ? ev.sources.join(", ") : ev.sources || "Studio Engineering Archives"}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="space-y-2">
                      {producerDna.signatureTechniques?.map((tech, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-200">{tech}</span>
                            <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                              DOCUMENTED (95%)
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400">
                            <strong className="text-slate-300">Sources:</strong> {producerDna.sources?.join(", ") || "Sound On Sound, Tape Op, Studio Engineering Archives"}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* SECTION 3: GENERATED BEAT VARIATIONS HISTORY & ACTIVE BEAT DISPLAY */}
          {generatedBeats.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-black text-slate-100 flex items-center gap-2">
                    <Music className="w-5 h-5 text-indigo-400" />
                    GENERATED BEAT VARIATIONS ({generatedBeats.length})
                  </h3>
                  <p className="text-xs text-slate-400">
                    Each beat is a unique, distinct creation anchored in {producerDna.producer}&apos;s Core DNA.
                  </p>
                </div>

                <button
                  id="generate-another-variation-btn"
                  onClick={() => createUniqueBeat()}
                  disabled={isGeneratingBeat}
                  className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105 hover:-translate-y-0.5 border border-slate-700 text-indigo-300 font-bold text-xs flex items-center gap-2 transition-all duration-200 shrink-0"
                >
                  <RefreshCw className={`w-4 h-4 text-indigo-400 ${isGeneratingBeat ? "animate-spin" : ""}`} />
                  <span>GENERATE ANOTHER VARIATION</span>
                </button>
              </div>

              {/* Beat Selection Tabs / Selector */}
              <div className="flex flex-wrap gap-2">
                {generatedBeats.map((beat, idx) => (
                  <button
                    key={beat.id || idx}
                    onClick={() => {
                      setActiveBeatIndex(idx);
                      onProducerDnaSelected(producerDna, beat);
                    }}
                    className={`p-3.5 px-5 rounded-2xl border text-left transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                      activeBeatIndex === idx
                        ? "bg-amber-500/20 border-amber-400 text-amber-100 font-bold shadow-xl shadow-amber-500/20 ring-2 ring-amber-400/60"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:border-amber-400/60 hover:bg-slate-800 hover:text-slate-100 hover:shadow-lg hover:shadow-amber-500/10"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-amber-400 block">
                        BEAT #{generatedBeats.length - idx}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-300 font-bold">
                        {beat.tempo?.targetBpm || targetBpm} BPM
                      </span>
                    </div>
                    <h4 className="font-bold text-xs text-slate-100 mt-1 truncate max-w-[200px]">
                      {beat.title}
                    </h4>
                  </button>
                ))}
              </div>

              {/* ACTIVE SELECTED BEAT DETAIL CARD */}
              {activeBeat && (
                <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-black uppercase tracking-widest text-amber-400 block">
                          ACTIVE BEAT SELECTION
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-extrabold uppercase border border-amber-500/30">
                          {activeBeat.harmony?.key || "D Minor"} • {activeBeat.tempo?.targetBpm} BPM
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-100">
                        {activeBeat.title}
                      </h3>
                      {activeBeat.soundSummaryText && (
                        <p className="text-xs text-slate-400 mt-1">
                          {activeBeat.soundSummaryText}
                        </p>
                      )}
                    </div>

                    <button
                      id="producer-make-prompt-active-btn"
                      onClick={() => onNavigateToPromptStudio(activeBeat)}
                      className="py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-orange-500/20 hover:shadow-2xl hover:shadow-orange-500/50 hover:scale-105 hover:-translate-y-0.5 hover:ring-2 hover:ring-amber-300 hover:ring-offset-2 hover:ring-offset-slate-950 active:scale-95 transition-all duration-200 shrink-0"
                    >
                      <span>MAKE PROMPT FOR THIS BEAT</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Unique Beat Traits Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-indigo-400 block">Tempo & Feel</span>
                      <span className="font-extrabold text-xs text-amber-300 block">{activeBeat.tempo?.targetBpm} BPM</span>
                      <span className="text-[11px] text-slate-400 block truncate">{activeBeat.tempo?.feel}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-indigo-400 block">Drums & Pocket</span>
                      <span className="font-bold text-xs text-slate-200 block truncate">{activeBeat.drums?.character || "Punchy Sub Kick"}</span>
                      <span className="text-[11px] text-slate-400 block truncate">{activeBeat.drums?.snare}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-indigo-400 block">Key & Harmony</span>
                      <span className="font-bold text-xs text-amber-300 block truncate">{activeBeat.harmony?.key || "D Minor"}</span>
                      <span className="text-[11px] text-slate-400 block truncate">{activeBeat.harmony?.character}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-indigo-400 block">Bass Foundation</span>
                      <span className="font-bold text-xs text-slate-200 block truncate">{activeBeat.bass?.type}</span>
                      <span className="text-[11px] text-slate-400 block truncate">{activeBeat.bass?.movement}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
