import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t bg-muted/10">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* About */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="gradient-primary h-8 w-8 rounded-lg flex items-center justify-center">
                                <span className="text-lg font-bold text-white">I</span>
                            </div>
                            <span className="text-xl font-bold">Ilmy</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Your source for the latest news, insights, and stories across technology, business, lifestyle, and more.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/#categories" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Categories
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/?category=technology" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Technology
                                </Link>
                            </li>
                            <li>
                                <Link href="/?category=business" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Business
                                </Link>
                            </li>
                            <li>
                                <Link href="/?category=lifestyle" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Lifestyle
                                </Link>
                            </li>
                            <li>
                                <Link href="/?category=travel" className="text-muted-foreground hover:text-foreground transition-colors">
                                    Travel
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-semibold mb-4">Connect</h3>
                        <div className="flex space-x-4">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Github className="h-5 w-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a
                                href="mailto:contact@ilmy.com"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {currentYear} Ilmy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
