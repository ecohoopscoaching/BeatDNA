import React, { useState, useEffect } from "react";
import { Library, Disc, Trash2, ArrowRight, Download, Upload, Clock, Sparkles, History } from "lucide-react";
import { Project, SoundDNA, BeatDNA } from "../types/dna";

interface MyBeatsProps {
  projects: Project[];
  onSelectProject: (proj: Project) => void;
  onDeleteProject: (projId: string) => void;
  onImportProjectJson: (jsonStr: string) => void;
}

export const MyBeats: React.FC<MyBeatsProps> = ({
  projects,
  onSelectProject,
  onDeleteProject,
  onImportProjectJson,
}) => {
  const [selectedProjectForHistory, setSelectedProjectForHistory] = useState<Project | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">
          MY BEATS & PROJECTS
        </h2>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Your saved Beat DNA breakdowns, producer research, sound directions, and prompt history.
        </p>
      </div>

      {/* Projects List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Library className="w-5 h-5 text-amber-400" />
            Saved Beat DNA Projects ({projects.length})
          </h3>

          <label className="py-2 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer transition-all">
            <Upload className="w-4 h-4 text-amber-400" />
            <span>Import JSON</span>
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    if (ev.target?.result) {
                      onImportProjectJson(ev.target.result as string);
                    }
                  };
                  reader.readAsText(e.target.files[0]);
                }
              }}
            />
          </label>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <Disc className="w-12 h-12 text-slate-700 animate-spin-slow mx-auto" />
            <p className="text-slate-400 text-sm font-medium">
              No saved projects yet. Start by analyzing a beat or describing a sound!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/40 transition-all space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider">
                      {proj.sourceType.replace("_", " ")}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(proj.updatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h4 className="font-bold text-slate-100 text-base group-hover:text-amber-300 transition-colors">
                    {proj.title}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {proj.beatDna?.simpleSummary || proj.soundDna?.rhythm?.feel || "Saved Sound Direction"}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                  <button
                    onClick={() => onDeleteProject(proj.id)}
                    className="p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    {proj.promptHistory && proj.promptHistory.length > 1 && (
                      <button
                        onClick={() => setSelectedProjectForHistory(proj)}
                        className="py-1.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs flex items-center gap-1.5"
                      >
                        <History className="w-3.5 h-3.5 text-amber-400" />
                        <span>History ({proj.promptHistory.length})</span>
                      </button>
                    )}

                    <button
                      onClick={() => onSelectProject(proj)}
                      className="py-1.5 px-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1 shadow-md shadow-amber-500/20"
                    >
                      <span>OPEN</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Version History Modal */}
      {selectedProjectForHistory && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <History className="w-5 h-5 text-amber-400" />
                Prompt Version History
              </h3>
              <button
                onClick={() => setSelectedProjectForHistory(null)}
                className="text-slate-400 hover:text-slate-200 text-sm font-bold"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {selectedProjectForHistory.promptHistory?.map((ver, idx) => (
                <div key={ver.id || idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-400 font-mono text-[10px]">
                    <span>Version {ver.versionNumber} ({ver.platform})</span>
                    <span>{new Date(ver.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-slate-200 font-mono line-clamp-3 bg-slate-900 p-2.5 rounded-xl border border-slate-850">
                    {ver.promptText}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
