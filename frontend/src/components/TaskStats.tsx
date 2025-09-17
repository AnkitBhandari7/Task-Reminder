import React from 'react';
import { TaskStats } from '../models/TaskStats';

interface TaskStatsProps {
    stats: TaskStats;
}

export const TaskStatsComponent: React.FC<TaskStatsProps> = ({ stats }) => {
    const statItems = [
        {
            label: 'Total Tasks',
            value: stats.total,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50'
        },
        {
            label: 'Completed',
            value: stats.completed,
            color: 'text-green-600',
            bgColor: 'bg-green-50'
        },
        {
            label: 'Pending',
            value: stats.pending,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-50'
        },
        {
            label: 'Overdue',
            value: stats.overdue,
            color: 'text-red-600',
            bgColor: 'bg-red-50'
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statItems.map((item, index) => (
                <div key={index} className={`${item.bgColor} rounded-lg p-6 border border-gray-100`}>
                    <div className={`text-3xl font-bold ${item.color} mb-1`}>
                        {item.value}
                    </div>
                    <div className="text-gray-600 text-sm font-medium">
                        {item.label}
                    </div>
                </div>
            ))}
        </div>
    );
};