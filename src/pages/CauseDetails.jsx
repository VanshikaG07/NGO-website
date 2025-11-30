import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

const CauseDetails = () => {
    const { id } = useParams();
    const { causes } = useData();
    const cause = causes.find(c => c.id === Number(id));

    if (!cause) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Cause not found</h2>
                <Button to="/causes" variant="primary">Back to Causes</Button>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <div className="relative h-[60vh]">
                <img
                    src={cause.image}
                    alt={cause.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="container mx-auto px-4 text-white text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-primary-500/20 border border-primary-400 text-primary-300 font-medium mb-4 backdrop-blur-sm">
                            {cause.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">{cause.title}</h1>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-20 relative z-10">
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto">
                    <div className="mb-8">
                        <Link to="/causes" className="inline-flex items-center text-gray-500 hover:text-primary-600 mb-6 transition-colors">
                            <ArrowLeft size={20} className="mr-2" /> Back to Causes
                        </Link>

                        <div className="grid md:grid-cols-3 gap-12">
                            <div className="md:col-span-2">
                                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">About this Cause</h2>
                                <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
                                    {cause.detailedDescription || cause.description}
                                </p>

                                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Our Impact Plan</h3>
                                <ul className="space-y-3 mb-8">
                                    {(cause.impact || [
                                        "Implement sustainable solutions for long-term impact.",
                                        "Engage local communities in the development process.",
                                        "Ensure transparency and regular progress updates."
                                    ]).map((item, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                                            <CheckCircle className="text-primary-500 shrink-0 mt-1" size={20} />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl h-fit">
                                <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Support This Cause</h3>
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-sm font-medium">
                                        <span className="text-primary-600 dark:text-primary-400">${cause.raised.toLocaleString()} raised</span>
                                        <span className="text-gray-500">Goal: ${cause.goal.toLocaleString()}</span>
                                    </div>
                                    <ProgressBar value={cause.raised} max={cause.goal} />
                                    <p className="text-sm text-gray-500 text-center">
                                        {Math.round((cause.raised / cause.goal) * 100)}% funded
                                    </p>
                                </div>
                                <Button to="/donate" variant="primary" size="lg" className="w-full mb-4">
                                    Donate Now
                                </Button>
                                <Button to="/volunteer" variant="outline" className="w-full">
                                    Volunteer
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CauseDetails;
