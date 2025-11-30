import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Users, Heart, BookOpen, Stethoscope, Sprout } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Volunteer = () => {
    const { addVolunteer } = useData();
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'Teaching',
        message: ''
    });

    const roles = [
        { id: 'Teaching', icon: BookOpen, label: 'Teaching Support', desc: 'Educate children in rural schools.' },
        { id: 'Medical', icon: Stethoscope, label: 'Medical Camp', desc: 'Assist doctors in health checkups.' },
        { id: 'Environment', icon: Sprout, label: 'Environment', desc: 'Plant trees and clean surroundings.' },
        { id: 'General', icon: Users, label: 'General Volunteer', desc: 'Help with events and logistics.' },
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        addVolunteer(formData);
        setSubmitted(true);
    };

    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-secondary-50 dark:bg-slate-900 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Become a Volunteer</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Join our community of changemakers. Your time and skills can transform lives.
                    </p>
                </div>
            </section>

            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Info Side */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Why Volunteer?</h2>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center shrink-0 text-primary-600">
                                        <Heart size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Make a Real Impact</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Directly contribute to projects that improve lives and communities.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-secondary-100 dark:bg-secondary-900/30 flex items-center justify-center shrink-0 text-secondary-600">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Join a Community</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Connect with like-minded individuals who share your passion for service.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0 text-blue-600">
                                        <BookOpen size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Learn & Grow</h3>
                                        <p className="text-gray-600 dark:text-gray-400">Gain new skills and experiences that will enrich your personal and professional life.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Side */}
                        <div>
                            <Card className="p-8">
                                {!submitted ? (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Volunteer Application</h3>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                                                <input
                                                    required
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                                                <input
                                                    required
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                                            <input
                                                required
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Preferred Role</label>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {roles.map((role) => {
                                                    const Icon = role.icon;
                                                    return (
                                                        <div
                                                            key={role.id}
                                                            onClick={() => setFormData({ ...formData, role: role.id })}
                                                            className={`cursor-pointer p-4 rounded-xl border-2 transition-all ${formData.role === role.id
                                                                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                                    : 'border-gray-200 dark:border-slate-700 hover:border-primary-300'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <Icon size={20} className={formData.role === role.id ? 'text-primary-600' : 'text-gray-500'} />
                                                                <span className="font-bold text-gray-900 dark:text-white">{role.label}</span>
                                                            </div>
                                                            <p className="text-xs text-gray-500 dark:text-gray-400">{role.desc}</p>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Why do you want to join? (Optional)</label>
                                            <textarea
                                                rows="3"
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
                                            ></textarea>
                                        </div>

                                        <Button type="submit" className="w-full py-4 text-lg">
                                            Submit Application
                                        </Button>
                                    </form>
                                ) : (
                                    <div className="text-center py-10">
                                        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400">
                                            <Check size={40} />
                                        </div>
                                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Application Received!</h2>
                                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                                            Thank you for your interest in volunteering. Our team will contact you shortly.
                                        </p>
                                        <Button onClick={() => setSubmitted(false)} variant="outline">
                                            Submit Another
                                        </Button>
                                    </div>
                                )}
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Volunteer;
