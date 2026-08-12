"use client";

import React from "react";
import { Clock, User, BookOpen } from "lucide-react";
import { ArticleItem } from "@/data/postsData";

interface ArticlesFeedProps {
  articles: ArticleItem[];
}

export const ArticlesFeed: React.FC<ArticlesFeedProps> = ({ articles }) => {
  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* Header */}
      <div className="mb-8">
        <h2 className="font-heading text-3xl font-black text-white uppercase tracking-wider">
          Student Insights
        </h2>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Short, informal stories and learnings from the FLUMY community (150–300 words).
        </p>
      </div>

      {/* Grid of Student Mini-Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art) => (
          <article
            key={art.id}
            className="bg-[#24272D] rounded-[32px] overflow-hidden border border-white/10 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
          >
            {art.imageUrl && (
              <div className="h-48 w-full bg-[#1C1E22] overflow-hidden">
                <img
                  src={art.imageUrl}
                  alt={art.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      art.category === "Jaipur Food Guide"
                        ? "bg-[#FF5A43]/15 text-[#FF5A43] border-[#FF5A43]/20"
                        : art.category === "Pink City Discoveries"
                        ? "bg-[#5956FF]/15 text-[#5956FF] border-[#5956FF]/20"
                        : art.category === "Local Heritage"
                        ? "bg-[#FFC843]/15 text-[#FFC843] border-[#FFC843]/20"
                        : "bg-white/10 text-white border-white/10"
                    }`}
                  >
                    {art.category}
                  </span>
                  <span className="text-slate-500 text-xs font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{art.readTime}</span>
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-white leading-snug mb-2 hover:text-[#FF5A43] transition-colors cursor-pointer">
                  {art.title}
                </h3>

                <p className="text-sm text-slate-400 font-medium leading-relaxed line-clamp-3 mb-4">
                  {art.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-slate-400 font-bold text-xs">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none">
                      {art.authorName}
                    </h4>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {art.authorRole}
                    </span>
                  </div>
                </div>

                <button className="text-xs font-semibold text-[#FF5A43] hover:text-[#ff432a] flex items-center gap-1 cursor-pointer">
                  <span>Read Story</span>
                  <BookOpen className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
