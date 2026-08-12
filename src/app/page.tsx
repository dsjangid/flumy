"use client";

import React, { useState, useEffect } from "react";
import { Sidebar, NavTab } from "@/components/Sidebar";
import { DashboardBentoView } from "@/components/DashboardBentoView";
import { CardDeck } from "@/components/CardDeck";
import { PostComposerModal } from "@/components/PostComposerModal";
import { NewsFeed } from "@/components/NewsFeed";
import { ArticlesFeed } from "@/components/ArticlesFeed";
import { ShopFeed } from "@/components/ShopFeed";
import { Top10Highlights } from "@/components/Top10Highlights";
import { ProfileView } from "@/components/ProfileView";
import { INITIAL_POSTS, INITIAL_NEWS, INITIAL_ARTICLES, Post } from "@/data/postsData";
import { fetchPostsFromDb, createPostInDb, voteUpliftInDb, voteDegradeInDb } from "@/lib/dbService";
import { Search, Plus, MapPin, Bell, Coffee, LayoutGrid, Sparkles, Newspaper, ShoppingBag, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>("dashboard");
  const [feedFilter, setFeedFilter] = useState<"latest" | "trending" | "nearby">("latest");
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);

  useEffect(() => {
    async function loadDbPosts() {
      const fetched = await fetchPostsFromDb();
      if (fetched && fetched.length > 0) {
        setPosts(fetched);
      }
    }
    loadDbPosts();
  }, []);

  const handleUplift = (id: string) => {
    const targetPost = posts.find((p) => p.id === id);
    if (targetPost) {
      voteUpliftInDb(id, targetPost.upliftCount);
    }
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, upliftCount: p.upliftCount + 1 } : p))
    );
  };

  const handleDegrade = (id: string) => {
    const targetPost = posts.find((p) => p.id === id);
    if (targetPost) {
      voteDegradeInDb(id, targetPost.degradeCount);
    }
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, degradeCount: p.degradeCount + 1 } : p))
    );
  };

  const handleAddPost = async (newPostData: {
    content: string;
    imageUrl?: string;
    location: string;
    isAnonymous: boolean;
  }) => {
    const newPost = await createPostInDb(newPostData);
    setPosts([newPost, ...posts]);
    setActiveTab("feed");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const cleanedQuery = searchQuery.trim().replace("#", "").toUpperCase();
    const foundIndex = posts.findIndex((p) => p.code === cleanedQuery);

    if (foundIndex !== -1) {
      const foundPost = posts[foundIndex];
      const otherPosts = posts.filter((_, i) => i !== foundIndex);
      setPosts([foundPost, ...otherPosts]);
      setActiveTab("feed");
      setSearchFeedback(`Found Post #${cleanedQuery}!`);
      setTimeout(() => setSearchFeedback(null), 3000);
    } else {
      setSearchFeedback(`Post Code #${cleanedQuery} not found.`);
      setTimeout(() => setSearchFeedback(null), 3000);
    }
  };

  const getFilteredPosts = () => {
    if (feedFilter === "trending") {
      return [...posts].sort((a, b) => (b.upliftCount - b.degradeCount) - (a.upliftCount - a.degradeCount));
    }
    if (feedFilter === "nearby") {
      return posts.filter((p) => p.location.toLowerCase().includes("jaipur") || p.location.toLowerCase().includes("jagatpura"));
    }
    return posts;
  };

  return (
    <div className="flex min-h-screen bg-[#C2CFB8] select-none pb-20 md:pb-0">
      {/* Sidebar (desktop only, sits on sage canvas) */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreatePost={() => setIsComposerOpen(true)}
      />

      {/* Dark obsidian container wrapping everything */}
      <div className="flex-1 m-3 md:ml-0 bg-[#1C1E22] rounded-[36px] overflow-hidden flex flex-col h-[calc(100vh-24px)] border border-white/5 relative z-10">
        
        {/* Header INSIDE the dark container */}
        <header className="sticky top-0 z-20 px-6 py-4 flex items-center justify-between gap-4 border-b border-white/10 bg-[#1C1E22] text-white">
          {/* Left Breadcrumb Title */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Dashboard <span className="text-slate-600 mx-1">/</span> Overview
            </span>
          </div>

          {/* Right Controls: Circle Search + White Pill Dropdown + Bell Badge */}
          <div className="flex items-center gap-3">
            {/* White Search Form Input */}
            <form onSubmit={handleSearch} className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-900 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Jaipur or #8X91VK..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white text-slate-950 font-black text-xs focus:outline-none placeholder:text-slate-500 shadow-sm"
              />
              {searchFeedback && (
                <span className="absolute top-11 left-4 text-xs font-black text-slate-950 bg-[#FF5A43] px-3 py-1 rounded-full animate-in fade-in">
                  {searchFeedback}
                </span>
              )}
            </form>

            {/* White Pill Dropdown */}
            <div className="hidden sm:flex items-center gap-2 bg-white text-slate-950 px-4 py-2 rounded-full text-xs font-black shadow-sm cursor-pointer hover:bg-slate-100 transition-colors">
              <Coffee className="w-3.5 h-3.5 text-[#FF5A43]" />
              <span>Jaipur • Jagatpura</span>
            </div>

            {/* Notification Circle Badge */}
            <div className="relative w-9 h-9 rounded-full bg-[#24272D] border border-white/10 flex items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF5A43] text-slate-950 font-black text-[9px] flex items-center justify-center">
                2
              </span>
            </div>
          </div>
        </header>

        {/* Scrollable content area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "dashboard" && (
                <DashboardBentoView
                  posts={posts}
                  onOpenCreatePost={() => setIsComposerOpen(true)}
                />
              )}

              {activeTab === "feed" && (
                <div className="max-w-2xl mx-auto flex flex-col items-center">
                  {/* Filter Pills */}
                  <div className="flex items-center gap-2 mb-4 bg-[#16181B] p-1.5 rounded-full border border-white/10 shadow-xl">
                    {(["latest", "trending", "nearby"] as const).map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setFeedFilter(filter)}
                        className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                          feedFilter === filter
                            ? "bg-[#5956FF] text-white shadow-sm"
                            : "text-slate-400 hover:text-white hover:bg-[#24272D]"
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  {/* Tubik Dark Bento Card Deck */}
                  <CardDeck
                    posts={getFilteredPosts()}
                    onUplift={handleUplift}
                    onDegrade={handleDegrade}
                  />
                </div>
              )}

              {activeTab === "news" && <NewsFeed newsItems={INITIAL_NEWS} />}
              {activeTab === "articles" && <ArticlesFeed articles={INITIAL_ARTICLES} />}
              {activeTab === "shop" && <ShopFeed />}
              {activeTab === "profile" && <ProfileView posts={posts} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Nav (visible only on small screens) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#1C1E22] border-t border-white/10 pb-safe">
        <div className="flex items-center justify-around p-2">
          {[
            { id: "dashboard", icon: LayoutGrid },
            { id: "feed", icon: Sparkles },
            { id: "news", icon: Newspaper },
            { id: "shop", icon: ShoppingBag },
            { id: "profile", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as NavTab)}
                className={`p-3 rounded-2xl transition-colors ${
                  isActive ? "bg-[#FF5A43] text-white" : "text-slate-500"
                }`}
              >
                <Icon className="w-6 h-6" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Action FAB Button */}
      <button
        onClick={() => setIsComposerOpen(true)}
        className="fixed bottom-24 md:bottom-6 right-6 md:right-8 w-14 h-14 rounded-full bg-[#FF5A43] hover:bg-[#ff432a] text-slate-950 flex items-center justify-center z-50 hover:scale-105 active:scale-95 transition-transform cursor-pointer border border-black/20 shadow-2xl"
        title="Create New Post"
      >
        <Plus className="w-7 h-7 stroke-[3]" />
      </button>

      {/* Post Composer Modal */}
      <PostComposerModal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        onAddPost={handleAddPost}
      />
    </div>
  );
}
