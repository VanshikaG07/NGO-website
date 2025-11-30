import React from 'react';
import clsx from 'clsx';

const ProgressBar = ({ value, max, className, color = 'bg-primary-500' }) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={clsx('w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5', className)}>
            <div
                className={clsx('h-2.5 rounded-full transition-all duration-1000 ease-out', color)}
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
};

export default ProgressBar;
