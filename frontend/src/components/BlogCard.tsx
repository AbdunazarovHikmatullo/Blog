import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { Calendar, Clock, User } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import type { Post } from '@/lib/api';

interface BlogCardProps {
    post: Post;
}

export default function BlogCard({ post }: BlogCardProps) {
    const publishedDate = post.published_at ? new Date(post.published_at) : new Date();

    return (
        <Link href={`/posts/${post.slug}`}>
            <Card className="h-full overflow-hidden card-hover cursor-pointer group">
                {/* Image */}
                {post.image ? (
                    <div className="relative h-48 w-full overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                    </div>
                ) : (
                    <div className="h-48 w-full gradient-primary flex items-center justify-center">
                        <span className="text-4xl font-bold text-white opacity-20">
                            {post.category.name.charAt(0)}
                        </span>
                    </div>
                )}

                <CardHeader>
                    {/* Category Badge */}
                    <div className="mb-2">
                        <Badge variant="secondary" className="gradient-primary text-white">
                            {post.category.name}
                        </Badge>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold line-clamp-2 group-hover:text-primary transition-colors">
                        {post.title}
                    </h3>
                </CardHeader>

                <CardContent>
                    {/* Excerpt */}
                    <p className="text-muted-foreground line-clamp-3">
                        {post.excerpt}
                    </p>
                </CardContent>

                <CardFooter className="flex-col items-start space-y-3">
                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                                <Badge key={tag.id} variant="outline" className="text-xs">
                                    {tag.name}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground w-full">
                        <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>{post.author.username}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{format(publishedDate, 'MMM dd, yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{post.read_time}</span>
                        </div>
                    </div>
                </CardFooter>
            </Card>
        </Link>
    );
}
