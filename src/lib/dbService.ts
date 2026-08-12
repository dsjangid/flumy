import { supabase, isSupabaseConfigured } from "./supabase";
import { Post, NewsItem, ArticleItem, INITIAL_POSTS, INITIAL_NEWS, INITIAL_ARTICLES } from "@/data/postsData";

// Convert Supabase Database post record to Frontend Post model
function mapDbPostToPost(dbRow: any): Post {
  return {
    id: dbRow.id,
    code: dbRow.code,
    authorName: dbRow.author_name,
    authorHandle: dbRow.author_handle,
    authorAvatar: dbRow.author_avatar,
    content: dbRow.content,
    imageUrl: dbRow.image_url || undefined,
    location: dbRow.location,
    timeAgo: dbRow.created_at ? formatTimeAgo(new Date(dbRow.created_at)) : "Just now",
    upliftCount: dbRow.uplift_count || 1,
    degradeCount: dbRow.degrade_count || 0,
    isAnonymous: dbRow.is_anonymous || false,
    category: dbRow.category || "campus",
  };
}

function formatTimeAgo(date: Date): string {
  const diffInMinutes = Math.floor((Date.now() - date.getTime()) / (1000 * 60));
  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}

export async function fetchPostsFromDb(): Promise<Post[]> {
  if (!isSupabaseConfigured || !supabase) {
    return INITIAL_POSTS;
  }

  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      console.warn("Supabase fetch fallback to mock posts:", error?.message);
      return INITIAL_POSTS;
    }

    return data.map(mapDbPostToPost);
  } catch (err) {
    console.error("Failed to fetch posts from Supabase:", err);
    return INITIAL_POSTS;
  }
}

export async function createPostInDb(postData: {
  content: string;
  imageUrl?: string;
  location: string;
  isAnonymous: boolean;
}): Promise<Post> {
  const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  const expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(); // 72h purge limit

  const newPostObject: Post = {
    id: `p-${Date.now()}`,
    code: randomCode,
    authorName: postData.isAnonymous ? "PinkCity Insider" : "Aarav Mehta",
    authorHandle: postData.isAnonymous ? "@anonymous" : "@aaravm",
    authorAvatar: postData.isAnonymous
      ? "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250"
      : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    content: postData.content,
    imageUrl: postData.imageUrl,
    location: postData.location,
    timeAgo: "Just now",
    upliftCount: 1,
    degradeCount: 0,
    isAnonymous: postData.isAnonymous,
  };

  if (!isSupabaseConfigured || !supabase) {
    return newPostObject;
  }

  try {
    const { data, error } = await supabase
      .from("posts")
      .insert([
        {
          code: randomCode,
          author_name: newPostObject.authorName,
          author_handle: newPostObject.authorHandle,
          author_avatar: newPostObject.authorAvatar,
          content: postData.content,
          image_url: postData.imageUrl || null,
          location: postData.location,
          uplift_count: 1,
          degrade_count: 0,
          is_anonymous: postData.isAnonymous,
          expires_at: expiresAt,
        },
      ])
      .select()
      .single();

    if (error || !data) {
      console.warn("Supabase post insert fallback:", error?.message);
      return newPostObject;
    }

    return mapDbPostToPost(data);
  } catch (err) {
    console.error("Failed to insert post into Supabase:", err);
    return newPostObject;
  }
}

export async function voteUpliftInDb(postId: string, currentUplift: number): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;

  try {
    await supabase
      .from("posts")
      .update({ uplift_count: currentUplift + 1 })
      .eq("id", postId);
  } catch (err) {
    console.error("Failed to update uplift in Supabase:", err);
  }
}

export async function voteDegradeInDb(postId: string, currentDegrade: number): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;

  try {
    await supabase
      .from("posts")
      .update({ degrade_count: currentDegrade + 1 })
      .eq("id", postId);
  } catch (err) {
    console.error("Failed to update degrade in Supabase:", err);
  }
}
