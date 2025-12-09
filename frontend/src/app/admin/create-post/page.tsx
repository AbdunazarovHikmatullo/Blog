'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { fetchCategories, fetchTags, createPost, type Category, type Tag } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import {
    AlertCircle,
    Upload,
    Bold,
    Italic,
    List,
    ListOrdered,
    Heading1,
    Heading2,
    Heading3,
    Quote,
    Code,
    Link as LinkIcon,
    Image as ImageIcon,
    Eye,
    Edit2
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function CreatePostPage() {
    const router = useRouter();
    const { user, token, isAdmin } = useAuth();
    const [categories, setCategories] = useState<Category[]>([]);
    const [tags, setTags] = useState<Tag[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isPreview, setIsPreview] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const insertMarkdown = (prefix: string, suffix: string = '') => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = formData.content;
        const before = text.substring(0, start);
        const selection = text.substring(start, end);
        const after = text.substring(end);

        const newText = `${before}${prefix}${selection || 'text'}${suffix}${after}`;
        setFormData({ ...formData, content: newText });

        // Reset cursor position
        setTimeout(() => {
            textarea.focus();
            const newCursorPos = start + prefix.length + (selection || 'text').length + suffix.length;
            textarea.setSelectionRange(
                start + prefix.length,
                start + prefix.length + (selection || 'text').length
            );
        }, 0);
    };

    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        category: '',
        tags: [] as number[],
        image: null as File | null,
    });

    useEffect(() => {
        if (!isAdmin) {
            router.push('/');
            return;
        }

        const loadData = async () => {
            try {
                const [categoriesData, tagsData] = await Promise.all([
                    fetchCategories(),
                    fetchTags(),
                ]);
                setCategories(categoriesData);
                setTags(tagsData);
            } catch (err) {
                console.error('Error loading data:', err);
            }
        };

        loadData();
    }, [isAdmin, router]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!token) {
            setError('You must be logged in');
            setLoading(false);
            return;
        }

        if (!formData.category) {
            setError('Please select a category');
            setLoading(false);
            return;
        }

        try {
            await createPost(token, {
                title: formData.title,
                excerpt: formData.excerpt,
                content: formData.content,
                category: parseInt(formData.category),
                tags: formData.tags,
                image: formData.image || undefined,
            });

            router.push('/');
        } catch (err: any) {
            console.error('Error creating post:', err);
            setError(err.response?.data?.detail || 'Failed to create post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!isAdmin) {
        return null;
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-4xl">
            <Card>
                <CardHeader>
                    <h1 className="text-3xl font-bold">Create New Post</h1>
                    <p className="text-muted-foreground">Add a new blog post to your site</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg flex items-center gap-2 text-destructive text-sm">
                                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                                <p>{error}</p>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="title" className="text-sm font-medium">
                                Title <span className="text-destructive">*</span>
                            </label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Enter post title"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="excerpt" className="text-sm font-medium">
                                Excerpt <span className="text-destructive">*</span>
                            </label>
                            <textarea
                                id="excerpt"
                                className="w-full min-h-[80px] px-3 py-2 text-sm rounded-md border border-input bg-background"
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                placeholder="Brief description of the post"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="content" className="text-sm font-medium">
                                Content (Markdown) <span className="text-destructive">*</span>
                            </label>

                            <div className="border rounded-md overflow-hidden">
                                <div className="flex items-center gap-1 p-2 border-b bg-muted/50 overflow-x-auto">
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('**', '**')} title="Bold">
                                        <Bold className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('*', '*')} title="Italic">
                                        <Italic className="h-4 w-4" />
                                    </Button>
                                    <div className="w-px h-6 bg-border mx-1" />
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('# ')} title="Heading 1">
                                        <Heading1 className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('## ')} title="Heading 2">
                                        <Heading2 className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('### ')} title="Heading 3">
                                        <Heading3 className="h-4 w-4" />
                                    </Button>
                                    <div className="w-px h-6 bg-border mx-1" />
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('- ')} title="Unordered List">
                                        <List className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('1. ')} title="Ordered List">
                                        <ListOrdered className="h-4 w-4" />
                                    </Button>
                                    <div className="w-px h-6 bg-border mx-1" />
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('> ')} title="Quote">
                                        <Quote className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('`', '`')} title="Inline Code">
                                        <Code className="h-4 w-4" />
                                    </Button>
                                    <div className="w-px h-6 bg-border mx-1" />
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('[', '](url)')} title="Link">
                                        <LinkIcon className="h-4 w-4" />
                                    </Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => insertMarkdown('![alt text](', ')')} title="Image">
                                        <ImageIcon className="h-4 w-4" />
                                    </Button>
                                    <div className="flex-1" />
                                    <Button
                                        type="button"
                                        variant={isPreview ? "secondary" : "ghost"}
                                        size="sm"
                                        onClick={() => setIsPreview(!isPreview)}
                                    >
                                        {isPreview ? (
                                            <>
                                                <Edit2 className="h-4 w-4 mr-2" />
                                                Edit
                                            </>
                                        ) : (
                                            <>
                                                <Eye className="h-4 w-4 mr-2" />
                                                Preview
                                            </>
                                        )}
                                    </Button>
                                </div>

                                {isPreview ? (
                                    <div className="w-full min-h-[300px] px-4 py-4 prose dark:prose-invert max-w-none overflow-y-auto border-0">
                                        {formData.content ? (
                                            <ReactMarkdown>{formData.content}</ReactMarkdown>
                                        ) : (
                                            <p className="text-muted-foreground italic">Nothing to preview</p>
                                        )}
                                    </div>
                                ) : (
                                    <textarea
                                        ref={textareaRef}
                                        id="content"
                                        className="w-full min-h-[300px] px-4 py-3 text-sm border-0 focus:ring-0 resize-y bg-background font-mono"
                                        value={formData.content}
                                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                        placeholder="Write your post content in Markdown..."
                                        required
                                    />
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="category" className="text-sm font-medium">
                                    Category <span className="text-destructive">*</span>
                                </label>
                                <select
                                    id="category"
                                    className="w-full px-3 py-2 text-sm rounded-md border border-input bg-background"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                >
                                    <option value="">Select a category</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Tags (Optional)</label>
                                <div className="border border-input rounded-md p-3 max-h-[120px] overflow-y-auto">
                                    {tags.map((tag) => (
                                        <label key={tag.id} className="flex items-center gap-2 mb-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.tags.includes(tag.id)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setFormData({ ...formData, tags: [...formData.tags, tag.id] });
                                                    } else {
                                                        setFormData({
                                                            ...formData,
                                                            tags: formData.tags.filter((t) => t !== tag.id),
                                                        });
                                                    }
                                                }}
                                            />
                                            <span className="text-sm">{tag.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="image" className="text-sm font-medium">
                                Featured Image (Optional)
                            </label>
                            <div className="border-2 border-dashed border-input rounded-lg p-6 text-center">
                                {imagePreview ? (
                                    <div className="space-y-4">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="max-h-48 mx-auto rounded"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => {
                                                setFormData({ ...formData, image: null });
                                                setImagePreview(null);
                                            }}
                                        >
                                            Remove Image
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                                        <input
                                            id="image"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="hidden"
                                        />
                                        <label htmlFor="image" className="cursor-pointer">
                                            <Button type="button" variant="outline" asChild>
                                                <span>Choose Image</span>
                                            </Button>
                                        </label>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button type="submit" disabled={loading} className="flex-1">
                                {loading ? 'Creating...' : 'Create Post'}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.push('/')}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
