import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskStatsComponent } from './TaskStats';
import { TaskFilters } from './TaskFilters';
import { TaskList } from './TaskList';
import { AddTaskButton } from './AddTaskButton';
import { AddTaskForm } from './AddTaskForm';
import { calculateTaskStats, filterTasksByStatus } from '../utils/taskUtils';

interface DashboardProps {
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
    const {
        tasks,
        filter,
        setFilter,
        addTask,
        deleteTask,
        toggleTaskStatus
    } = useTasks();

    const [showAddForm, setShowAddForm] = React.useState(false);

    const stats = calculateTaskStats(tasks);
    const filteredTasks = filterTasksByStatus(tasks, filter);

    const handleAddTask = (taskData: {
        title: string;
        description?: string;
        dueDate: Date;
    }) => {
        addTask(taskData);
        setShowAddForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header with Logout */}
                <div className="text-center mb-10 relative">
                    <button
                        onClick={onLogout}
                        className="absolute right-0 top-0 bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded"
                    >
                        Logout
                    </button>
                    <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center">
                        <span className="mr-3 text-5xl">📋</span>
                        Task Reminder App
                    </h1>
                    <p className="text-gray-600 text-lg">Stay organized and never miss a deadline!</p>
                </div>

                {/* Stats */}
                <TaskStatsComponent stats={stats} />

                {/* Filters and Add Button */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8">
                    <TaskFilters activeFilter={filter} onFilterChange={setFilter} />
                    <div className="mt-4 md:mt-0">
                        <AddTaskButton onClick={() => setShowAddForm(!showAddForm)} />
                    </div>
                </div>

                {/* Add Task Form */}
                {showAddForm && (
                    <AddTaskForm
                        onSubmit={handleAddTask}
                        onCancel={() => setShowAddForm(false)}
                    />
                )}

                {/* Task List */}
                <TaskList
                    tasks={filteredTasks}
                    onToggleStatus={toggleTaskStatus}
                    onDelete={deleteTask}
                />
            </div>
        </div>
    );
};

export default Dashboard;