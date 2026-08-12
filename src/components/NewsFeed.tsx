"use client";

import React from "react";
import { WifiOff, Utensils, Calendar, Navigation, HelpCircle, ThumbsUp, MapPin, ArrowUpRight } from "lucide-react";
import { NewsItem } from "@/data/postsData";

interface NewsFeedProps {
  newsItems: NewsItem[];
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ newsItems }) => {
  const getCardStyle = (category: NewsItem['category']) => {
    switch (category) {
      case 'OUTAGE':
        return { bg: 'bg-[#5956FF] text-white', badge: 'bg-white/20 text-white', icon: WifiOff };
      case 'CAMPUS LIFE':
        return { bg: 'bg-[#FFC843] text-slate-950', badge: 'bg-slate-950/10 text-slate-950', icon: Utensils };
      case 'EVENT':
        return { bg: 'bg-[#FF5A43] text-slate-950', badge: 'bg-slate-950/10 text-slate-950', icon: Calendar };
      case 'TRANSIT':
        return { bg: 'bg-[#94E6E6] text-slate-950', badge: 'bg-slate-950/10 text-slate-950', icon: Navigation };
      default:
        return { bg: 'bg-[#24272D] text-white', badge: 'bg-white/20 text-white', icon: HelpCircle };
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-4 px-2">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-heading text-3xl font-black uppercase tracking-wider text-slate-950">
            PINK CITY BUZZ
          </h2>
          <p className="text-xs text-slate-700 font-bold uppercase tracking-wide mt-1">
            Informal news, traffic advisories & campus updates across Jaipur.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 bg-[#1C1E22] text-white px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#FFC843]" />
          <span>Jaipur Central</span>
        </div>
      </div>

      {/* Grid of Multi-Color Bento News Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {newsItems.map((item) => {
          const style = getCardStyle(item.category);
          const BadgeIcon = style.icon;
          return (
            <div
              key={item.id}
              className={`${style.bg} rounded-[32px] p-6 border border-black/10 flex flex-col justify-between min-h-[240px] relative overflow-hidden transition-transform duration-200 hover:scale-[1.02]`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-black tracking-wider uppercase px-3 py-1 rounded-full ${style.badge}`}>
                    <BadgeIcon className="w-3 h-3" />
                    <span>{item.category}</span>
                  </span>
                  
                  {/* Top-Right Diagonal Arrow */}
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-current">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>

                <h3 className="font-heading font-black text-xl uppercase tracking-tight leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed opacity-90">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-current/10 flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1 opacity-80">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </span>

                <button className="flex items-center gap-1.5 bg-black/20 text-current px-3 py-1.5 rounded-full font-black text-[11px] uppercase tracking-wider cursor-pointer">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{item.confirmations} CONFIRMED</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
