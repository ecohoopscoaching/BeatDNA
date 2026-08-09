import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HomeScreen } from "./components/HomeScreen";
import { BeatAnalyzer } from "./components/BeatAnalyzer";
import { SoundDescriber } from "./components/SoundDescriber";
import { ProducerStudio } from "./components/ProducerStudio";
import { PromptStudio } from "./components/PromptStudio";
import { RemixStudio } from "./components/RemixStudio";
import { MyBeats } from "./components/MyBeats";
import { BeatDNA, SoundDNA, ProducerDNA, Project } from "./types/dna";
import { SAMPLE_BEATS } from "./lib/sampleBeats";

export default function App() {
  const [activeView, setActiveView] = useState<
    "home" | "analyzer" | "describer" | "producer" | "promptStudio" | "remix" | "myBeats"
  >("home");

  // Saved Projects List
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("beat_dna_projects");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Currently Active Project State
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Save projects to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("beat_dna_projects", JSON.stringify(projects));
    } catch (e) {
      console.error("Failed to save projects to localStorage", e);
    }
  }, [projects]);

  // Helper to save or update active project in history
  const saveOrUpdateProject = (proj: Project) => {
    setActiveProject(proj);
    setProjects((prev) => {
      const idx = prev.findIndex((p) => p.id === proj.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = proj;
        return copy;
      }
      return [proj, ...prev];
    });
  };

  // Start New Project
  const handleNewProject = () => {
    setActiveProject(null);
    setActiveView("home");
  };

  // Handle Analyzed Beat
  const handleBeatAnalyzed = (beatDna: BeatDNA) => {
    const proj: Project = {
      id: activeProject?.id || "proj-" + Date.now(),
      title: beatDna.title || "Analyzed Beat",
      sourceType: "beat_analyzer",
      beatDna,
      createdAt: activeProject?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrUpdateProject(proj);
  };

  // Handle Sound DNA Created
  const handleSoundDnaCreated = (soundDna: SoundDNA) => {
    const proj: Project = {
      id: activeProject?.id || "proj-" + Date.now(),
      title: soundDna.title || "Custom Sound DNA",
      sourceType: "sound_describer",
      soundDna,
      beatDna: activeProject?.beatDna,
      producerDna: activeProject?.producerDna,
      createdAt: activeProject?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrUpdateProject(proj);
  };

  // Handle Producer DNA Selected
  const handleProducerDnaSelected = (producerDna: ProducerDNA, soundDna: SoundDNA) => {
    const proj: Project = {
      id: activeProject?.id || "proj-" + Date.now(),
      title: soundDna.title || `${producerDna.producer} Production`,
      sourceType: "producer_dna",
      producerDna,
      soundDna,
      createdAt: activeProject?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrUpdateProject(proj);
  };

  // Handle Sample Beat Selection from Home Screen
  const handleSelectSampleBeat = (sampleId: string) => {
    const sampleBeat = SAMPLE_BEATS[sampleId];
    if (sampleBeat) {
      handleBeatAnalyzed(sampleBeat);
      setActiveView("analyzer");
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] text-slate-100 flex flex-col font-sans relative overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Atmospheric Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-900/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Scanned Grid Lines (Graphic Detail) */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <Navbar
        activeView={activeView}
        setActiveView={setActiveView}
        hasActiveProject={!!activeProject}
        activeProjectTitle={activeProject?.title}
        onNewProject={handleNewProject}
      />

      <main className="flex-1 relative z-10">
        {activeView === "home" && (
          <HomeScreen
            onSelectOption={(option) => setActiveView(option)}
            onSelectSampleBeat={handleSelectSampleBeat}
          />
        )}

        {activeView === "analyzer" && (
          <BeatAnalyzer
            initialBeatDna={activeProject?.beatDna}
            onBeatAnalyzed={handleBeatAnalyzed}
            onNavigateToPromptStudio={(beatDna) => {
              handleBeatAnalyzed(beatDna);
              // Build baseline SoundDNA if not present
              if (!activeProject?.soundDna) {
                handleSoundDnaCreated({
                  id: "sound-" + Date.now(),
                  title: beatDna.title,
                  tempo: { targetBpm: beatDna.tempo.bpm, range: [beatDna.tempo.bpm - 2, beatDna.tempo.bpm + 2], feel: beatDna.tempo.feel },
                  mood: beatDna.mood,
                  rhythm: { feel: beatDna.tempo.feel, swing: beatDna.drums.quantization, quantization: beatDna.drums.quantization },
                  drums: { character: beatDna.drums.snareCharacter, kick: beatDna.drums.kickCharacter, snare: beatDna.drums.snareCharacter, hats: beatDna.drums.hiHatDensity, saturation: beatDna.texture.reverbDelay },
                  bass: { type: beatDna.bass.type, movement: beatDna.bass.movement, weight: "heavy" },
                  harmony: { complexity: beatDna.keyHarmony.complexity, influences: [], character: beatDna.keyHarmony.character },
                  instrumentation: { liveFeel: beatDna.instruments.liveFeel, elements: beatDna.instruments.primary },
                  arrangement: { structure: "Standard Verse/Hook", density: "Dynamic", hookGrowth: "Full" },
                  texture: { character: beatDna.texture.qualities.join(", "), space: beatDna.mix.vocalSpace },
                  vocalSpace: { openMidrange: true, notes: beatDna.mix.vocalSpace },
                  traitOwnership: {
                    drums: beatDna.drums.explanation,
                    bass: beatDna.bass.explanation,
                    harmony: beatDna.keyHarmony.chordMovement,
                    instrumentation: beatDna.instruments.primary.join(", "),
                    arrangement: "Verse/Hook"
                  },
                  lockedTraits: [],
                  producerInfluences: []
                });
              }
              setActiveView("promptStudio");
            }}
            onNavigateToRemix={(beatDna) => {
              handleBeatAnalyzed(beatDna);
              setActiveView("remix");
            }}
          />
        )}

        {activeView === "describer" && (
          <SoundDescriber
            onSoundDnaCreated={handleSoundDnaCreated}
            onNavigateToPromptStudio={(soundDna) => {
              handleSoundDnaCreated(soundDna);
              setActiveView("promptStudio");
            }}
          />
        )}

        {activeView === "producer" && (
          <ProducerStudio
            onProducerDnaSelected={handleProducerDnaSelected}
            onNavigateToPromptStudio={(soundDna) => {
              handleSoundDnaCreated(soundDna);
              setActiveView("promptStudio");
            }}
          />
        )}

        {activeView === "promptStudio" && activeProject?.soundDna && (
          <PromptStudio
            soundDna={activeProject.soundDna}
            onUpdateSoundDna={(updated) => {
              const proj = { ...activeProject, soundDna: updated, updatedAt: new Date().toISOString() };
              saveOrUpdateProject(proj);
            }}
            onNavigateToRemix={() => setActiveView("remix")}
          />
        )}

        {activeView === "remix" && (
          <RemixStudio
            beatDna={activeProject?.beatDna}
            currentSoundDna={activeProject?.soundDna}
            onRemixCompleted={(newSoundDna) => {
              handleSoundDnaCreated(newSoundDna);
            }}
            onNavigateToPromptStudio={(soundDna) => {
              handleSoundDnaCreated(soundDna);
              setActiveView("promptStudio");
            }}
          />
        )}

        {activeView === "myBeats" && (
          <MyBeats
            projects={projects}
            onSelectProject={(proj) => {
              setActiveProject(proj);
              if (proj.soundDna) {
                setActiveView("promptStudio");
              } else if (proj.beatDna) {
                setActiveView("analyzer");
              } else {
                setActiveView("home");
              }
            }}
            onDeleteProject={(projId) => {
              setProjects((prev) => prev.filter((p) => p.id !== projId));
              if (activeProject?.id === projId) {
                setActiveProject(null);
              }
            }}
            onImportProjectJson={(jsonStr) => {
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed.id && (parsed.beatDna || parsed.soundDna)) {
                  saveOrUpdateProject(parsed);
                }
              } catch (e) {
                alert("Invalid project JSON file.");
              }
            }}
          />
        )}
      </main>

      {/* Bottom Interface Status Bar */}
      <footer className="h-14 flex items-center justify-between px-6 sm:px-10 border-t border-white/5 bg-[#080809] z-20 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
          <span>System Ready // AI Engine Active</span>
        </div>
        <div className="flex gap-6 items-center">
          <span>
            Project:{" "}
            <span className="text-slate-300">
              {activeProject?.title || "Untitled_Session_01"}
            </span>
          </span>
          <div className="h-3 w-[1px] bg-white/10 hidden sm:block" />
          <button
            onClick={() => setActiveView("promptStudio")}
            className="text-indigo-400 hover:text-white transition-colors cursor-pointer hidden sm:inline"
          >
            Direct Prompt Studio
          </button>
        </div>
      </footer>
    </div>
  );
}
