'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Calendar, Clock, User, ArrowLeft, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchPost, type Post } from '@/lib/api';

export default function PostPage() {
    const params = useParams();
    const slug = params.slug as string;
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadPost = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchPost(slug);
                setPost(data);
            } catch (err) {
                console.error('Error loading post:', err);
                setError('Failed to load post');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            loadPost();
        }
    }, [slug]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                <Skeleton className="h-8 w-24 mb-8" />
                <Skeleton className="h-12 w-3/4 mb-4" />
                <Skeleton className="h-6 w-1/2 mb-8" />
                <Skeleton className="h-96 w-full mb-8" />
                <div className="space-y-4">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="container mx-auto px-4 py-12 max-w-4xl text-center">
                <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                <p className="text-muted-foreground mb-8">The post you're looking for doesn't exist or has been removed.</p>
                <Link href="/">
                    <Button>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Button>
                </Link>
            </div>
        );
    }

    const publishedDate = post.published_at ? new Date(post.published_at) : new Date();

    return (
        <article className="min-h-screen">
            {/* Header */}
            <div className="bg-muted/30 py-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link href="/">
                        <Button variant="ghost" className="mb-6">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Blog
                        </Button>
                    </Link>

                    {/* Category Badge */}
                    <div className="mb-4">
                        <Badge variant="secondary" className="gradient-primary text-white">
                            {post.category.name}
                        </Badge>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fadeIn">
                        {post.title}
                    </h1>

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            <span className="font-medium text-foreground">{post.author.username}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            <span>{format(publishedDate, 'MMMM dd, yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-5 w-5" />
                            <span>{post.read_time}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Image */}
            {post.image && (
                <div className="container mx-auto px-4 max-w-4xl -mt-8 mb-12">
                    <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-2xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="container mx-auto px-4 max-w-4xl pb-12">
                {/* Excerpt */}
                <p className="text-xl text-muted-foreground mb-8 font-medium border-l-4 border-primary pl-4 py-2">
                    {post.excerpt}
                </p>

                {/* Main Content */}
                <div className="prose prose-lg max-w-none mb-12">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content || ''}
                    </ReactMarkdown>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="border-t pt-8">
                        <div className="flex items-center gap-2 mb-4">
                            <Tag className="h-5 w-5 text-muted-foreground" />
                            <h3 className="text-lg font-semibold">Tags</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                                <Badge key={tag.id} variant="outline">
                                    {tag.name}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
