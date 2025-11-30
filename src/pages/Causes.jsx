import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';

const Causes = () => {
    const { causes } = useData();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-primary-50 dark:bg-slate-900 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Causes</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Choose a cause close to your heart and help us make a tangible difference.
                    </p>
                </div>
            </section>

            {/* Causes Grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {causes.map((cause) => (
                            <motion.div key={cause.id} variants={itemVariants}>
                                <Card className="h-full flex flex-col">
                                    <div className="relative h-64 overflow-hidden">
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
                                        <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">
                                            {cause.description}
                                        </p>
                                        <div className="space-y-4">
                                            <div className="flex justify-between text-sm font-medium">
                                                <span className="text-primary-600 dark:text-primary-400">${cause.raised.toLocaleString()} raised</span>
                                                <span className="text-gray-500">Goal: ${cause.goal.toLocaleString()}</span>
                                            </div>
                                            <ProgressBar value={cause.raised} max={cause.goal} />
                                            <div className="flex gap-3 pt-2">
                                                <Button to="/donate" className="flex-1 text-center">
                                                    Donate Now
                                                </Button>
                                                <Button to={`/causes/${cause.id}`} variant="outline" className="flex-1 text-center">
                                                    Learn More
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Causes;
