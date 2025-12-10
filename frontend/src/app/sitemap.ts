import { MetadataRoute } from 'next';
import { fetchPosts, fetchCategories } from '@/lib/api';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    // Fetch data with error handling
    const postsData = await fetchPosts().catch((err) => {
        console.error('Sitemap: Failed to fetch posts', err);
        return { results: [] };
    });

    const categories = await fetchCategories().catch((err) => {
        console.error('Sitemap: Failed to fetch categories', err);
        return [];
    });

    const posts = postsData.results.map((post) => ({
        url: `${siteUrl}/posts/${post.slug}`,
        lastModified: new Date(post.updated_at || post.published_at || new Date()),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    const categoryUrls = categories.map((category) => ({
        url: `${siteUrl}/?category=${category.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.5,
    }));

    return [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        ...categoryUrls,
        ...posts,
    ];
}
