import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Heart, CreditCard, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import clsx from 'clsx';

const Donate = () => {
    const { addDonation, causes } = useData();
    const [amount, setAmount] = useState('50');
    const [customAmount, setCustomAmount] = useState('');
    const [frequency, setFrequency] = useState('one-time');
    const [selectedCause, setSelectedCause] = useState('');
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const predefinedAmounts = ['10', '25', '50', '100', '250'];

    const handleAmountSelect = (val) => {
        setAmount(val);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e) => {
        setCustomAmount(e.target.value);
        setAmount(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            // Process donation
            addDonation({
                amount: Number(amount),
                frequency,
                causeId: selectedCause ? Number(selectedCause) : null,
                donor: formData,
            });
            setShowSuccess(true);
        }
    };

    return (
        <div className="py-20 bg-slate-50 dark:bg-slate-950 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Make a Donation</h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Your support helps us continue our mission. Every dollar counts.
                        </p>
                    </div>

                    <Card className="p-8 md:p-12">
                        {!showSuccess ? (
                            <form onSubmit={handleSubmit}>
                                {/* Progress Steps */}
                                <div className="flex items-center justify-center mb-10">
                                    <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors", step >= 1 ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-500")}>1</div>
                                    <div className="w-20 h-1 bg-gray-200 mx-2">
                                        <div className={clsx("h-full bg-primary-600 transition-all duration-300", step >= 2 ? "w-full" : "w-0")}></div>
                                    </div>
                                    <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors", step >= 2 ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-500")}>2</div>
                                </div>

                                {step === 1 ? (
                                    <motion.div
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="space-y-8"
                                    >
                                        {/* Frequency Toggle */}
                                        <div className="flex justify-center mb-8">
                                            <div className="bg-gray-100 dark:bg-slate-700 p-1 rounded-full inline-flex">
                                                <button
                                                    type="button"
                                                    onClick={() => setFrequency('one-time')}
                                                    className={clsx(
                                                        "px-6 py-2 rounded-full font-medium transition-all",
                                                        frequency === 'one-time' ? "bg-white dark:bg-slate-600 shadow-sm text-primary-600 dark:text-primary-400" : "text-gray-500 dark:text-gray-400"
                                                    )}
                                                >
                                                    One Time
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setFrequency('monthly')}
                                                    className={clsx(
                                                        "px-6 py-2 rounded-full font-medium transition-all",
                                                        frequency === 'monthly' ? "bg-white dark:bg-slate-600 shadow-sm text-primary-600 dark:text-primary-400" : "text-gray-500 dark:text-gray-400"
                                                    )}
                                                >
                                                    Monthly
                                                </button>
                                            </div>
                                        </div>

                                        {/* Amount Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">Select Amount</label>
                                            <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-4">
                                                {predefinedAmounts.map((val) => (
                                                    <button
                                                        key={val}
                                                        type="button"
                                                        onClick={() => handleAmountSelect(val)}
                                                        className={clsx(
                                                            "py-3 rounded-xl border-2 font-bold transition-all",
                                                            amount === val
                                                                ? "border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                                                                : "border-gray-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700"
                                                        )}
                                                    >
                                                        ${val}
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                                <input
                                                    type="number"
                                                    placeholder="Custom Amount"
                                                    value={customAmount}
                                                    onChange={handleCustomAmountChange}
                                                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                                />
                                            </div>
                                        </div>

                                        {/* Cause Selection (Optional) */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Dedicate to a Cause (Optional)</label>
                                            <select
                                                value={selectedCause}
                                                onChange={(e) => setSelectedCause(e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-primary-500 outline-none"
                                            >
                                                <option value="">General Fund (Where it's needed most)</option>
                                                {causes.map(cause => (
                                                    <option key={cause.id} value={cause.id}>{cause.title}</option>
                                                ))}
                                            </select>
                                        </div>

                                        <Button onClick={() => setStep(2)} className="w-full py-4 text-lg">
                                            Continue
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="space-y-6"
                                    >
                                        <div className="bg-primary-50 dark:bg-primary-900/20 p-6 rounded-2xl mb-6 flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400">Donation Amount</p>
                                                <p className="text-2xl font-bold text-primary-700 dark:text-primary-400">${amount}</p>
                                                <p className="text-xs text-gray-500 capitalize">{frequency}</p>
                                            </div>
                                            <button type="button" onClick={() => setStep(1)} className="text-sm text-primary-600 hover:underline">Edit</button>
                                        </div>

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

                                        {/* Payment Placeholder */}
                                        <div className="border border-gray-200 dark:border-slate-700 rounded-xl p-6">
                                            <h3 className="font-medium mb-4 flex items-center gap-2">
                                                <CreditCard size={20} /> Payment Details
                                            </h3>
                                            <div className="bg-gray-100 dark:bg-slate-800 h-12 rounded-lg flex items-center justify-center text-gray-500 text-sm">
                                                Secure Payment Gateway Integration (Demo)
                                            </div>
                                        </div>

                                        <div className="flex gap-4">
                                            <Button variant="ghost" onClick={() => setStep(1)} className="flex-1">
                                                Back
                                            </Button>
                                            <Button type="submit" className="flex-1 py-4 text-lg">
                                                Complete Donation
                                            </Button>
                                        </div>
                                    </motion.div>
                                )}
                            </form>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-10"
                            >
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400">
                                    <Check size={40} />
                                </div>
                                <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Thank You!</h2>
                                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                                    Your donation of ${amount} has been received. You are making a real difference.
                                </p>
                                <Button to="/" variant="primary">
                                    Return Home
                                </Button>
                            </motion.div>
                        )}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Donate;
