'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, Menu, X, User as UserIcon, LogOut, Settings, PenSquare } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useAuth } from '@/context/AuthContext';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
    onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, isAdmin, logout } = useAuth();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (onSearch && searchQuery.trim()) {
            onSearch(searchQuery);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <div className="gradient-primary h-10 w-10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl font-bold text-white">B</span>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
                        Blog
                    </span>
                </Link>

                {/* Desktop Search */}
                <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-md mx-8">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search articles..."
                            className="pl-10"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </form>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-4">
                    <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/#categories" className="text-sm font-medium hover:text-primary transition-colors">
                        Categories
                    </Link>

                    <ThemeToggle />

                    {user ? (
                        <>
                            {isAdmin && (
                                <>
                                    <Link href="/admin/create-post">
                                        <Button variant="outline" size="sm">
                                            <PenSquare className="h-4 w-4 mr-2" />
                                            Create Post
                                        </Button>
                                    </Link>
                                    <a href="http://localhost:8000/admin/" target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" size="sm">
                                            <Settings className="h-4 w-4 mr-2" />
                                            Admin Panel
                                        </Button>
                                    </a>
                                </>
                            )}
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{user.username}</span>
                                <Button variant="ghost" size="sm" onClick={logout}>
                                    <LogOut className="h-4 w-4" />
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="outline" size="sm">Login</Button>
                            </Link>
                            <Link href="/register">
                                <Button size="sm">Register</Button>
                            </Link>
                        </>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t bg-background p-4 space-y-4">
                    <form onSubmit={handleSearch} className="flex items-center">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search articles..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </form>
                    <nav className="flex flex-col space-y-2">
                        <Link
                            href="/"
                            className="text-sm font-medium hover:text-primary transition-colors py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/#categories"
                            className="text-sm font-medium hover:text-primary transition-colors py-2"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Categories
                        </Link>
                        <div className="py-2 flex items-center gap-2">
                            <span className="text-sm font-medium">Theme:</span>
                            <ThemeToggle />
                        </div>
                        {user ? (
                            <>
                                {isAdmin && (
                                    <>
                                        <Link
                                            href="/admin/create-post"
                                            className="text-sm font-medium hover:text-primary transition-colors py-2"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Create Post
                                        </Link>
                                        <a href="http://localhost:8000/admin/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition-colors py-2" onClick={() => setMobileMenuOpen(false)}>
                                            Admin Panel
                                        </a>
                                    </>
                                )}
                                <div className="py-2">
                                    <span className="text-sm font-medium">Logged in as: {user.username}</span>
                                </div>
                                <Button variant="outline" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                    <Button variant="outline" className="w-full">Login</Button>
                                </Link>
                                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                                    <Button className="w-full">Register</Button>
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
