import { Task, TaskStatus } from '../models/Task';

export const generateTaskId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export interface TaskStats {
    total: number;
    completed: number;
    pending: number;
    overdue: number;
}

export const calculateTaskStats = (tasks: Task[]): TaskStats => {
    return {
        total: tasks.length,
        completed: tasks.filter(task => task.status === 'completed').length,
        pending: tasks.filter(task => task.status === 'pending').length,
        overdue: tasks.filter(task => task.status === 'overdue').length,
    };
};

export const updateOverdueTasks = (tasks: Task[]): Task[] => {
    const now = new Date();
    return tasks.map(task => {
        if (task.status === 'pending' && task.dueDate < now) {
            return { ...task, status: 'overdue' as const };
        }
        return task;
    });
};

export const filterTasksByStatus = (tasks: Task[], status: string): Task[] => {
    if (status === 'all') return tasks;
    return tasks.filter(task => task.status === status);
};

export const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};