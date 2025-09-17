import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard'; // Create this component containing your main app content

// Auth checker component
const RequireAuth = ({ children }: { children: React.ReactElement }) => {
    const isAuthenticated = localStorage.getItem('token') !== null;

    if (!isAuthenticated) {
        // Redirect to login if not authenticated
        return <Navigate to="/login" replace />;
    }

    return children;
};

const App: React.FC = () => {
    // Check auth status on app load
    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem('token') !== null
    );

    // Listen for auth state changes
    useEffect(() => {
        const checkAuth = () => {
            setIsLoggedIn(localStorage.getItem('token') !== null);
        };

        window.addEventListener('storage', checkAuth);
        return () => window.removeEventListener('storage', checkAuth);
    }, []);

    // Update auth state on login/logout
    const handleLoginSuccess = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsLoggedIn(false);
    };

    return (
        <Router>
            <Routes>
                {/* Public routes */}
                <Route
                    path="/login"
                    element={
                        isLoggedIn ?
                            <Navigate to="/dashboard" replace /> :
                            <Login onLoginSuccess={handleLoginSuccess} />
                    }
                />
                <Route
                    path="/signup"
                    element={
                        isLoggedIn ?
                            <Navigate to="/dashboard" replace /> :
                            <Signup />
                    }
                />

                {/* Protected routes */}
                <Route
                    path="/dashboard"
                    element={
                        <RequireAuth>
                            <Dashboard onLogout={handleLogout} />
                        </RequireAuth>
                    }
                />

                {/* Default route - redirect based on auth status */}
                <Route
                    path="*"
                    element={
                        <Navigate to={isLoggedIn ? "/dashboard" : "/login"} replace />
                    }
                />
            </Routes>
        </Router>
    );
};

export default App;