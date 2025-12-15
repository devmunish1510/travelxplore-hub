"use client";
import { useCreateContent } from "../../context/createcontentcontext";
import "./blog-list.css";
import "../modals/modal.css";

type Blog = {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  coverImage: string;
};

const BLOGS: Blog[] = [
  {
    id: 1,
    title: "Top 10 Places to Visit in Bali",
    excerpt:
      "Discover the most beautiful beaches, temples, waterfalls, and hidden gems in Bali for your next tropical escape.",
    author: "TravelXplore",
    date: "Aug 10, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "How to Plan a Budget-Friendly Europe Trip",
    excerpt:
      "A practical guide to traveling across Europe on a budget, including transport, food, and accommodation tips.",
    author: "Explorer Team",
    date: "Aug 05, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Best Hill Stations in India You Must Visit",
    excerpt:
      "From Manali to Munnar, explore India's most scenic hill stations for summer and winter vacations.",
    author: "TravelXplore",
    date: "Jul 30, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Solo Travel Guide for First-Time Travelers",
    excerpt:
      "Everything you need to know before taking your first solo trip, including safety tips and planning advice.",
    author: "Nomad Diaries",
    date: "Jul 25, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Top Beach Destinations Around the World",
    excerpt:
      "A curated list of the world’s most stunning beaches, from Maldives to Bora Bora.",
    author: "Ocean Trails",
    date: "Jul 20, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Backpacking Southeast Asia: Complete Guide",
    excerpt:
      "Countries to visit, budgets, visas, and cultural tips for backpacking Southeast Asia.",
    author: "Backpack Hub",
    date: "Jul 15, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    title: "Luxury Travel vs Budget Travel: What to Choose?",
    excerpt:
      "A detailed comparison to help you decide which travel style fits your personality and budget.",
    author: "TravelXplore",
    date: "Jul 10, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 8,
    title: "Best Time to Visit Switzerland",
    excerpt:
      "Season-by-season breakdown of Switzerland to help you plan the perfect trip.",
    author: "Alpine Routes",
    date: "Jul 05, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1500048993959-d6b5d3f6a89d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    title: "Top Travel Mistakes to Avoid",
    excerpt:
      "Learn from common travel mistakes and make your journeys smoother and stress-free.",
    author: "Explorer Team",
    date: "Jun 30, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    title: "Best Food Destinations for Travelers",
    excerpt:
      "Explore cities and countries known for unforgettable food experiences.",
    author: "Food & Travel",
    date: "Jun 25, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    title: "Complete Guide to Traveling with Family",
    excerpt:
      "Tips for planning stress-free family trips with kids and elders.",
    author: "Family Travel Co.",
    date: "Jun 20, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1500534314209-a26db0f5c43c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    title: "Hidden Travel Gems You’ve Never Heard Of",
    excerpt:
      "Unexplored destinations across the world that deserve a spot on your bucket list.",
    author: "Hidden Trails",
    date: "Jun 15, 2025",
    coverImage:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function BlogList() {
  const { openModal } = useCreateContent();

  return (
    <section className="blog-list">
      <div className="blog-list-top">
        <header className="blog-list-header">
          <h1>Travel Blogs</h1>
          <p>Stories, guides, and tips from travelers around the world</p>
        </header>

        <button className="add-blog-btn" onClick={() => openModal("blog")}>
          + Add Blog
        </button>
      </div>

      <div className="blog-grid">
        {BLOGS.map((blog) => (
          <article key={blog.id} className="blog-card">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="blog-image"
            />

            <div className="blog-content">
              <h3>{blog.title}</h3>
              <p className="blog-excerpt">{blog.excerpt}</p>

              <div className="blog-meta">
                <span>{blog.author}</span>
                <span>•</span>
                <span>{blog.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
