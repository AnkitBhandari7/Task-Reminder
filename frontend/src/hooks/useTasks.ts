import { useState, useEffect, useCallback } from 'react';
import { Task, TaskStatus, FilterType } from '../models/Task';
import { updateOverdueTasks } from '../utils/taskUtils';
import { fetchTasks as apiFetchTasks, createTask as apiCreateTask, updateTask as apiUpdateTask, deleteTask as apiDeleteTask, toggleTaskComplete } from '../services/api';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<FilterType>('all');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch tasks from API
    const fetchTasks = useCallback(async () => {
        setLoading(true);
        try {
            const apiTasks = await apiFetchTasks();
            console.log("Fetched tasks from API:", apiTasks);

            // Convert API tasks to our Task model format
            const formattedTasks: Task[] = Array.isArray(apiTasks) ? apiTasks.map(apiTask => ({
                id: apiTask._id,
                title: apiTask.title,
                description: apiTask.description || '',
                priority: apiTask.priority || 'medium',
                status: apiTask.isDone ? 'completed' : 'pending',
                dueDate: new Date(apiTask.remindAt),
                createdAt: new Date(apiTask.createdAt || new Date()),
                updatedAt: new Date(apiTask.updatedAt || new Date())
            })) : [];

            setTasks(formattedTasks);
            setError(null);
        } catch (err) {
            console.error("Error loading tasks:", err);
            setError("Failed to load tasks");
        } finally {
            setLoading(false);
        }
    }, []);

    // Load tasks on component mount
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    // Update overdue tasks periodically
    useEffect(() => {
        const interval = setInterval(() => {
            setTasks(prevTasks => updateOverdueTasks(prevTasks));
        }, 60000); // Check every minute

        return () => clearInterval(interval);
    }, []);

    // Add a new task
    const addTask = async (taskData: {
        title: string;
        description?: string;
        dueDate: Date;
        priority?: 'low' | 'medium' | 'high';
    }) => {
        try {
            setLoading(true);
            console.log("Adding task:", taskData);

            // Format for API
            const apiTaskData = {
                title: taskData.title,
                description: taskData.description || '',
                dueDate: taskData.dueDate, // api.js will handle the date conversion
                priority: taskData.priority || 'medium'
            };

            // Create task on the backend
            const newTask = await apiCreateTask(apiTaskData);
            console.log("Task created:", newTask);

            // Reload all tasks to ensure we have the latest data
            await fetchTasks();

            return true;
        } catch (err) {
            console.error("Error adding task:", err);
            setError("Failed to add task");
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Update a task
    const updateTask = async (id: string, updates: Partial<Task>) => {
        try {
            setLoading(true);

            // Format updates for API
            const apiUpdates = {
                ...updates,
                dueDate: updates.dueDate, // api.js will handle the conversion
                completed: updates.status === 'completed'
            };

            // Update task on backend
            await apiUpdateTask(id, apiUpdates);

            // Reload all tasks
            await fetchTasks();

            return true;
        } catch (err) {
            console.error("Error updating task:", err);
            setError("Failed to update task");
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Delete a task
    const deleteTask = async (id: string) => {
        try {
            setLoading(true);

            // Delete task on backend
            await apiDeleteTask(id);

            // Reload all tasks
            await fetchTasks();

            return true;
        } catch (err) {
            console.error("Error deleting task:", err);
            setError("Failed to delete task");
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Toggle task completion status
    const toggleTaskStatus = async (id: string) => {
        try {
            setLoading(true);

            // Toggle task completion on backend
            await toggleTaskComplete(id);

            // Reload all tasks
            await fetchTasks();

            return true;
        } catch (err) {
            console.error("Error toggling task status:", err);
            setError("Failed to update task status");
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        tasks,
        filter,
        setFilter,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        refreshTasks: fetchTasks
    };
};