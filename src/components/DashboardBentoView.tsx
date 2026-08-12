"use client";

import React from "react";
import { 
  ArrowUpRight, 
  AlertTriangle, 
  Search, 
  Plus, 
  Volume2, 
  TrendingUp, 
  MapPin, 
  Users,
  ChevronDown
} from "lucide-react";
import { Post } from "@/data/postsData";

interface DashboardBentoViewProps {
  posts: Post[];
  onOpenCreatePost: () => void;
}

export const DashboardBentoView: React.FC<DashboardBentoViewProps> = ({
  posts,
  onOpenCreatePost,
}) => {
  return (
    <div className="max-w-7xl mx-auto space-y-5 pb-8">
      {/* Top Bento Row: REVENUE (Coral Red Card) & STABILIZING LABOR COST + VENUE CAPACITY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* MODULE 1: REVENUE / CAMPUS PULSE CARD (Coral Red bg-[#FF5A43] - 7 cols) */}
        <div 
          className="lg:col-span-7 bg-[#FF5A43] text-slate-950 rounded-[36px] p-6 border border-black/10 flex flex-col justify-between relative overflow-hidden min-h-[320px] bento-hover tab-enter"
          style={{ animationDelay: '0s' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-950 text-white flex items-center justify-center font-bold text-sm">
                <TrendingUp className="w-5 h-5 text-[#FF5A43]" />
              </div>
              <h3 className="font-heading font-black text-2xl uppercase tracking-tight">
                CAMPUS PULSE
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-slate-950/10 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-full flex items-center gap-1 cursor-pointer">
                <span>this week</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
              <span className="bg-slate-950/10 text-slate-950 text-xs font-black px-3.5 py-1.5 rounded-full flex items-center gap-1 cursor-pointer">
                <span>UP, +</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Chart & Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end my-4">
            {/* Left Bar Chart */}
            <div className="sm:col-span-7 space-y-2">
              <div className="relative h-36 flex items-end justify-between gap-2 pt-8">
                {/* Floating Tuesday Highlight Badge */}
                <div className="absolute top-0 left-[24%] -translate-x-1/2 bg-slate-950 text-white text-[10px] font-black px-2.5 py-1 rounded-md shadow-md">
                  156,900
                </div>
                
                {[
                  { day: "Mon", height: "h-20" },
                  { day: "Tue", height: "h-28", active: true },
                  { day: "Wen", height: "h-24" },
                  { day: "Thu", height: "h-16" },
                  { day: "Fri", height: "h-32" },
                  { day: "Sat", height: "h-20" },
                  { day: "Sun", height: "h-14" },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                    <div
                      className={`w-full rounded-full transition-all ${
                        item.active
                          ? "bg-slate-950 border-2 border-white"
                          : "bg-slate-950/20"
                      } ${item.height}`}
                    />
                    <span className="text-[10px] font-black uppercase text-slate-950/70">
                      {item.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Metric Boxes */}
            <div className="sm:col-span-5 space-y-3">
              <div className="bg-slate-950/10 p-4 rounded-2xl border border-black/5">
                <div className="flex items-center justify-between text-[11px] font-black uppercase text-slate-950/80 mb-1">
                  <span>TOTAL ENGAGEMENT</span>
                  <span className="bg-slate-950 text-white text-[9px] font-black px-2 py-0.5 rounded-full">
                    +7.5%
                  </span>
                </div>
                <div className="font-heading text-3xl font-black text-slate-950 tracking-tight">
                  156,900 VOTE
                </div>
              </div>

              <div className="bg-slate-950/10 p-4 rounded-2xl border border-black/5">
                <div className="flex items-center justify-between text-[11px] font-black uppercase text-slate-950/80 mb-1">
                  <span>AVG. POST SCORE</span>
                  <span className="bg-slate-950 text-white text-[9px] font-black px-2 py-0.5 rounded-full">
                    +2.4%
                  </span>
                </div>
                <div className="font-heading text-2xl font-black text-slate-950 tracking-tight">
                  +18.50 UP
                </div>
                <span className="text-[10px] text-slate-950/70 font-bold block mt-0.5">Growth vs. Last week</span>
              </div>
            </div>
          </div>
        </div>

        {/* MODULE 2 & 3: STABILIZING LABOR COST + VENUE CAPACITY (Right 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* MODULE 2: STABILIZING LABOR COST (Alert Card bg-[#24272D]) */}
          <div 
            className="bg-[#24272D] text-white rounded-[32px] p-5 border border-white/10 flex items-start justify-between bento-hover tab-enter"
            style={{ animationDelay: '0.08s' }}
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FFC843] text-slate-950 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="font-heading font-black text-lg uppercase tracking-tight text-white">
                  CAMPUS TRAFFIC ALERT
                </h4>
                <p className="text-xs text-slate-400 font-medium leading-relaxed mt-1">
                  Jaipur Metro Green Line work near Jagatpura flyover. Shift ends in <span className="text-[#FFC843] font-bold">2:59:12</span> hours.
                </p>
              </div>
            </div>

            <div className="w-9 h-9 rounded-full bg-white text-slate-950 flex items-center justify-center shrink-0 ml-2">
              <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
            </div>
          </div>

          {/* MODULE 3: VENUE CAPACITY (Electric Lavender Card bg-[#5956FF]) */}
          <div 
            className="bg-[#5956FF] text-white rounded-[32px] p-6 border border-white/10 flex-1 flex flex-col justify-between min-h-[220px] bento-hover tab-enter"
            style={{ animationDelay: '0.16s' }}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-heading font-black text-xl uppercase tracking-tight">
                STUDENT HEATMAP
              </h4>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 text-white text-[11px] font-black px-3 py-1 rounded-full flex items-center gap-1 cursor-pointer">
                  <span>this week</span>
                  <ChevronDown className="w-3 h-3" />
                </span>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>
            </div>

            {/* Percentage circles row */}
            <div className="flex items-center justify-between gap-1 my-3">
              {[
                { day: "Mon", pct: "78%" },
                { day: "Tue", pct: "82%" },
                { day: "Wen", pct: "91%", active: true },
                { day: "Thu", pct: "88%" },
                { day: "Fri", pct: "95%" },
                { day: "Sat", pct: "93%" },
                { day: "Sun", pct: "70%" },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-white/70">{item.day}</span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-black ${
                      item.active
                        ? "bg-slate-950 text-white border-2 border-white"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {item.pct}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend pills */}
            <div className="flex items-center gap-2 text-[10px] font-black uppercase text-white/80 pt-2 border-t border-white/10">
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#FF5A43]" />
                <span>JECRC</span>
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#FFC843]" />
                <span>Jagatpura</span>
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#94E6E6]" />
                <span>C-Scheme</span>
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bento Row: POINTS (Mint Map) + OPERATIONAL TIMING (Sage Clock) + AI OPERATIONS LEAD */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* MODULE 4: POINTS / MAP HOTSPOTS CARD (Mint Ice bg-[#94E6E6] - 4 cols) */}
        <div 
          className="md:col-span-4 bg-[#94E6E6] text-slate-950 rounded-[36px] p-6 border border-black/10 flex flex-col justify-between min-h-[280px] bento-hover tab-enter"
          style={{ animationDelay: '0.24s' }}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-heading font-black text-xl uppercase tracking-tight">
              HOTSPOT MAP
            </h4>
            <div className="flex items-center gap-2">
              <span className="bg-slate-950/10 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1">
                <span>all spots</span>
                <ChevronDown className="w-3 h-3" />
              </span>
              <div className="w-8 h-8 rounded-full bg-slate-950 text-white flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Map Image container with pins */}
          <div 
            className="relative w-full h-36 bg-[#1C1E22] rounded-2xl overflow-hidden my-2 flex items-center justify-center p-4"
            style={{ 
              backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)", 
              backgroundSize: "16px 16px" 
            }}
          >
            <div className="absolute inset-0 bg-cover bg-center opacity-40 filter grayscale" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600')" }} />
            
            {/* Floating Marker */}
            <div className="relative z-10 bg-slate-950 text-white px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg border border-white/20">
              <MapPin className="w-3.5 h-3.5 text-[#94E6E6]" />
              <span>Nahargarh Sunset Point</span>
              <span className="bg-[#FF5A43] text-slate-950 text-[9px] px-1.5 py-0.5 rounded-full font-black">+1.1%</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-black uppercase pt-1">
            <span className="text-slate-950/70">PROFITABILITY RATE</span>
            <span className="text-slate-950">HIGH ACTIVITY</span>
          </div>
        </div>

        {/* MODULE 5: OPERATIONAL TIMING / 11 PM RECAP COUNTDOWN (Sage Card bg-[#C2CFB8] - 4 cols) */}
        <div 
          className="md:col-span-4 bg-[#C2CFB8] text-slate-950 rounded-[36px] p-6 border border-black/10 flex flex-col justify-between min-h-[280px] bento-hover tab-enter"
          style={{ animationDelay: '0.32s' }}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-heading font-black text-xl uppercase tracking-tight">
              11 PM RECAP TIMING
            </h4>
            <div className="w-8 h-8 rounded-full bg-slate-950 text-white flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </div>

          {/* Radial Clock Visualization */}
          <div className="flex items-center justify-center my-3">
            <svg viewBox="0 0 120 120" className="w-32 h-32">
              {/* Outer ring */}
              <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
              {/* Progress arc (coral red, 270 degrees = 75% of day completed) */}
              <circle cx="60" cy="60" r="54" fill="none" stroke="#FF5A43" strokeWidth="4" 
                strokeDasharray="339.3" strokeDashoffset="84.8" 
                strokeLinecap="round" transform="rotate(-90 60 60)" />
              {/* Tick marks at 12, 3, 6, 9 */}
              <text x="60" y="18" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="bold">12</text>
              <text x="102" y="64" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="bold">3</text>
              <text x="60" y="110" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="bold">6</text>
              <text x="18" y="64" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontWeight="bold">9</text>
              {/* Center time */}
              <text x="60" y="56" textAnchor="middle" fill="white" fontSize="11" fontWeight="800" fontFamily="monospace">11:00 PM</text>
              <text x="60" y="70" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9" fontWeight="600">RECAP IN</text>
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] font-black uppercase pt-2 border-t border-slate-950/10">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#FF5A43]" />
              <span>PEAK DECK</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-slate-950" />
              <span>UTC+5:30</span>
            </span>
          </div>
        </div>

        {/* MODULE 6: AI OPERATIONS LEAD / CAMPUS INSIDER ASSISTANT (Dark Card bg-[#24272D] - 4 cols) */}
        <div 
          className="md:col-span-4 bg-[#24272D] text-white rounded-[36px] p-6 border border-white/10 flex flex-col justify-between min-h-[280px] bento-hover tab-enter"
          style={{ animationDelay: '0.40s' }}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-heading font-black text-lg uppercase tracking-tight text-white">
                FLUMY AI INSIDER
              </h4>
              <div className="w-8 h-8 rounded-full bg-white text-slate-950 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>

            {/* Chat Bubble */}
            <div className="bg-[#1C1E22] p-3.5 rounded-2xl border border-white/10 mb-3">
              <div className="flex items-center gap-2 mb-1.5">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                  alt="Hanna"
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="text-xs font-bold text-white">Hanna (Campus Lead)</span>
              </div>
              <p className="text-xs text-slate-300 font-medium leading-relaxed">
                "Jaipur Pink City engagement is up 18%! 2 new tea stalls opened near JECRC back gate."
              </p>
            </div>

            {/* Quick action chips */}
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={onOpenCreatePost}
                className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                Hi! 🔍 Post update
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full transition-colors cursor-pointer">
                🗓️ View 11 PM Top 10
              </button>
            </div>
          </div>

          {/* AI Input bar */}
          <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
            <button 
              onClick={onOpenCreatePost}
              className="w-8 h-8 rounded-full bg-[#FF5A43] text-slate-950 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
            </button>
            <input
              type="text"
              placeholder="Ask something or choose to start..."
              className="w-full bg-[#1C1E22] border border-white/10 rounded-full px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none"
            />
            <Volume2 className="w-4 h-4 text-slate-500 shrink-0" />
          </div>
        </div>

      </div>
    </div>
  );
};
