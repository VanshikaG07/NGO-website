import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Award } from 'lucide-react';
import { useData } from '../context/DataContext';
import Card from '../components/ui/Card';

const About = () => {
    const { team } = useData();

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-primary-50 dark:bg-slate-900 py-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
                    >
                        About HopeConnect
                    </motion.h1>
                    <motion.p
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                    >
                        We are a non-profit organization dedicated to uplifting communities through sustainable development, education, and healthcare.
                    </motion.p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-3 gap-8">
                        <Card className="p-8 text-center hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600 dark:text-primary-400">
                                <Target size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Mission</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                To empower underprivileged communities by providing access to quality education, healthcare, and sustainable livelihood opportunities.
                            </p>
                        </Card>
                        <Card className="p-8 text-center hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-secondary-600 dark:text-secondary-400">
                                <Eye size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Vision</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                A world where every individual has the opportunity to lead a dignified, healthy, and productive life, free from poverty.
                            </p>
                        </Card>
                        <Card className="p-8 text-center hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 dark:text-blue-400">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Our Values</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Compassion, Integrity, Transparency, and Inclusivity are at the core of everything we do.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=800"
                                alt="Our journey"
                                className="rounded-3xl shadow-2xl"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                                <div className="flex items-center gap-4">
                                    <Award className="text-secondary-500 w-10 h-10" />
                                    <div>
                                        <p className="font-bold text-gray-900 dark:text-white">Best NGO Award</p>
                                        <p className="text-sm text-gray-500">2023 Social Impact</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">Our Journey</h2>
                            <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg">
                                <p>
                                    Founded in 2010, HopeConnect started as a small group of volunteers delivering food to homeless shelters. What began as a weekend initiative quickly grew into a movement.
                                </p>
                                <p>
                                    Over the last decade, we have expanded our reach to 50+ villages, built 12 schools, and provided healthcare to over 15,000 individuals. Our journey is a testament to the power of community and collective action.
                                </p>
                                <p>
                                    Today, we continue to innovate and adapt, ensuring our programs meet the evolving needs of the communities we serve.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Meet Our Team</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            The passionate individuals working behind the scenes to make a difference.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {team.map((member) => (
                            <motion.div
                                key={member.id}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeIn}
                            >
                                <Card className="text-center overflow-hidden group">
                                    <div className="h-80 overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{member.name}</h3>
                                        <p className="text-primary-600 dark:text-primary-400 font-medium">{member.role}</p>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
