"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Moon, ArrowUp, Flame } from "lucide-react";
import { Post } from "@/data/postsData";

interface Top10HighlightsProps {
  posts: Post[];
}

export const Top10Highlights: React.FC<Top10HighlightsProps> = ({ posts }) => {
  const [index, setIndex] = useState(0);

  // Filter top posts sorted by net score
  const sortedPosts = [...posts]
    .sort((a, b) => (b.upliftCount - b.degradeCount) - (a.upliftCount - a.degradeCount))
    .slice(0, 10);

  if (sortedPosts.length === 0) return null;

  const currentPost = sortedPosts[index % sortedPosts.length];

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % sortedPosts.length);
  };

  return (
    <div className="min-h-[85vh] bg-[#1C1E22] text-white rounded-[32px] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden border border-white/10">
      {/* Top Header */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFC843]/20 border border-[#FFC843]/30 flex items-center justify-center text-[#FFC843]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-heading font-black uppercase tracking-tight text-lg text-white leading-none">
              Daily Highlights
            </h2>
            <span className="text-xs text-[#FFC843]/80 font-medium">
              Top 10 at 11 PM
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#24272D] border border-white/10 px-3 py-1.5 rounded-full text-xs text-slate-400 font-medium">
          <Moon className="w-3.5 h-3.5 text-[#94E6E6]" />
          <span>Bedtime Recap</span>
        </div>
      </div>

      {/* Main Highlights Card Viewport */}
      <div 
        onClick={handleNext}
        className="my-8 flex flex-col items-center justify-center cursor-pointer z-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPost.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full max-w-md bg-[#24272D] border border-white/10 rounded-[32px] overflow-hidden"
          >
            {/* Rank Number & Media */}
            <div className="relative h-72 bg-[#1C1E22] overflow-hidden">
              {currentPost.imageUrl ? (
                <img
                  src={currentPost.imageUrl}
                  alt=""
                  className="w-full h-full object-cover opacity-80"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#1C1E22]">
                  <p className="font-heading text-2xl font-bold text-white leading-snug">
                    "{currentPost.content}"
                  </p>
                </div>
              )}

              {/* Giant Rank Number Badge */}
              <div className="absolute top-4 left-6 text-6xl font-heading font-black text-white/90 drop-shadow-lg tracking-tighter">
                #{String((index % sortedPosts.length) + 1).padStart(2, "0")}
              </div>

              {/* Top Score Badge */}
              <div className="absolute top-4 right-4 bg-[#FF5A43] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-white" />
                <span>{currentPost.upliftCount - currentPost.degradeCount} Uplifts</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={currentPost.authorAvatar}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="font-heading font-bold text-white text-sm leading-none">
                    {currentPost.authorName}
                  </h4>
                  <span className="text-xs text-slate-400 font-medium">
                    {currentPost.authorHandle} · {currentPost.location}
                  </span>
                </div>
              </div>

              <p className="text-slate-200 font-medium text-base leading-relaxed">
                {currentPost.content}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center justify-center gap-2 z-10">
        {sortedPosts.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index % sortedPosts.length
                ? "w-8 bg-[#FF5A43]"
                : "w-2 bg-white/10"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
