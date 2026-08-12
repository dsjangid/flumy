"use client";

import React from "react";
import { 
  LayoutGrid, 
  Newspaper, 
  FileText, 
  ShoppingBag, 
  MapPin, 
  User, 
  Plus,
  Sparkles
} from "lucide-react";

export type NavTab = "dashboard" | "feed" | "news" | "articles" | "shop" | "profile";

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenCreatePost: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCreatePost,
}) => {
  const navItems = [
    { id: "dashboard", label: "Overview", icon: LayoutGrid },
    { id: "feed", label: "Card Deck", icon: Sparkles },
    { id: "news", label: "Campus Buzz", icon: Newspaper },
    { id: "articles", label: "Articles", icon: FileText },
    { id: "shop", label: "Shop Deals", icon: ShoppingBag },
    { id: "profile", label: "Profile", icon: User },
  ];

  return (
    <aside className="w-[72px] bg-[#1C1E22] border border-white/10 py-6 px-3 flex flex-col items-center justify-between h-[94vh] my-auto ml-4 rounded-[32px] shadow-2xl z-30 hidden md:flex">
      {/* Top Logo Badge Circle (like Dg circle in screenshot) */}
      <div className="flex flex-col items-center gap-6">
        <button 
          onClick={() => setActiveTab("dashboard")}
          className="w-12 h-12 rounded-full bg-[#E5E2E1] text-[#1C1E22] font-heading text-lg font-black flex items-center justify-center cursor-pointer shadow-sm hover:scale-105 transition-transform"
          title="FLUMY Dashboard"
        >
          Fl
        </button>

        {/* Icon Dock Items */}
        <nav className="flex flex-col items-center gap-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as NavTab)}
                className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#94E6E6] text-slate-950 shadow-md font-bold scale-105"
                    : "text-slate-400 hover:bg-[#24272D] hover:text-white"
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 stroke-[2.5]" />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom User Avatar with + Badge (like screenshot 5.19.17 PM) */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={onOpenCreatePost}
          className="relative w-12 h-12 rounded-full bg-[#24272D] border border-white/20 p-0.5 cursor-pointer hover:scale-105 transition-transform"
          title="Create New Post"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
            alt="User avatar"
            className="w-full h-full object-cover rounded-full"
          />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#FF5A43] text-slate-950 flex items-center justify-center border-2 border-[#16181B]">
            <Plus className="w-3 h-3 stroke-[3]" />
          </div>
        </button>
      </div>
    </aside>
  );
};
