'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import BlogCard from '@/components/BlogCard';
import CategoryFilter from '@/components/CategoryFilter';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchPosts, fetchCategories, type Post, type Category } from '@/lib/api';
import { AlertCircle } from 'lucide-react';

import { Suspense } from 'react';

function HomeContent() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load categories
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();
        setCategories(data);
      } catch (err) {
        console.error('Error loading categories:', err);
      }
    };
    loadCategories();
  }, []);

  // Load posts
  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      setError(null);
      try {
        const params: any = {};
        if (selectedCategory) params.category = selectedCategory;
        if (searchQuery) params.search = searchQuery;

        const data = await fetchPosts(params);
        setPosts(data.results);
      } catch (err: any) {
        console.error('Error loading posts:', err);
        setError('Failed to load posts. Please make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, [selectedCategory, searchQuery]);

  // Handle URL parameters
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }

    if (searchParam !== null) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery('');
    }
  }, [searchParams]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 lg:py-48">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-background">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl mix-blend-multiply animate-pulse-subtle filter dark:mix-blend-normal dark:bg-primary/10" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-chart-1/20 rounded-full blur-3xl mix-blend-multiply animate-pulse-subtle animation-delay-2000 filter dark:mix-blend-normal dark:bg-chart-1/10" />
        </div>

        <div className="container relative mx-auto px-4">
          <div className="max-w-7xl mx-auto text-center space-y-8 glass p-12 rounded-2xl shadow-xl dark:bg-background/40">
            <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-4 animate-fadeIn">
              👋 Welcome to the Community
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground animate-fadeIn [animation-delay:200ms]">
              Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-chart-1">Ideas</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-chart-1 to-chart-2">Stories</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fadeIn [animation-delay:400ms]">
              Discover insightful articles, expert opinions, and trending topics from writers around the globe.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fadeIn [animation-delay:600ms]">
              <a href="#categories" className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-primary-foreground font-medium transition-transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                Start Reading
              </a>
              <a href="/login" className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                Join Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-3 text-destructive">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold mb-2">No posts found</h3>
            <p className="text-muted-foreground">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : selectedCategory
                  ? 'No posts in this category'
                  : 'No posts available'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <div
                key={post.id}
                className="animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center space-y-4">
          <div className="h-12 w-12 bg-gray-200 rounded-full dark:bg-gray-700"></div>
          <div className="h-4 w-32 bg-gray-200 rounded dark:bg-gray-700"></div>
        </div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}

