import React from 'react';
import { FilterType } from '../models/Task';

interface TaskFiltersProps {
    activeFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
    activeFilter,
    onFilterChange
}) => {
    const filters = [
        { key: 'all' as const, label: 'All' },
        { key: 'pending' as const, label: 'Pending' },
        { key: 'completed' as const, label: 'Completed' },
        { key: 'overdue' as const, label: 'Overdue' },
    ];

    return (
        <div className="flex flex-wrap gap-2 mb-6">
            {filters.map(filter => (
                <button
                    key={filter.key}
                    onClick={() => onFilterChange(filter.key)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${activeFilter === filter.key
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-gray-300'
                        }`}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
};