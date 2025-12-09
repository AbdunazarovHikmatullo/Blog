'use client';

import { Badge } from './ui/badge';
import { Button } from './ui/button';
import type { Category } from '@/lib/api';

interface CategoryFilterProps {
    categories: Category[];
    selectedCategory: string | null;
    onSelectCategory: (slug: string | null) => void;
}

export default function CategoryFilter({
    categories,
    selectedCategory,
    onSelectCategory,
}: CategoryFilterProps) {
    return (
        <div id="categories" className="space-y-4">
            <h2 className="text-2xl font-bold">Categories</h2>
            <div className="flex flex-wrap gap-2">
                <Button
                    variant={selectedCategory === null ? 'default' : 'outline'}
                    onClick={() => onSelectCategory(null)}
                    className="rounded-full"
                >
                    All
                </Button>
                {categories.map((category) => (
                    <Button
                        key={category.id}
                        variant={selectedCategory === category.slug ? 'default' : 'outline'}
                        onClick={() => onSelectCategory(category.slug)}
                        className="rounded-full"
                    >
                        {category.name}
                        {category.post_count > 0 && (
                            <Badge variant="secondary" className="ml-2 bg-primary/20">
                                {category.post_count}
                            </Badge>
                        )}
                    </Button>
                ))}
            </div>
        </div>
    );
}
