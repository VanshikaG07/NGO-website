import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary-400 mb-6">
                            <Heart className="fill-current" />
                            <span>HopeConnect</span>
                        </Link>
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Empowering communities and transforming lives through sustainable development, education, and healthcare initiatives.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-slate-400 hover:text-primary-400 transition-colors">About Us</Link></li>
                            <li><Link to="/causes" className="text-slate-400 hover:text-primary-400 transition-colors">Our Causes</Link></li>
                            <li><Link to="/volunteer" className="text-slate-400 hover:text-primary-400 transition-colors">Become a Volunteer</Link></li>
                            <li><Link to="/blog" className="text-slate-400 hover:text-primary-400 transition-colors">Latest News</Link></li>
                            <li><Link to="/contact" className="text-slate-400 hover:text-primary-400 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-400">
                                <MapPin className="shrink-0 text-primary-400" size={20} />
                                <span>123 Hope Street, Social Impact District, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Phone className="shrink-0 text-primary-400" size={20} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Mail className="shrink-0 text-primary-400" size={20} />
                                <span>hello@hopeconnect.org</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-xl font-bold mb-6">Newsletter</h3>
                        <p className="text-slate-400 mb-4">Subscribe to get updates on our latest projects and impact stories.</p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-primary-500 focus:outline-none text-white"
                            />
                            <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-lg transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
                    <p>&copy; {new Date().getFullYear()} HopeConnect. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
