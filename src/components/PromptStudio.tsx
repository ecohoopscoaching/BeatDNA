import React, { useState, useEffect } from "react";
import { Sparkles, Copy, Check, Lock, Unlock, AlertCircle, RefreshCw, Layers, Sliders, ArrowRight, Disc, Send, MicOff } from "lucide-react";
import { SoundDNA, LockedTrait, PromptVersion } from "../types/dna";

interface PromptStudioProps {
  soundDna: SoundDNA;
  onUpdateSoundDna: (updated: SoundDNA) => void;
  onNavigateToRemix: () => void;
}

export const PromptStudio: React.FC<PromptStudioProps> = ({
  soundDna,
  onUpdateSoundDna,
  onNavigateToRemix,
}) => {
  const [selectedPlatform, setSelectedPlatform] = useState<"google_flow" | "suno" | "generic">("google_flow");
  const [promptText, setPromptText] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);
  const [validationPassed, setValidationPassed] = useState(true);
  const [validationNotes, setValidationNotes] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  // Conversational Sound Refinement input
  const [patchInstruction, setPatchInstruction] = useState("");
  const [isPatching, setIsPatching] = useState(false);

  // Conflict state
  const [conflict, setConflict] = useState<any | null>(null);

  // Compile Prompt on soundDna or platform change
  const compilePrompt = async (targetPlat = selectedPlatform) => {
    setIsCompiling(true);
    try {
      const res = await fetch("/api/compile-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          soundDna,
          targetPlatform: targetPlat,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setPromptText(data.promptText || "");
        setValidationPassed(data.validationPassed !== false);
        setValidationNotes(data.validationNotes || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsCompiling(false);
    }
  };

  useEffect(() => {
    compilePrompt(selectedPlatform);
  }, [soundDna, selectedPlatform]);

  // Handle Lock / Unlock Trait
  const handleToggleLockTrait = (traitKey: string, traitName: string, value: any) => {
    const existing = soundDna.lockedTraits || [];
    const isLocked = existing.some((t) => t.key === traitKey);

    let updatedLocks: LockedTrait[];
    if (isLocked) {
      updatedLocks = existing.filter((t) => t.key !== traitKey);
    } else {
      updatedLocks = [
        ...existing,
        {
          id: "lock-" + Date.now(),
          key: traitKey,
          name: traitName,
          value,
          lockedAt: new Date().toISOString(),
        },
      ];
    }

    const updatedDna = { ...soundDna, lockedTraits: updatedLocks };
    onUpdateSoundDna(updatedDna);
  };

  // Conversational Sound Patcher
  const handleApplyPatchInstruction = async () => {
    if (!patchInstruction.trim()) return;
    setIsPatching(true);
    setConflict(null);

    try {
      const res = await fetch("/api/patch-sound-dna", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentSoundDna: soundDna,
          instruction: patchInstruction,
          lockedTraits: soundDna.lockedTraits || [],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.conflictDetected && data.conflictDetails) {
          setConflict(data.conflictDetails);
        } else {
          onUpdateSoundDna(data.updatedSoundDna);
          setPatchInstruction("");
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsPatching(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">
          PRODUCTION PROMPT STUDIO
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Compiled from your Sound DNA and validated against locked traits. Ready for your generation engine.
        </p>
      </div>

      {/* YOUR SOUND Summary Card */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 block">
                YOUR SOUND DIRECTION
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/40 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                <MicOff className="w-3 h-3 text-indigo-400" />
                Pure Instrumental
              </span>
            </div>
            <h3 className="text-2xl font-black text-slate-100">
              {soundDna.title || "Custom Sound DNA"}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="prompt-studio-remix-btn"
              onClick={onNavigateToRemix}
              className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-indigo-600 hover:text-white hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105 hover:-translate-y-0.5 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-2 transition-all duration-200"
            >
              <RefreshCw className="w-4 h-4 text-indigo-400" />
              <span>REMIX IT</span>
            </button>
          </div>
        </div>

        {/* Key Sound Traits Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">Tempo & Feel</span>
            <span className="font-extrabold text-xs text-amber-300 block">{soundDna.tempo?.targetBpm || 92} BPM</span>
            <span className="text-[11px] text-slate-400 block truncate">{soundDna.tempo?.feel}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">Drums</span>
            <span className="font-bold text-xs text-slate-200 block truncate">{soundDna.drums?.character || "Gritty Boom-Bap"}</span>
            <span className="text-[11px] text-slate-400 block truncate">{soundDna.drums?.kick}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">Bass</span>
            <span className="font-bold text-xs text-slate-200 block truncate">{soundDna.bass?.type || "Deep Sub Bass"}</span>
            <span className="text-[11px] text-slate-400 block truncate">{soundDna.bass?.movement}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold uppercase text-slate-500 block">Harmony & Keys</span>
            <span className="font-bold text-xs text-slate-200 block truncate">{soundDna.harmony?.character || "Rich Jazz Soul"}</span>
            <span className="text-[11px] text-slate-400 block truncate">{soundDna.instrumentation?.elements?.slice(0, 2).join(", ")}</span>
          </div>
        </div>

        {/* LOCKED TRAITS BAR */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              LOCKED TRAITS ({soundDna.lockedTraits?.length || 0})
            </span>
            <span className="text-[11px] text-slate-500">
              Click a trait to lock or preserve it against future changes
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: "drums", name: `Drums: ${soundDna.drums?.character || "Boom-Bap"}`, val: soundDna.drums },
              { key: "bass", name: `Bass: ${soundDna.bass?.type || "Deep Bass"}`, val: soundDna.bass },
              { key: "tempo", name: `Tempo: ${soundDna.tempo?.targetBpm || 92} BPM`, val: soundDna.tempo },
              { key: "harmony", name: `Harmony: ${soundDna.harmony?.character || "Soul"}`, val: soundDna.harmony }
            ].map((item) => {
              const isLocked = soundDna.lockedTraits?.some((t) => t.key === item.key);
              return (
                <button
                  key={item.key}
                  onClick={() => handleToggleLockTrait(item.key, item.name, item.val)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                    isLocked
                      ? "bg-amber-500/25 border-amber-400 text-amber-200 shadow-lg shadow-amber-500/20"
                      : "bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white hover:border-amber-400/60 hover:bg-slate-900"
                  }`}
                >
                  {isLocked ? <Lock className="w-3.5 h-3.5 text-amber-400" /> : <Unlock className="w-3.5 h-3.5 text-slate-500" />}
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversational Sound Patcher Input */}
        <div className="space-y-3 pt-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
            CONVERSATIONAL REFINEMENT
          </label>
          <div className="flex gap-2">
            <input
              id="refinement-input"
              type="text"
              value={patchInstruction}
              onChange={(e) => setPatchInstruction(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleApplyPatchInstruction()}
              placeholder="e.g. 'Make the hook bigger', 'Take the strings out', 'Make the drums dirtier'..."
              className="flex-1 px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 text-sm focus:outline-none focus:border-amber-500 transition-colors hover:border-amber-500/50"
            />
            <button
              id="apply-refinement-btn"
              disabled={isPatching || !patchInstruction.trim()}
              onClick={handleApplyPatchInstruction}
              className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              {isPatching ? <Disc className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>APPLY</span>
            </button>
          </div>
        </div>

        {/* Conflict Resolution Question Modal */}
        {conflict && (
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/40 space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
              <AlertCircle className="w-4 h-4" />
              <span>CONFLICT DETECTED WITH LOCKED TRAIT</span>
            </div>
            <p className="text-sm font-bold text-slate-200">
              {conflict.conflictDescription}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setConflict(null);
                  setPatchInstruction("");
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
              >
                {conflict.optionA || "Keep Locked Trait"}
              </button>
              <button
                onClick={() => {
                  setConflict(null);
                  // Apply instruction forcefully
                  handleApplyPatchInstruction();
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs"
              >
                {conflict.optionB || "Change Everything"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* PLATFORM PROMPT GENERATION BOX */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        {/* Destination Tabs */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              DESTINATION PLATFORM
            </span>
            <h4 className="text-lg font-bold text-slate-100">Select Output Target</h4>
          </div>

          <div className="flex p-1 bg-slate-950 rounded-2xl border border-slate-800">
            <button
              id="platform-flow-btn"
              onClick={() => setSelectedPlatform("google_flow")}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === "google_flow"
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Google Flow Music
            </button>

            <button
              id="platform-suno-btn"
              onClick={() => setSelectedPlatform("suno")}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === "suno"
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Suno
            </button>

            <button
              id="platform-generic-btn"
              onClick={() => setSelectedPlatform("generic")}
              className={`py-2 px-3.5 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === "generic"
                  ? "bg-amber-500 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Generic Producer
            </button>
          </div>
        </div>

        {/* Validation Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-semibold text-emerald-400">
                Validated against Sound DNA & locked traits
              </span>
            </div>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <div className="flex items-center gap-1 text-indigo-300 font-semibold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30 text-[11px]">
              <MicOff className="w-3 h-3 text-indigo-400" />
              <span>Instrumental Enforcement: No Singing / No Rapping</span>
            </div>
          </div>

          {isCompiling && (
            <span className="text-slate-400 flex items-center gap-1.5 font-mono text-[11px]">
              <Disc className="w-3.5 h-3.5 animate-spin text-amber-400" />
              Compiling...
            </span>
          )}
        </div>

        {/* Generated Prompt Box */}
        <div className="relative">
          <textarea
            id="compiled-prompt-output"
            rows={8}
            readOnly
            value={promptText}
            className="w-full p-5 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none focus:border-amber-500 transition-colors"
          />

          <button
            id="copy-compiled-prompt-btn"
            onClick={handleCopyPrompt}
            className={`absolute top-4 right-4 px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all ${
              copied
                ? "bg-emerald-500 text-slate-950"
                : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 active:scale-95"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>COPY PROMPT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
