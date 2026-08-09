import React, { useState } from "react";
import { SlidersHorizontal, Sparkles, ArrowRight, Disc, HelpCircle, Layers, CheckCircle2, UserCheck } from "lucide-react";
import { SoundDNA } from "../types/dna";

interface SoundDescriberProps {
  onSoundDnaCreated: (soundDna: SoundDNA) => void;
  onNavigateToPromptStudio: (soundDna: SoundDNA) => void;
}

const INSPIRATION_EXAMPLES = [
  "I want that big Quincy Jones musical feel, but with grimy hip-hop drums.",
  "Make a dark 90s boom-bap beat with dusty piano stabs and heavy sub bass.",
  "Give me Timbaland drums with warm 70s soul music and smooth Rhodes.",
  "I want a confident West Coast bounce like Dr. Dre with clean grand piano stabs.",
  "Make the music pretty with gospel chords, but make the drums ugly and raw."
];

export const SoundDescriber: React.FC<SoundDescriberProps> = ({
  onSoundDnaCreated,
  onNavigateToPromptStudio,
}) => {
  const [inputText, setInputText] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Result state
  const [soundDna, setSoundDna] = useState<SoundDNA | null>(null);
  const [explanationText, setExplanationText] = useState<string>("");
  const [followUpQuestion, setFollowUpQuestion] = useState<{ question: string; options: string[]; defaultChoice: string } | null>(null);

  const handleBuildSound = async (textToUse?: string) => {
    const prompt = textToUse || inputText;
    if (!prompt.trim()) return;

    setIsBuilding(true);
    setErrorText(null);

    try {
      const res = await fetch("/api/parse-sound-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promptText: prompt }),
      });

      if (!res.ok) {
        throw new Error("Failed to process sound idea. Please try again.");
      }

      const data = await res.json();
      setSoundDna(data.soundDna);
      setExplanationText(data.explanationText);
      setFollowUpQuestion(data.followUpQuestion || null);
      onSoundDnaCreated(data.soundDna);
    } catch (err: any) {
      setErrorText(err.message || "Failed to build sound. Please try again.");
    } finally {
      setIsBuilding(false);
    }
  };

  const handleApplyFollowUpChoice = async (choice: string) => {
    if (!soundDna) return;
    setIsBuilding(true);

    try {
      const res = await fetch("/api/patch-sound-dna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSoundDna: soundDna,
          instruction: `Selected follow up choice: ${choice}`,
          lockedTraits: soundDna.lockedTraits || [],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSoundDna(data.updatedSoundDna);
        setFollowUpQuestion(null);
        onSoundDnaCreated(data.updatedSoundDna);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">
          DESCRIBE YOUR SOUND
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Tell us what kind of beat you want in plain English. The AI thinks like a great producer and translates your words into Sound DNA.
        </p>
      </div>

      {/* Main Input Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-amber-400 block flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-amber-400" />
            WHAT DO YOU WANT TO HEAR?
          </label>

          <textarea
            id="sound-description-input"
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Tell me what kind of beat you want... e.g. 'I want that big Quincy Jones musical feel, but with grimy hip-hop drums.'"
            className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-amber-500 transition-colors leading-relaxed"
          />
        </div>

        {/* Preset Inspiration Chips */}
        <div className="space-y-2">
          <span className="text-[11px] font-semibold text-slate-400 block">
            Click an example to try:
          </span>
          <div className="flex flex-wrap gap-2">
            {INSPIRATION_EXAMPLES.map((ex, i) => (
              <button
                key={i}
                onClick={() => {
                  setInputText(ex);
                  handleBuildSound(ex);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 text-[11px] text-slate-300 transition-all text-left"
              >
                &ldquo;{ex}&rdquo;
              </button>
            ))}
          </div>
        </div>

        <button
          id="build-my-sound-btn"
          disabled={isBuilding || !inputText.trim()}
          onClick={() => handleBuildSound()}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 disabled:opacity-50 text-slate-950 font-black text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20 active:scale-[0.98] transition-all"
        >
          {isBuilding ? (
            <>
              <Disc className="w-5 h-5 fill-slate-950 animate-spin" />
              <span>BUILDING YOUR SOUND DNA...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>BUILD MY SOUND</span>
            </>
          )}
        </button>

        {errorText && (
          <p className="text-xs text-red-400 text-center font-medium">{errorText}</p>
        )}
      </div>

      {/* Resulting Sound DNA Card */}
      {soundDna && !isBuilding && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-amber-400 block mb-1">
                  STRUCTURED SOUND DNA
                </span>
                <h3 className="text-2xl font-black text-slate-100">
                  {soundDna.title || "Your Custom Sound Direction"}
                </h3>
              </div>

              <button
                id="sound-describer-make-prompt-btn"
                onClick={() => onNavigateToPromptStudio(soundDna)}
                className="py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-orange-500/20 transition-all"
              >
                <span>MAKE MY PROMPT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* AI Explanation */}
            {explanationText && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                  PRODUCER TRANSLATION
                </span>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {explanationText}
                </p>
              </div>
            )}

            {/* Layer Assignment / Trait Ownership */}
            {soundDna.traitOwnership && Object.keys(soundDna.traitOwnership).length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  LAYER ASSIGNMENTS
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {Object.entries(soundDna.traitOwnership).map(([layer, source], idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">
                        {layer}
                      </span>
                      <span className="font-semibold text-slate-200 block mt-0.5">
                        {source}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Adaptive Follow-up Question if choices are ambiguous */}
            {followUpQuestion && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                  <HelpCircle className="w-4 h-4" />
                  <span>NARROW YOUR SOUND DIRECTION</span>
                </div>
                <p className="text-sm font-semibold text-slate-200">
                  {followUpQuestion.question}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {followUpQuestion.options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleApplyFollowUpChoice(opt)}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/40 text-xs font-semibold text-slate-200 hover:text-amber-300 transition-all"
                    >
                      {opt}
                    </button>
                  ))}
                  <button
                    onClick={() => handleApplyFollowUpChoice("YOU DECIDE")}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs shadow-sm hover:bg-amber-400 transition-all"
                  >
                    YOU DECIDE
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
