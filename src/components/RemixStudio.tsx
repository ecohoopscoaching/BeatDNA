import React, { useState } from "react";
import { RefreshCw, Sparkles, ArrowRight, Disc, Sliders, Layers } from "lucide-react";
import { BeatDNA, SoundDNA } from "../types/dna";

interface RemixStudioProps {
  beatDna?: BeatDNA;
  currentSoundDna?: SoundDNA;
  onRemixCompleted: (soundDna: SoundDNA) => void;
  onNavigateToPromptStudio: (soundDna: SoundDNA) => void;
}

const CHANGE_OPTIONS = [
  "Darker", "Brighter", "More Soulful", "More Aggressive",
  "More Laid Back", "More Modern", "More Old School",
  "Harder Drums", "Softer Drums", "More Bass", "Less Bass",
  "More Space", "More Musical", "Faster", "Slower",
  "More Gritty", "Cleaner"
];

export const RemixStudio: React.FC<RemixStudioProps> = ({
  beatDna,
  currentSoundDna,
  onRemixCompleted,
  onNavigateToPromptStudio,
}) => {
  const [selectedChanges, setSelectedChanges] = useState<string[]>([]);
  const [remixStrength, setRemixStrength] = useState<"Close" | "Fresh Take" | "Completely Reimagined">("Fresh Take");
  const [producerInfluenceText, setProducerInfluenceText] = useState("");
  const [anythingElseText, setAnythingElseText] = useState("");
  const [isRemixing, setIsRemixing] = useState(false);

  const toggleChangeOption = (opt: string) => {
    setSelectedChanges((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  const handleRunRemix = async () => {
    setIsRemixing(true);

    try {
      const combinedPrompt = `Remix Instructions:
      - Desired Changes: ${selectedChanges.join(", ")}
      - Remix Strength: ${remixStrength}
      ${producerInfluenceText ? `- Producer Influence: ${producerInfluenceText}` : ""}
      ${anythingElseText ? `- Additional Directions: ${anythingElseText}` : ""}
      `;

      const res = await fetch("/api/parse-sound-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptText: combinedPrompt,
          existingBeatDna: beatDna,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        onRemixCompleted(data.soundDna);
        onNavigateToPromptStudio(data.soundDna);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRemixing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">
          REMIX & REIMAGINE
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Reshape the beat while keeping its core soul. Select what to preserve, what to change, and add producer influences.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl">
        {/* WHAT DO YOU WANT TO CHANGE? */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-wider text-amber-400 block">
            WHAT DO YOU WANT TO CHANGE?
          </label>

          <div className="flex flex-wrap gap-2">
            {CHANGE_OPTIONS.map((opt) => {
              const isSelected = selectedChanges.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => toggleChangeOption(opt)}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-md"
                      : "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-amber-500/40"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* HOW DIFFERENT SHOULD IT BE? Slider */}
        <div className="space-y-3 p-5 rounded-2xl bg-slate-950 border border-slate-800">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
            HOW DIFFERENT SHOULD IT BE?
          </label>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {(["Close", "Fresh Take", "Completely Reimagined"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setRemixStrength(mode)}
                className={`py-3 px-2 rounded-xl text-xs font-extrabold transition-all ${
                  remixStrength === mode
                    ? "bg-indigo-600 text-slate-100 border border-indigo-400 shadow-md"
                    : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* ADD PRODUCER INFLUENCE */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
            ADD PRODUCER INFLUENCE (OPTIONAL)
          </label>
          <input
            id="remix-producer-influence-input"
            type="text"
            value={producerInfluenceText}
            onChange={(e) => setProducerInfluenceText(e.target.value)}
            placeholder="e.g. 'Keep this groove but give the drums a grimy DJ Premier-type character'"
            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        {/* TELL US ANYTHING ELSE */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
            TELL US ANYTHING ELSE
          </label>
          <textarea
            id="remix-anything-else-input"
            rows={3}
            value={anythingElseText}
            onChange={(e) => setAnythingElseText(e.target.value)}
            placeholder="Keep the piano. Make the drums hit harder and add strings in the hook..."
            className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>

        <button
          id="generate-remix-btn"
          disabled={isRemixing}
          onClick={handleRunRemix}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-slate-100 font-black text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/20 active:scale-[0.98] transition-all"
        >
          {isRemixing ? (
            <>
              <Disc className="w-5 h-5 animate-spin" />
              <span>REMIXING SOUND DNA...</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-5 h-5" />
              <span>BUILD REMIX PROMPT</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
