import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Sun, Moon } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDark(true);
            document.documentElement.classList.add('dark');
        } else {
            setIsDark(false);
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setIsDark(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setIsDark(true);
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Causes', path: '/causes' },
        { name: 'Stories', path: '/blog' },
        { name: 'Volunteer', path: '/volunteer' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={clsx(
            'fixed w-full z-50 transition-all duration-300',
            isScrolled ? 'glass py-3' : 'bg-transparent py-5'
        )}>
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary-600 dark:text-primary-400">
                    <Heart className="fill-current" />
                    <span>HopeConnect</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={clsx(
                                'font-medium transition-colors hover:text-primary-600 dark:hover:text-primary-400',
                                location.pathname === link.path ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-300'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <Link
                        to="/donate"
                        className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-full font-medium transition-all hover:shadow-lg hover:-translate-y-0.5"
                    >
                        Donate Now
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors">
                        {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300">
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-lg py-4 px-4 flex flex-col gap-4 border-t dark:border-slate-800">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={clsx(
                                'block py-2 font-medium',
                                location.pathname === link.path ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-300'
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="/donate"
                        onClick={() => setIsOpen(false)}
                        className="block text-center bg-primary-600 text-white py-3 rounded-xl font-medium"
                    >
                        Donate Now
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
