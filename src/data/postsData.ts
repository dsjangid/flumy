export interface Post {
  id: string;
  code: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  imageUrl?: string;
  location: string;
  timeAgo: string;
  upliftCount: number;
  degradeCount: number;
  isAnonymous?: boolean;
  category?: 'campus' | 'food' | 'alert' | 'event' | 'discussion';
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: 'OUTAGE' | 'CAMPUS LIFE' | 'EVENT' | 'TRANSIT' | 'SHOUTOUT';
  location: string;
  timeAgo: string;
  confirmations: number;
}

export interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  imageUrl?: string;
}

export const INITIAL_POSTS: Post[] = [
  {
    id: "p1",
    code: "8X91VK",
    authorName: "Aarav Sharma",
    authorHandle: "@aarav_jpr",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    content: "Nahargarh Fort sunset point has a new tea stall near the top view! Perfect weather in Pink City today.",
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1000",
    location: "Nahargarh, Jaipur",
    timeAgo: "15 min ago",
    upliftCount: 142,
    degradeCount: 2,
    category: "food"
  },
  {
    id: "p2",
    code: "4K72MN",
    authorName: "Riya Verma",
    authorHandle: "@riya_cscheme",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250",
    content: "New aesthetic rooftop café opened near C-Scheme with live acoustic music tonight! Student discounts available.",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000",
    location: "C-Scheme, Jaipur",
    timeAgo: "32 min ago",
    upliftCount: 98,
    degradeCount: 1,
    category: "event"
  },
  {
    id: "p3",
    code: "9P14QX",
    authorName: "Karan Patel",
    authorHandle: "@karan_jgt",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250",
    content: "Avoid Tonk Road near GT Mall till 6 PM due to flyover maintenance work. Take Jagatpura bypass instead.",
    location: "Tonk Road, Jaipur",
    timeAgo: "1 hr ago",
    upliftCount: 76,
    degradeCount: 3,
    category: "alert"
  },
  {
    id: "p4",
    code: "2L88YZ",
    authorName: "PinkCity Insider",
    authorHandle: "@anonymous",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250",
    content: "Rawat Misthan Bhandar Pyaz Kachori price updated to ₹40. Still the undisputed king of Jaipur street food!",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000",
    location: "Station Road, Jaipur",
    timeAgo: "2 hrs ago",
    upliftCount: 210,
    degradeCount: 5,
    isAnonymous: true,
    category: "food"
  },
  {
    id: "p5",
    code: "7W33AB",
    authorName: "Neha Gupta",
    authorHandle: "@neha_skit",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250",
    content: "JECRC & SKIT inter-college cricket championship finals happening this Saturday at Mansarovar stadium!",
    location: "Mansarovar, Jaipur",
    timeAgo: "3 hrs ago",
    upliftCount: 65,
    degradeCount: 0,
    category: "campus"
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: "n1",
    title: "Jaipur Metro Line 2 Work Progresses in Jagatpura",
    summary: "New elevated pillar work started near Jagatpura flyover. Traffic diversions in place during peak evening hours.",
    category: "TRANSIT",
    location: "Jagatpura, Jaipur",
    timeAgo: "15 mins ago",
    confirmations: 34
  },
  {
    id: "n2",
    title: "Monsoon Weather Advisory for Pink City",
    summary: "Light to moderate showers expected across Jaipur today. Temperatures pleasant around 28°C in evening.",
    category: "OUTAGE",
    location: "Pink City Central",
    timeAgo: "1 hr ago",
    confirmations: 52
  },
  {
    id: "n3",
    title: "Albert Hall Night Lighting Festival Announced",
    summary: "Albert Hall Museum will host a weekend heritage light show with live Rajasthani folk music. Free entry for students with ID.",
    category: "EVENT",
    location: "Ram Niwas Bagh, Jaipur",
    timeAgo: "2 hrs ago",
    confirmations: 88
  },
  {
    id: "n4",
    title: "JECRC Canteen Menu Updated",
    summary: "Fresh juice counter added at main canteen. Cold coffee & samosa combo available at student discount.",
    category: "CAMPUS LIFE",
    location: "JECRC Campus",
    timeAgo: "4 hrs ago",
    confirmations: 19
  }
];

export const INITIAL_ARTICLES: ArticleItem[] = [
  {
    id: "a1",
    title: "The Ultimate Guide to Jaipur's Late-Night Food Spots (Post 11 PM)",
    excerpt: "Where to get hot chai, maska bun, and parathas in Pink City after midnight when studying for exams.",
    category: "Jaipur Food Guide",
    readTime: "3 min read",
    authorName: "Aarav Sharma",
    authorRole: "Jaipur Foodie & Student",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a2",
    title: "5 Hidden Sunset Spots in Jaipur Away From the Crowds",
    excerpt: "Beyond Nahargarh Fort: secret hill spots and quiet rooftop view points across Malviya Nagar and Amer.",
    category: "Pink City Discoveries",
    readTime: "4 min read",
    authorName: "Riya Verma",
    authorRole: "Local Photographer",
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "a3",
    title: "How to Explore Johari & Bapu Bazar Like a Local",
    excerpt: "Bargaining tips, authentic handicraft shops, and the best street snacks hidden inside the old Pink City corridors.",
    category: "Local Heritage",
    readTime: "3 min read",
    authorName: "Karan Patel",
    authorRole: "Jaipur Native",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=800"
  }
];
