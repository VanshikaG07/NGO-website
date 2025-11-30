import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Users, Droplets, BookOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';

const Home = () => {
    const { stats, causes, testimonials, stories } = useData();
    const featuredCauses = causes.slice(0, 3);
    const latestStories = stories.slice(0, 2);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=2000"
                        alt="Children smiling"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-primary-500/20 border border-primary-400 text-primary-300 font-medium mb-6 backdrop-blur-sm">
                            Empowering Communities Since 2010
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Together We Can <br />
                            <span className="text-primary-400">Heal The World</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
                            Join our mission to provide education, healthcare, and sustainable living to those who need it most. Your support changes lives.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button to="/donate" size="lg" variant="primary">
                                Donate Now
                            </Button>
                            <Button to="/volunteer" size="lg" variant="white">
                                Join as Volunteer
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-white dark:bg-slate-900 relative -mt-20 z-20 mx-4 md:mx-10 rounded-3xl shadow-xl">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400">
                                {stats.livesImpacted.toLocaleString()}+
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">Lives Impacted</p>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-secondary-500">
                                ${(stats.fundsRaised / 1000).toFixed(0)}k+
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">Funds Raised</p>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400">
                                {stats.projectsCompleted}+
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">Projects Done</p>
                        </div>
                        <div className="space-y-2">
                            <div className="text-4xl md:text-5xl font-bold text-secondary-500">
                                {stats.volunteers}+
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">Active Volunteers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Causes */}
            <section className="py-24 bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Featured Causes</h2>
                        <p className="text-gray-600 dark:text-gray-400 text-lg">
                            We focus on high-impact projects that bring sustainable change to communities.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {featuredCauses.map((cause) => (
                            <motion.div key={cause.id} variants={itemVariants}>
                                <Card className="h-full flex flex-col">
                                    <div className="relative h-56 overflow-hidden">
                                        <img
                                            src={cause.image}
                                            alt={cause.title}
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                        />
                                        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-600 uppercase tracking-wider">
                                            {cause.category}
                                        </div>
                                    </div>
                                    <div className="p-6 flex-grow flex flex-col">
                                        <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{cause.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow line-clamp-3">
                                            {cause.description}
                                        </p>
                                        <div className="space-y-4">
                                            <div className="flex justify-between text-sm font-medium">
                                                <span className="text-primary-600 dark:text-primary-400">${cause.raised.toLocaleString()} raised</span>
                                                <span className="text-gray-500">Goal: ${cause.goal.toLocaleString()}</span>
                                            </div>
                                            <ProgressBar value={cause.raised} max={cause.goal} />
                                            <Button to="/donate" variant="outline" className="w-full mt-4">
                                                Donate Now
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>

                    <div className="text-center mt-12">
                        <Button to="/causes" variant="secondary" size="lg" className="gap-2">
                            View All Causes <ArrowRight size={20} />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="text-primary-600 dark:text-primary-400 font-bold tracking-wider uppercase mb-2 block">Testimonials</span>
                            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">What People Say About Us</h2>
                            <div className="space-y-8">
                                {testimonials.map((testimonial) => (
                                    <div key={testimonial.id} className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                                        <p className="text-gray-600 dark:text-gray-300 italic mb-4 text-lg">"{testimonial.quote}"</p>
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={testimonial.image}
                                                alt={testimonial.name}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            <div>
                                                <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                                                <p className="text-sm text-primary-600 dark:text-primary-400">{testimonial.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 to-secondary-500 rounded-3xl opacity-20 blur-2xl"></div>
                            <img
                                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800"
                                alt="Volunteers helping"
                                className="relative rounded-3xl shadow-2xl w-full object-cover h-[600px]"
                            />
                            <div className="absolute bottom-8 left-8 right-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl shadow-lg">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full text-primary-600 dark:text-primary-400">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xl text-gray-900 dark:text-white">Join Our Community</h4>
                                        <p className="text-gray-600 dark:text-gray-400">Become a volunteer today</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-primary-600 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                    </svg>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center text-white">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Make a Difference?</h2>
                    <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
                        Your contribution, no matter how small, can change a life forever. Join us in our mission to create a better world.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button to="/donate" variant="white" size="lg">
                            Donate Now
                        </Button>
                        <Button to="/contact" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                            Contact Us
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
