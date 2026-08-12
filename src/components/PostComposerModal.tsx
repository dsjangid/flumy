"use client";

import React, { useState } from "react";
import { X, Image as ImageIcon, MapPin, EyeOff, Send } from "lucide-react";

interface PostComposerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPost: (postData: {
    content: string;
    imageUrl?: string;
    location: string;
    isAnonymous: boolean;
  }) => void;
}

export const PostComposerModal: React.FC<PostComposerModalProps> = ({
  isOpen,
  onClose,
  onAddPost,
}) => {
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [location, setLocation] = useState("JECRC Campus");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showImageInput, setShowImageInput] = useState(false);

  if (!isOpen) return null;

  // Word count validation
  const words = content.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const maxWords = showImageInput || imageUrl ? 25 : 100;
  const isOverLimit = wordCount > maxWords;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isOverLimit) return;

    onAddPost({
      content,
      imageUrl: imageUrl.trim() || undefined,
      location,
      isAnonymous,
    });

    // Reset & Close
    setContent("");
    setImageUrl("");
    setShowImageInput(false);
    setIsAnonymous(false);
    onClose();
  };

  const locations = [
    "JECRC Campus",
    "Jagatpura",
    "SKIT Campus",
    "Malviya Nagar",
    "Raja Park",
    "Mansarovar",
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div 
        className="bg-[#1C1E22] text-white rounded-[32px] max-w-lg w-full p-6 shadow-2xl border border-white/10 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <h3 className="font-heading text-xl font-bold uppercase tracking-tight text-white">
            Create Post
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="pt-4 space-y-4">
          {/* Content Textarea */}
          <div className="relative">
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's happening around campus? (Keep it short and punchy...)"
              className="w-full p-4 rounded-2xl bg-[#24272D] border border-white/10 focus:outline-none text-white placeholder:text-slate-500 resize-none font-medium text-sm"
              required
            />
            {/* Live Word Counter */}
            <div className={`text-right text-xs font-semibold mt-1 ${isOverLimit ? "text-[#FF5A43]" : "text-slate-500"}`}>
              {wordCount} / {maxWords} words {showImageInput ? "(Photo Caption Cap: 25 words)" : "(Text Update Cap: 100 words)"}
            </div>
          </div>

          {/* Image Input Toggle / Field */}
          {showImageInput ? (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Photo URL (Unsplash or Image Link)</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#24272D] border border-white/10 text-xs text-white focus:outline-none"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowImageInput(true)}
              className="flex items-center gap-2 text-xs font-semibold text-[#FF5A43] hover:bg-[#FF5A43]/20 bg-[#FF5A43]/10 px-3 py-2 rounded-[28px] transition-colors cursor-pointer"
            >
              <ImageIcon className="w-4 h-4" />
              <span>+ Add Photo</span>
            </button>
          )}

          {/* Location & Anonymous Controls */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {/* Location Picker */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>Location Tag</span>
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#24272D] border border-white/10 text-xs font-medium text-white focus:outline-none cursor-pointer"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Anonymous Toggle */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1 flex items-center gap-1">
                <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                <span>Identity</span>
              </label>
              <button
                type="button"
                onClick={() => setIsAnonymous(!isAnonymous)}
                className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  isAnonymous
                    ? "bg-[#FF5A43]/10 border-[#FF5A43] text-[#FF5A43]"
                    : "bg-[#24272D] border-white/10 text-white"
                }`}
              >
                <span>{isAnonymous ? "Posting Anonymously" : "Public Profile"}</span>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <button
              type="submit"
              disabled={!content.trim() || isOverLimit}
              className="w-full flex items-center justify-center gap-2 bg-[#FF5A43] disabled:opacity-50 text-slate-950 font-heading font-black py-3.5 px-5 rounded-[28px] active:scale-98 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Publish Post</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
