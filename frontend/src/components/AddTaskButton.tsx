import React from 'react';
import { Plus } from 'lucide-react';

interface AddTaskButtonProps {
    onClick: () => void;
}

export const AddTaskButton: React.FC<AddTaskButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 shadow-md hover:shadow-lg"
        >
            <Plus size={20} />
            <span>Add Task</span>
        </button>
    );
};