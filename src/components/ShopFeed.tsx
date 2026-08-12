"use client";

import React from "react";
import { ShoppingBag, Tag, MapPin, ExternalLink } from "lucide-react";

export const ShopFeed: React.FC = () => {
  const shopItems = [
    {
      id: "s1",
      name: "The Campus Chai & Snacks",
      deal: "20% off all hot beverages with student ID",
      location: "Near JECRC Back Gate",
      validTill: "Valid till end of month",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "s2",
      name: "Apex Student Stationery",
      deal: "Buy 3 notebooks get 1 pen set free",
      location: "Jagatpura Main Market",
      validTill: "Ongoing offer",
      image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "s3",
      name: "Speedy Print & Xerox Hub",
      deal: "₹1.5 per page B&W printing for college assignments",
      location: "Opposite Gate 2",
      validTill: "Student Special",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      <div className="mb-8">
        <h2 className="font-heading text-3xl font-black text-white uppercase tracking-wider">
          Local Shop Deals
        </h2>
        <p className="text-sm text-slate-400 font-medium mt-1">
          Exclusive student discounts, offers, and local shop discoveries near JECRC & Jagatpura.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {shopItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#24272D] rounded-[32px] overflow-hidden border border-white/10 hover:shadow-lg hover:scale-[1.02] transition-all duration-200 flex flex-col justify-between"
          >
            <div className="h-40 bg-[#1C1E22] overflow-hidden relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 bg-[#FF5A43] text-white font-black text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                <Tag className="w-3 h-3" />
                <span>Student Deal</span>
              </div>
            </div>

            <div className="p-5 flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-heading font-black text-lg text-white leading-tight mb-2">
                  {item.name}
                </h3>
                <p className="text-sm font-bold text-[#94E6E6] mb-3 leading-snug">
                  {item.deal}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-600" />
                  <span>{item.location}</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-500">
                  {item.validTill}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
