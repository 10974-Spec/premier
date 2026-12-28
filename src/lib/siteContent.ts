import { blogPosts as fallbackPosts, type BlogPost } from "@/data/blog";
import { books as fallbackBooks, type Book } from "@/data/books";
import { supabase } from "@/lib/supabase";

export interface ConsultationBooking {
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
}

export const loadPublishedPosts = async (): Promise<BlogPost[]> => {
  if (!supabase) return fallbackPosts;

  const { data, error } = await supabase
    .from("blog_posts")
    .select("id, title, excerpt, body, category, author, cover_url, published, published_at")
    .eq("published", true)
    .order("published_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    body: post.body,
    category: post.category,
    date: post.published_at,
    author: post.author,
    coverUrl: post.cover_url,
    published: post.published,
  }));
};

export const loadPublishedBooks = async (): Promise<Book[]> => {
  if (!supabase) return fallbackBooks;

  const { data, error } = await supabase
    .from("books")
    .select("id, title, author, price, description, formats, cover_url, published")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((book) => ({
    id: book.id,
    title: book.title,
    author: book.author,
    price: Number(book.price),
    description: book.description,
    formats: book.formats,
    cover: book.cover_url,
  }));
};

export const submitConsultationBooking = async (booking: ConsultationBooking) => {
  if (!supabase) {
    throw new Error("Online booking is not connected. Configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then apply the Supabase migrations.");
  }

  const { error } = await supabase.from("consultation_bookings").insert(booking);
  if (error) throw error;
};

export const uploadPublicImage = async (file: File, folder: "blogs" | "books") => {
  if (!supabase) throw new Error("File uploads are not configured yet.");
  if (!file.type.startsWith("image/")) throw new Error("Choose a JPG, PNG, or WebP image.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Images must be 10 MB or smaller.");

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `${folder}/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage.from("site-media").upload(path, file, {
    contentType: file.type,
    cacheControl: "3600",
  });
  if (error) throw error;

  return supabase.storage.from("site-media").getPublicUrl(path).data.publicUrl;
};