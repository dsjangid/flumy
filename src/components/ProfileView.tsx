"use client";

import React from "react";
import { User, MapPin, Calendar, Heart, Shield } from "lucide-react";
import { Post } from "@/data/postsData";

interface ProfileViewProps {
  posts: Post[];
}

export const ProfileView: React.FC<ProfileViewProps> = ({ posts }) => {
  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      {/* Profile Header */}
      <div className="bg-[#24272D] text-white rounded-[32px] p-6 border border-white/10 mb-8 flex flex-col md:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-[#FF5A43] text-white font-heading font-bold text-3xl flex items-center justify-center">
          A
        </div>
        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Aarav Sharma
              </h2>
              <span className="text-sm font-medium text-slate-400">
                @aarav · JECRC Student
              </span>
            </div>
            <span className="inline-flex items-center gap-1 bg-[#FF5A43]/10 text-[#FF5A43] text-xs font-bold px-3 py-1 rounded-full border border-[#FF5A43]/30">
              <Shield className="w-3.5 h-3.5" />
              <span>Campus Contributor</span>
            </span>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 mt-4 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              <span>Jagatpura, Jaipur</span>
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>Joined August 2026</span>
            </span>
            <span className="flex items-center gap-1 text-[#FF5A43] font-bold">
              <Heart className="w-3.5 h-3.5" />
              <span>{posts.length} Posts</span>
            </span>
          </div>
        </div>
      </div>

      {/* User Post History */}
      <h3 className="font-heading text-xl font-black uppercase tracking-wider text-white mb-4">
        Your Active Posts (48–72h Lifespan)
      </h3>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-[#1C1E22] rounded-2xl p-5 border border-white/10 flex items-center justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-[#FF5A43]">
                  #{post.code}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  · {post.timeAgo}
                </span>
              </div>
              <p className="font-medium text-slate-200 text-sm">
                {post.content}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="font-heading font-bold text-white text-sm block">
                  +{post.upliftCount - post.degradeCount}
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase">
                  Net Score
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
