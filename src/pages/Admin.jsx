import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { BarChart3, Users, Heart, FileText, Plus, Trash2 } from 'lucide-react';
import clsx from 'clsx';

const Admin = () => {
    const { stats, causes, stories, volunteers, donations, addStory } = useData();
    const [activeTab, setActiveTab] = useState('dashboard');

    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'donations', label: 'Donations', icon: Heart },
        { id: 'volunteers', label: 'Volunteers', icon: Users },
        { id: 'stories', label: 'Stories', icon: FileText },
    ];

    const handleAddStory = () => {
        const title = prompt('Enter story title:');
        if (title) {
            addStory({
                title,
                excerpt: 'This is a new story added from the admin panel.',
                content: 'Full content goes here...',
                image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
                author: 'Admin'
            });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Portal</h1>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500">Welcome, Admin</span>
                            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">A</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="p-4">
                            <nav className="space-y-2">
                                {tabs.map((tab) => {
                                    const Icon = tab.icon;
                                    return (
                                        <button
                                            key={tab.id}
                                            onClick={() => setActiveTab(tab.id)}
                                            className={clsx(
                                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium",
                                                activeTab === tab.id
                                                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400"
                                                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800"
                                            )}
                                        >
                                            <Icon size={20} />
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </nav>
                        </Card>
                    </div>

                    {/* Content */}
                    <div className="lg:col-span-3">
                        {activeTab === 'dashboard' && (
                            <div className="space-y-8">
                                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <Card className="p-6">
                                        <p className="text-sm text-gray-500 mb-1">Total Donations</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">${stats.fundsRaised.toLocaleString()}</p>
                                    </Card>
                                    <Card className="p-6">
                                        <p className="text-sm text-gray-500 mb-1">Volunteers</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{volunteers.length + stats.volunteers}</p>
                                    </Card>
                                    <Card className="p-6">
                                        <p className="text-sm text-gray-500 mb-1">Active Causes</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{causes.length}</p>
                                    </Card>
                                    <Card className="p-6">
                                        <p className="text-sm text-gray-500 mb-1">Stories Published</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stories.length}</p>
                                    </Card>
                                </div>

                                <Card className="p-6">
                                    <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Recent Donations</h3>
                                    {donations.length > 0 ? (
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead>
                                                    <tr className="border-b border-gray-100 dark:border-slate-800">
                                                        <th className="pb-3 text-sm font-medium text-gray-500">Donor</th>
                                                        <th className="pb-3 text-sm font-medium text-gray-500">Amount</th>
                                                        <th className="pb-3 text-sm font-medium text-gray-500">Date</th>
                                                        <th className="pb-3 text-sm font-medium text-gray-500">Frequency</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                                                    {donations.slice(0, 5).map((donation) => (
                                                        <tr key={donation.id}>
                                                            <td className="py-3 text-gray-900 dark:text-white">{donation.donor.name}</td>
                                                            <td className="py-3 text-green-600 font-medium">${donation.amount}</td>
                                                            <td className="py-3 text-gray-500">{new Date(donation.date).toLocaleDateString()}</td>
                                                            <td className="py-3 text-gray-500 capitalize">{donation.frequency}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-center py-8">No donations yet.</p>
                                    )}
                                </Card>
                            </div>
                        )}

                        {activeTab === 'donations' && (
                            <Card className="p-6">
                                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">All Donations</h3>
                                {donations.length > 0 ? (
                                    <div className="space-y-4">
                                        {donations.map((donation) => (
                                            <div key={donation.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-800 rounded-xl">
                                                <div>
                                                    <p className="font-bold text-gray-900 dark:text-white">{donation.donor.name}</p>
                                                    <p className="text-sm text-gray-500">{donation.donor.email}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-green-600">${donation.amount}</p>
                                                    <p className="text-xs text-gray-500">{new Date(donation.date).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-8">No donations found.</p>
                                )}
                            </Card>
                        )}

                        {activeTab === 'volunteers' && (
                            <Card className="p-6">
                                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Volunteer Applications</h3>
                                {volunteers.length > 0 ? (
                                    <div className="space-y-4">
                                        {volunteers.map((vol) => (
                                            <div key={vol.id} className="p-4 bg-gray-50 dark:bg-slate-800 rounded-xl">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div>
                                                        <p className="font-bold text-gray-900 dark:text-white">{vol.name}</p>
                                                        <p className="text-sm text-gray-500">{vol.email} • {vol.phone}</p>
                                                    </div>
                                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                        {vol.role}
                                                    </span>
                                                </div>
                                                {vol.message && (
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 bg-white dark:bg-slate-900 p-3 rounded-lg">
                                                        "{vol.message}"
                                                    </p>
                                                )}
                                                <div className="flex gap-2 mt-3">
                                                    <button className="text-xs font-medium text-green-600 hover:underline">Approve</button>
                                                    <button className="text-xs font-medium text-red-600 hover:underline">Reject</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-8">No volunteer applications yet.</p>
                                )}
                            </Card>
                        )}

                        {activeTab === 'stories' && (
                            <Card className="p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Manage Stories</h3>
                                    <Button size="sm" onClick={handleAddStory} className="gap-2">
                                        <Plus size={16} /> Add Story
                                    </Button>
                                </div>
                                <div className="space-y-4">
                                    {stories.map((story) => (
                                        <div key={story.id} className="flex gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-xl">
                                            <img src={story.image} alt={story.title} className="w-20 h-20 object-cover rounded-lg" />
                                            <div className="flex-grow">
                                                <h4 className="font-bold text-gray-900 dark:text-white">{story.title}</h4>
                                                <p className="text-sm text-gray-500 mb-2">{story.date} • {story.author}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-1">{story.excerpt}</p>
                                            </div>
                                            <button className="text-gray-400 hover:text-red-500 transition-colors">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
