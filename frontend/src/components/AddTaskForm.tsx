import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AddTaskFormProps {
    onSubmit: (task: {
        title: string;
        description?: string;
        dueDate: Date;
    }) => void;
    onCancel: () => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onSubmit, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim() && dueDate) {
            onSubmit({
                title: title.trim(),
                description: description.trim(),
                dueDate: new Date(dueDate),
            });
            setTitle('');
            setDescription('');
            setDueDate('');
        }
    };

    return (
        <div className="bg-white rounded-lg p-6 shadow-lg border mb-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Add New Task</h3>
                <button
                    onClick={onCancel}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <input
                        type="text"
                        placeholder="Task title..."
                        value={title}
                        onChange={(e: { target: { value: any; }; }) => setTitle(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        required
                    />
                </div>

                <div>
                    <textarea
                        placeholder="Task description (optional)..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-20 resize-none"
                    />
                </div>

                <div>
                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        required
                    />
                </div>

                <div className="flex space-x-3">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all"
                    >
                        Add Task
                    </button>
                    <button
                        type="button"
                        onClick={onCancel}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg font-medium transition-all"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};