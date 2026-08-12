"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, ArrowDown, Copy, Check, MapPin, MoreHorizontal, MessageSquare } from "lucide-react";
import { Post } from "@/data/postsData";

interface CardDeckProps {
  posts: Post[];
  onUplift: (id: string) => void;
  onDegrade: (id: string) => void;
}

export const CardDeck: React.FC<CardDeckProps> = ({
  posts,
  onUplift,
  onDegrade,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-[#24272D] rounded-[32px] text-white">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 text-[#898786]">
          <MapPin className="w-8 h-8 text-[#FF5A43]" />
        </div>
        <h3 className="font-heading text-xl font-bold text-white">No posts in feed yet</h3>
        <p className="text-xs text-[#898786] max-w-xs mt-1">Be the first to post what's happening around campus!</p>
      </div>
    );
  }

  const currentPost = posts[currentIndex % posts.length];
  const nextPost1 = posts[(currentIndex + 1) % posts.length];
  const nextPost2 = posts[(currentIndex + 2) % posts.length];

  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const isLeftClick = clickX < rect.width * 0.2;

    if (isLeftClick) {
      if (history.length > 0) {
        const prevIndex = history[history.length - 1];
        setHistory((prev) => prev.slice(0, prev.length - 1));
        setCurrentIndex(prevIndex);
      }
    } else {
      setHistory((prev) => [...prev.slice(-19), currentIndex]);
      setCurrentIndex((prev) => (prev + 1) % posts.length);
    }
  };

  const handleCopyCode = (e: React.MouseEvent, code: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`#${code}`);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleUpvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUplift(currentPost.id);
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDegrade(currentPost.id);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full py-4 select-none">
      {/* 3D Stack Container */}
      <div 
        onClick={handleTap}
        className="relative w-full max-w-lg cursor-pointer group px-2 h-[630px]"
      >
        {/* Toast Copy Notification */}
        <AnimatePresence>
          {copiedCode && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#FF5A43] text-white text-xs font-bold px-4 py-2 rounded-full z-50 flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Post Code #{copiedCode} copied!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Stack Layer 2 (Backmost) */}
        {nextPost2 && (
          <div className="absolute inset-x-6 top-6 bottom-0 bg-[#16181B] rounded-[32px] border border-white/5 card-stack-back-2 pointer-events-none transition-all duration-300 overflow-hidden">
            {nextPost2.imageUrl && (
              <img src={nextPost2.imageUrl} alt="" className="w-full h-full object-cover opacity-20 filter blur-xs" />
            )}
          </div>
        )}

        {/* 3D Stack Layer 1 (Middle) */}
        {nextPost1 && (
          <div className="absolute inset-x-4 top-3 bottom-0 bg-[#24272D] rounded-[32px] border border-white/10 card-stack-back-1 pointer-events-none transition-all duration-300 overflow-hidden">
            {nextPost1.imageUrl && (
              <img src={nextPost1.imageUrl} alt="" className="w-full h-full object-cover opacity-30 filter blur-2xs" />
            )}
          </div>
        )}

        {/* Primary Plain Red Accent Stitch Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPost.id}
            initial={{ scale: 0.96, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: -25 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-[#20201F] text-white rounded-[32px] p-2 flex flex-col justify-between relative overflow-hidden h-[590px] w-full z-10 border border-white/5"
          >
            {/* Media Area */}
            <div className="relative w-full h-[330px] rounded-[24px] overflow-hidden bg-[#2D2D2C] mb-2">
              {currentPost.imageUrl ? (
                <img
                  src={currentPost.imageUrl}
                  alt={currentPost.content}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-[#181817] flex items-center justify-center p-8 text-center">
                  <p className="font-heading text-2xl font-bold text-white leading-snug">
                    "{currentPost.content}"
                  </p>
                </div>
              )}

              {/* Solid Timestamp Pill (Top Left - No Glow) */}
              <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A43]" />
                <span>{currentPost.timeAgo}</span>
              </div>

              {/* Deck Progress Dash Indicators (Top Right) */}
              <div className="absolute top-4 right-4 flex gap-1.5">
                <div className="w-7 h-1 bg-white rounded-full" />
                <div className="w-7 h-1 bg-white/40 rounded-full" />
                <div className="w-7 h-1 bg-white/40 rounded-full" />
              </div>
            </div>

            {/* Content Area */}
            <div className="px-4 pb-3 flex-1 flex flex-col justify-between z-10 relative">
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-full border-2 border-[#FF5A43] overflow-hidden shrink-0">
                    <img
                      src={currentPost.authorAvatar}
                      alt={currentPost.authorName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-base leading-none">
                      {currentPost.authorName}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs text-[#898786] font-semibold">
                        {currentPost.authorHandle}
                      </span>
                      <span className="text-xs text-[#898786]">·</span>
                      <button
                        onClick={(e) => handleCopyCode(e, currentPost.code)}
                        className="text-xs font-mono text-[#FF5A43] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                        title="Tap to copy Post Code"
                      >
                        <span>ID: #{currentPost.code}</span>
                        <Copy className="w-3 h-3 text-[#898786]" />
                      </button>
                    </div>
                  </div>
                  <button className="ml-auto w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer">
                    <MoreHorizontal className="w-5 h-5 text-[#898786]" />
                  </button>
                </div>

                {/* Caption Text */}
                <p className="font-sans text-white text-base leading-relaxed font-normal line-clamp-3">
                  {currentPost.content}
                </p>

                {/* Plain Red Location Tag */}
                <p className="text-xs font-bold text-[#FF5A43] mt-1.5">
                  {currentPost.location}
                </p>
              </div>

              {/* PURE ICON ACTION BAR: ICON-ONLY CIRCULAR BUTTONS ONLY */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10 mt-2">
                <div className="flex items-center gap-3">
                  {/* Up Arrow (Uplift) */}
                  <button
                    onClick={handleUpvote}
                    className="flex items-center gap-2 text-white hover:text-[#FF5A43] transition-colors group/btn cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-full bg-white/10 group-hover/btn:bg-[#FF5A43] group-hover/btn:text-white flex items-center justify-center transition-all">
                      <ArrowUp className="w-5 h-5 stroke-[2.5]" />
                    </div>
                    <span className="text-sm font-bold text-white">
                      {currentPost.upliftCount - currentPost.degradeCount}
                    </span>
                  </button>

                  {/* Down Arrow (Degrade) */}
                  <button
                    onClick={handleDownvote}
                    className="flex items-center gap-2 text-[#898786] hover:text-white transition-colors group/btn cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-full bg-white/10 group-hover/btn:bg-white/20 flex items-center justify-center transition-all">
                      <ArrowDown className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </button>
                </div>

                {/* Subdued Share / Action Button */}
                <button 
                  onClick={(e) => handleCopyCode(e, currentPost.code)}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  title="Share Post Code"
                >
                  <MessageSquare className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Card Deck Peek Effect (Stitch Peek Preview Card underneath - No Shadow/Glow) */}
        <div className="bg-[#24272D] rounded-t-[32px] p-6 h-12 -mt-5 relative z-0 opacity-70 overflow-hidden mx-3 flex justify-center border-t border-white/10">
          <div className="w-16 h-1 bg-white/20 rounded-full mt-0.5" />
        </div>
      </div>
    </div>
  );
};
