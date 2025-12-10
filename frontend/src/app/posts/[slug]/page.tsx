import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Calendar, Clock, User, ArrowLeft, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { fetchPost } from '@/lib/api';

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    try {
        const post = await fetchPost(slug);

        return {
            title: post.title,
            description: post.excerpt,
            openGraph: {
                title: post.title,
                description: post.excerpt,
                type: 'article',
                publishedTime: post.published_at,
                authors: [post.author.username],
                images: post.image ? [{ url: post.image }] : [],
                tags: post.tags?.map(t => t.name),
            },
            twitter: {
                card: 'summary_large_image',
                title: post.title,
                description: post.excerpt,
                images: post.image ? [post.image] : [],
            },
        };
    } catch (error) {
        return {
            title: 'Post Not Found',
        };
    }
}

export default async function PostPage({ params }: PageProps) {
    const { slug } = await params;
    let post;

    try {
        post = await fetchPost(slug);
    } catch (error) {
        notFound();
    }

    if (!post) {
        notFound();
    }

    const publishedDate = post.published_at ? new Date(post.published_at) : new Date();

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: post.image ? [post.image] : [],
        datePublished: post.published_at,
        dateModified: post.updated_at || post.published_at,
        author: {
            '@type': 'Person',
            name: post.author.username,
        },
        publisher: {
            '@type': 'Organization',
            name: 'Ilmy',
            logo: {
                '@type': 'ImageObject',
                url: '/logo.svg'
            }
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${process.env.NEXT_PUBLIC_SITE_URL}/posts/${post.slug}`
        }
    };

    return (
        <article className="min-h-screen">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Header */}
            <div className="bg-muted/30 py-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    <Link href="/">
                        <Button variant="ghost" className="mb-6">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Ilmy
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
                <div className="prose prose-lg max-w-none mb-12 dark:prose-invert">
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
