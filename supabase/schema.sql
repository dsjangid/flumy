-- ========================================================
-- FLUMY PLATFORM — SUPABASE DATABASE SCHEMA
-- Target Region: Jaipur / Pink City Local Pulse Platform
-- Features: 48-72h Auto-expiration, RLS Security, Real-Time Support
-- ========================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- --------------------------------------------------------
-- 1. POSTS TABLE (Main Card Deck & Pulse Feed)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code VARCHAR(10) UNIQUE NOT NULL,
  author_name VARCHAR(100) NOT NULL DEFAULT 'PinkCity Insider',
  author_handle VARCHAR(100) NOT NULL DEFAULT '@anonymous',
  author_avatar TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
  content TEXT NOT NULL,
  image_url TEXT,
  location VARCHAR(150) NOT NULL DEFAULT 'Jaipur',
  uplift_count INTEGER NOT NULL DEFAULT 1,
  degrade_count INTEGER NOT NULL DEFAULT 0,
  is_anonymous BOOLEAN NOT NULL DEFAULT false,
  category VARCHAR(50) DEFAULT 'campus',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '3 days')
);

-- Index for speed querying active posts
CREATE INDEX IF NOT EXISTS idx_posts_expires_at ON public.posts(expires_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_code ON public.posts(code);

-- --------------------------------------------------------
-- 2. NEWS TABLE (Campus Buzz & Traffic Advisories)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  summary TEXT NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('OUTAGE', 'CAMPUS LIFE', 'EVENT', 'TRANSIT', 'SHOUTOUT')),
  location VARCHAR(150) NOT NULL DEFAULT 'Jaipur',
  confirmations INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- --------------------------------------------------------
-- 3. ARTICLES TABLE (Student Insights & Guides)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  excerpt TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  read_time VARCHAR(50) NOT NULL DEFAULT '3 min read',
  author_name VARCHAR(100) NOT NULL,
  author_role VARCHAR(100) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- --------------------------------------------------------
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- --------------------------------------------------------
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active posts, news, and articles
CREATE POLICY "Public posts read access" ON public.posts
  FOR SELECT USING (expires_at > NOW());

CREATE POLICY "Public posts insert access" ON public.posts
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Public posts vote update access" ON public.posts
  FOR UPDATE USING (true);

CREATE POLICY "Public news read access" ON public.news
  FOR SELECT USING (true);

CREATE POLICY "Public articles read access" ON public.articles
  FOR SELECT USING (true);

-- --------------------------------------------------------
-- 5. AUTO-PURGE EXPIRED POSTS (48-72h Expiration Cron Cleanup)
-- --------------------------------------------------------
CREATE OR REPLACE FUNCTION public.purge_expired_posts()
RETURNS INTEGER AS $$
DECLARE
  deleted_rows INTEGER;
BEGIN
  DELETE FROM public.posts WHERE expires_at <= NOW();
  GET DIAGNOSTICS deleted_rows = ROW_COUNT;
  RETURN deleted_rows;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- --------------------------------------------------------
-- 6. SEED DATA (Jaipur Pink City Initial Pulse)
-- --------------------------------------------------------
INSERT INTO public.posts (code, author_name, author_handle, author_avatar, content, image_url, location, uplift_count, degrade_count, is_anonymous, category)
VALUES 
  ('8X91VK', 'Aarav Sharma', '@aarav_jpr', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', 'Nahargarh Fort sunset point has a new tea stall near the top view! Perfect weather in Pink City today.', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=1000', 'Nahargarh, Jaipur', 142, 2, false, 'food'),
  ('4K72MN', 'Riya Verma', '@riya_cscheme', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250', 'New aesthetic rooftop café opened near C-Scheme with live acoustic music tonight! Student discounts available.', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1000', 'C-Scheme, Jaipur', 98, 1, false, 'event'),
  ('9P14QX', 'Karan Patel', '@karan_jgt', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', 'Avoid Tonk Road near GT Mall till 6 PM due to flyover maintenance work. Take Jagatpura bypass instead.', NULL, 'Tonk Road, Jaipur', 76, 3, false, 'alert'),
  ('2L88YZ', 'PinkCity Insider', '@anonymous', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250', 'Rawat Misthan Bhandar Pyaz Kachori price updated to ₹40. Still the undisputed king of Jaipur street food!', 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000', 'Station Road, Jaipur', 210, 5, true, 'food')
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.news (title, summary, category, location, confirmations)
VALUES
  ('Jaipur Metro Line 2 Work Progresses in Jagatpura', 'New elevated pillar work started near Jagatpura flyover. Traffic diversions in place during peak evening hours.', 'TRANSIT', 'Jagatpura, Jaipur', 34),
  ('Monsoon Weather Advisory for Pink City', 'Light to moderate showers expected across Jaipur today.', 'OUTAGE', 'Pink City Central', 52),
  ('Albert Hall Night Lighting Festival Announced', 'Albert Hall Museum will host a weekend heritage light show with live Rajasthani folk music.', 'EVENT', 'Ram Niwas Bagh, Jaipur', 88)
ON CONFLICT DO NOTHING;
