import React, { useState } from "react";
import { Music2, Sparkles, Plus, Menu, X } from "lucide-react";

interface NavbarProps {
  activeView: "home" | "analyzer" | "describer" | "producer" | "promptStudio" | "remix" | "myBeats";
  setActiveView: (view: any) => void;
  hasActiveProject: boolean;
  activeProjectTitle?: string;
  onNewProject: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  setActiveView,
  hasActiveProject,
  activeProjectTitle,
  onNewProject,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "analyzer", label: "Beat Analyzer" },
    { id: "describer", label: "Describe Sound" },
    { id: "producer", label: "Producer DNA" },
    { id: "myBeats", label: "My Beats" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#060608]/90 backdrop-blur-md border-b border-white/10 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          id="nav-logo-btn"
          onClick={() => {
            setActiveView("home");
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 shrink-0 text-left focus:outline-none group"
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <Music2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-black tracking-tight text-white uppercase italic">
            BEAT <span className="text-indigo-400">DNA</span>
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}-btn`}
                onClick={() => setActiveView(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                  isActive
                    ? "bg-indigo-500/25 text-indigo-300 font-bold border border-indigo-400/50 shadow-md shadow-indigo-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/10 hover:shadow-sm"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {hasActiveProject && (
            <button
              id="nav-prompt-studio-btn"
              onClick={() => {
                setActiveView("promptStudio");
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 hover:scale-105 hover:-translate-y-0.5 ${
                activeView === "promptStudio"
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/30 ring-2 ring-indigo-400/50"
                  : "bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/35 border border-indigo-500/40 hover:border-indigo-400 shadow-md shadow-indigo-500/10"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-300 animate-pulse" />
              <span>Prompt Studio</span>
            </button>
          )}

          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />

          <button
            id="nav-new-project-btn"
            onClick={() => {
              onNewProject();
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase text-slate-400 hover:text-white hover:bg-white/10 hover:scale-105 hover:shadow-sm whitespace-nowrap transition-all duration-200"
            title="Start New Project"
          >
            <Plus className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">New Project</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/5"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#09090d] px-4 py-3 space-y-1 animate-fade-in">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold tracking-wide whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

