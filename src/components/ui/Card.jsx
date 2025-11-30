import React from 'react';
import clsx from 'clsx';

const Card = ({ children, className, hover = true }) => {
    return (
        <div className={clsx(
            'bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-700 shadow-sm',
            hover && 'card-hover',
            className
        )}>
            {children}
        </div>
    );
};

export default Card;
