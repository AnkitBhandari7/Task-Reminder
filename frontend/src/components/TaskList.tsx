import React from 'react';
import { Task } from '../models/Task';
import { Calendar, Clock, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/taskUtils';

interface TaskListProps {
    tasks: Task[];
    onToggleStatus: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
    tasks,
    onToggleStatus,
    onDelete
}) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-16">
                <Calendar className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-xl font-medium text-gray-600 mb-2">No tasks yet</h3>
                <p className="text-gray-500">Create your first task to get started!</p>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'overdue':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="space-y-3">
            {tasks.map(task => (
                <div
                    key={task.id}
                    className={`bg-white rounded-lg border shadow-sm hover:shadow-md transition-all duration-200 ${task.status === 'completed' ? 'opacity-75' : ''
                        }`}
                >
                    <div className="p-5">
                        <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-4 flex-1">
                                <input
                                    type="checkbox"
                                    checked={task.status === 'completed'}
                                    onChange={() => onToggleStatus(task.id)}
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 mt-1"
                                />

                                <div className="flex-1">
                                    <h3 className={`text-lg font-semibold mb-2 ${task.status === 'completed'
                                            ? 'line-through text-gray-500'
                                            : 'text-gray-900'
                                        }`}>
                                        {task.title}
                                    </h3>

                                    {task.description && (
                                        <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                                            {task.description}
                                        </p>
                                    )}

                                    <div className="flex items-center space-x-4">
                                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                                            <Clock size={16} />
                                            <span>Due: {formatDate(task.dueDate)}</span>
                                        </div>

                                        <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getStatusColor(task.status)}`}>
                                            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => onDelete(task.id)}
                                className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-all ml-4"
                                title="Delete task"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};