import React from "react";
import { Youtube, Upload, Mic, SlidersHorizontal, UserCheck, ArrowRight, Sparkles, Disc, Music } from "lucide-react";

interface HomeScreenProps {
  onSelectOption: (option: "analyzer" | "describer" | "producer") => void;
  onSelectSampleBeat: (sampleBeatId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectOption,
  onSelectSampleBeat,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16 space-y-12">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black leading-[0.92] tracking-tight mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent uppercase">
          HEAR IT. BREAK IT DOWN.<br />
          <span className="text-indigo-400">REBUILD IT.</span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Bring us a beat or tell us what you hear in your head. We&apos;ll understand the sound and help you build your own production.
        </p>
      </div>

      {/* Starting Point Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Option 1: Analyze */}
        <div
          onClick={() => onSelectOption("analyzer")}
          className="group bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-between hover:bg-white/10 hover:border-indigo-500/60 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden min-h-[320px]"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-40 group-hover:scale-110 transition-all pointer-events-none">
            <Music className="w-16 h-16 text-indigo-400" />
          </div>
          <div>
            <div className="text-indigo-400 font-bold text-xs tracking-widest uppercase mb-2">
              Starting Point 1
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">I Have a Beat</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Paste a YouTube link or upload an audio file to extract the core DNA.
            </p>
          </div>
          <button
            id="home-analyze-beat-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelectOption("analyzer");
            }}
            className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-lg group-hover:bg-indigo-500 group-hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-200 mt-6 flex items-center justify-center gap-2"
          >
            <span>Analyze a Beat</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Option 2: Describe */}
        <div
          onClick={() => onSelectOption("describer")}
          className="group bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-between hover:bg-white/10 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden min-h-[320px]"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-40 group-hover:scale-110 transition-all pointer-events-none">
            <SlidersHorizontal className="w-16 h-16 text-cyan-400" />
          </div>
          <div>
            <div className="text-cyan-400 font-bold text-xs tracking-widest uppercase mb-2">
              Starting Point 2
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">I Have a Sound</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Speak naturally. Tell us the mood, era, or specific vibe you are imagining.
            </p>
          </div>
          <button
            id="home-describe-sound-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelectOption("describer");
            }}
            className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-lg group-hover:bg-cyan-500 group-hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-200 mt-6 flex items-center justify-center gap-2"
          >
            <span>Describe My Sound</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Option 3: Producer */}
        <div
          onClick={() => onSelectOption("producer")}
          className="group bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col justify-between hover:bg-white/10 hover:border-amber-500/60 hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer relative overflow-hidden min-h-[320px]"
        >
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-40 group-hover:scale-110 transition-all pointer-events-none">
            <UserCheck className="w-16 h-16 text-amber-500" />
          </div>
          <div>
            <div className="text-amber-500 font-bold text-xs tracking-widest uppercase mb-2">
              Starting Point 3
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">I Want a Producer</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Choose a legend like Dr. Dre or J Dilla and explore their signature DNA.
            </p>
          </div>
          <button
            id="home-find-producer-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelectOption("producer");
            }}
            className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-lg group-hover:bg-amber-500 group-hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-200 mt-6 flex items-center justify-center gap-2"
          >
            <span>Find a Producer</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Instant Demo / Sample Beats Row */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Disc className="w-5 h-5 text-indigo-400 animate-spin-slow" />
              Try a Pre-Analyzed Sample Beat
            </h3>
            <p className="text-xs text-slate-400">
              Want to see Beat DNA in action instantly? Click a sample beat below.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <button
            id="sample-beat-1-btn"
            onClick={() => onSelectSampleBeat("sample-1")}
            className="p-5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 hover:border-indigo-500 hover:shadow-xl hover:shadow-indigo-500/20 hover:-translate-y-0.5 text-left transition-all duration-200 group flex items-start justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-wider">
                  91 BPM
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-slate-300 text-[10px] font-medium">
                  D Minor
                </span>
              </div>
              <h4 className="font-bold text-white group-hover:text-indigo-300 transition-colors">
                Midnight Soul Reflection
              </h4>
              <p className="text-xs text-slate-400 line-clamp-1">
                Laid-back 90s NYC style beat with warm Rhodes & swung drums
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all mt-1" />
          </button>

          <button
            id="sample-beat-2-btn"
            onClick={() => onSelectSampleBeat("sample-2")}
            className="p-5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-0.5 text-left transition-all duration-200 group flex items-start justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                  96 BPM
                </span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-slate-300 text-[10px] font-medium">
                  C Minor
                </span>
              </div>
              <h4 className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                West Coast Sunset Drive
              </h4>
              <p className="text-xs text-slate-400 line-clamp-1">
                Crisp West Coast bounce with piano stabs & sub-bass knock
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all mt-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
