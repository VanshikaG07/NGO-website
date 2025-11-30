import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockData } from '../data/mockData';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [causes, setCauses] = useState(() => {
        try {
            const saved = localStorage.getItem('ngo_causes');
            return saved ? JSON.parse(saved) : mockData.causes;
        } catch (e) {
            console.error("Failed to parse ngo_causes from localStorage", e);
            localStorage.removeItem('ngo_causes');
            return mockData.causes;
        }
    });

    const [stories, setStories] = useState(() => {
        try {
            const saved = localStorage.getItem('ngo_stories');
            return saved ? JSON.parse(saved) : mockData.stories;
        } catch (e) {
            console.error("Failed to parse ngo_stories from localStorage", e);
            localStorage.removeItem('ngo_stories');
            return mockData.stories;
        }
    });

    const [stats, setStats] = useState(() => {
        try {
            const saved = localStorage.getItem('ngo_stats');
            return saved ? JSON.parse(saved) : mockData.stats;
        } catch (e) {
            console.error("Failed to parse ngo_stats from localStorage", e);
            localStorage.removeItem('ngo_stats');
            return mockData.stats;
        }
    });

    const [donations, setDonations] = useState(() => {
        try {
            const saved = localStorage.getItem('ngo_donations');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to parse ngo_donations from localStorage", e);
            localStorage.removeItem('ngo_donations');
            return [];
        }
    });

    const [volunteers, setVolunteers] = useState(() => {
        try {
            const saved = localStorage.getItem('ngo_volunteers');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to parse ngo_volunteers from localStorage", e);
            localStorage.removeItem('ngo_volunteers');
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('ngo_causes', JSON.stringify(causes));
    }, [causes]);

    useEffect(() => {
        localStorage.setItem('ngo_stories', JSON.stringify(stories));
    }, [stories]);

    useEffect(() => {
        localStorage.setItem('ngo_stats', JSON.stringify(stats));
    }, [stats]);

    useEffect(() => {
        localStorage.setItem('ngo_donations', JSON.stringify(donations));
    }, [donations]);

    useEffect(() => {
        localStorage.setItem('ngo_volunteers', JSON.stringify(volunteers));
    }, [volunteers]);

    const addDonation = (donation) => {
        const newDonation = { ...donation, id: Date.now(), date: new Date().toISOString() };
        setDonations([newDonation, ...donations]);

        // Update stats
        setStats(prev => ({
            ...prev,
            fundsRaised: prev.fundsRaised + Number(donation.amount)
        }));

        // Update cause raised amount if specific cause selected
        if (donation.causeId) {
            setCauses(prev => prev.map(cause =>
                cause.id === donation.causeId
                    ? { ...cause, raised: cause.raised + Number(donation.amount) }
                    : cause
            ));
        }
    };

    const addVolunteer = (volunteer) => {
        const newVolunteer = { ...volunteer, id: Date.now(), status: 'Pending', date: new Date().toISOString() };
        setVolunteers([newVolunteer, ...volunteers]);
    };

    const addStory = (story) => {
        const newStory = { ...story, id: Date.now(), date: new Date().toISOString().split('T')[0] };
        setStories([newStory, ...stories]);
    };

    return (
        <DataContext.Provider value={{
            causes,
            stories,
            stats,
            donations,
            volunteers,
            team: mockData.team,
            testimonials: mockData.testimonials,
            addDonation,
            addVolunteer,
            addStory
        }}>
            {children}
        </DataContext.Provider>
    );
};
