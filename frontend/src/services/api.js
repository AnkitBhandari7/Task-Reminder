const API_BASE_URL = 'http://localhost:3001/api';

// Auth Services
export const loginUser = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });
        return await response.json();
    } catch (error) {
        console.error('Login error:', error);
        return { message: 'Network error' };
    }
};

export const registerUser = async (username, email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password }),
        });
        return await response.json();
    } catch (error) {
        console.error('Registration error:', error);
        return { message: 'Network error' };
    }
};

// Reminder Services
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return { 'Authorization': `Bearer ${token}` };
};

export const fetchTasks = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/reminders`, {
            headers: getAuthHeader(),
        });

        if (!response.ok) {
            console.error('Error response from server:', await response.text());
            throw new Error(`Failed to fetch reminders: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching reminders:', error);
        return [];
    }
};

export const createTask = async (taskData) => {
    try {
        // Create a properly formatted object for the backend
        const reminderData = {
            title: taskData.title,
            description: taskData.description || '',
            remindAt: new Date(taskData.dueDate).toISOString()
        };

        console.log('Sending to backend:', reminderData);

        const response = await fetch(`${API_BASE_URL}/reminders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeader(),
            },
            body: JSON.stringify(reminderData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Server returned error:', errorText);
            throw new Error(`Failed to create task: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error creating task:', error);
        throw error; // Re-throw to allow handling in the component
    }
};

export const updateTask = async (id, taskData) => {
    try {
        // Create a properly formatted object for the backend
        const reminderData = {
            title: taskData.title,
            description: taskData.description || '',
            remindAt: new Date(taskData.dueDate).toISOString()
        };

        // Add completed status if it exists
        if (taskData.completed !== undefined) {
            reminderData.isDone = taskData.completed;
        }

        const response = await fetch(`${API_BASE_URL}/reminders/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                ...getAuthHeader(),
            },
            body: JSON.stringify(reminderData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Server returned error:', errorText);
            throw new Error(`Failed to update task: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating task:', error);
        throw error;
    }
};

export const toggleTaskComplete = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/reminders/${id}/complete`, {
            method: 'PATCH',
            headers: {
                ...getAuthHeader(),
                'Content-Type': 'application/json'
            },
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Server returned error:', errorText);
            throw new Error(`Failed to toggle task completion: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Error toggling task completion:', error);
        throw error;
    }
};

export const deleteTask = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/reminders/${id}`, {
            method: 'DELETE',
            headers: getAuthHeader(),
        });

        if (!response.ok && response.status !== 204) {
            const errorText = await response.text();
            console.error('Server returned error:', errorText);
            throw new Error(`Failed to delete task: ${response.status}`);
        }

        return response.status === 204;
    } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
    }
};