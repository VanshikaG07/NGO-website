import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';

const StoryDetails = () => {
    const { id } = useParams();
    const { stories } = useData();
    const story = stories.find(s => s.id === Number(id));

    if (!story) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">Story not found</h2>
                <Button to="/blog" variant="primary">Back to Stories</Button>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Hero Image */}
            <div className="h-[50vh] relative">
                <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="container mx-auto px-4 -mt-32 relative z-10">
                <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl p-8 md:p-12 max-w-4xl mx-auto">
                    <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-primary-600 mb-8 transition-colors">
                        <ArrowLeft size={20} className="mr-2" /> Back to Stories
                    </Link>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-6">
                        <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-3 py-1 rounded-full font-medium">
                            Impact Story
                        </span>
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{story.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User size={16} />
                            <span>{story.author}</span>
                        </div>
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                        {story.title}
                    </h1>

                    <div className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-400">
                        <p className="text-xl font-medium text-gray-900 dark:text-gray-200 mb-8 leading-relaxed">
                            {story.excerpt}
                        </p>
                        <p className="mb-6 whitespace-pre-line">
                            {story.content}
                        </p>
                        {story.quote && (
                            <blockquote className="border-l-4 border-primary-500 pl-6 italic text-gray-700 dark:text-gray-300 my-8">
                                "{story.quote}"
                            </blockquote>
                        )}
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-800 mt-12 pt-8 flex justify-between items-center">
                        <div className="text-gray-500 dark:text-gray-400">
                            Share this story:
                        </div>
                        <div className="flex gap-4">
                            <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors">
                                <Share2 size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoryDetails;
