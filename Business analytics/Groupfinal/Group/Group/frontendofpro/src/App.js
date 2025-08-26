import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import Navbar from './Navbar'; // Your Navbar component
import Footer from './Footer'; // Footer component
import SignupForm from './loginform'; // Your SignupForm component
import HomePage from './HomePage'; // Example Home Page component
import ProductPage from './ProductPage'; // Example Product Page component
import EmployeePage from './EmployeePage'; // Example Employee Page component
import Sales from './Sales'; // Example Sales Page component
import Login from './Login';
import Dashboard from './Dashboard';
import Expenses from './Expenses';
import AnimatedBackground from './components/AnimatedBackground'; // Animated background component
import TextVisibilityTest from './components/TextVisibilityTest'; // Text visibility test component
import './enhanced-styles.css'; // Import enhanced styles
// import LoginForm from './login'; // If needed

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('auth');
        setIsAuthenticated(!!token);
    }, []);

    const handleLogin = (payload) => {
        localStorage.setItem('auth', JSON.stringify(payload));
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('auth');
        setIsAuthenticated(false);
    };

    return (
        <Router>
            <AnimatedBackground />
            <Layout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/dashboard" element={
                        isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />
                    } />
                    <Route path="/product" element={
                        isAuthenticated ? <ProductPage /> : <Navigate to="/login" replace />
                    } />
                    <Route path="/employee" element={
                        isAuthenticated ? <EmployeePage /> : <Navigate to="/login" replace />
                    } />
                    <Route path="/sells" element={
                        isAuthenticated ? <Sales /> : <Navigate to="/login" replace />
                    } />
                    <Route path="/expenses" element={
                        isAuthenticated ? <Expenses /> : <Navigate to="/login" replace />
                    } />
                    
                    <Route path="/signup" element={<SignupForm onSignupSuccess={handleLogin} />} />
                    <Route path="/login" element={<Login onLoginSuccess={handleLogin} />} />
                    <Route path="/test-text" element={<TextVisibilityTest />} />
                    {/* Add any additional routes */}
                </Routes>
            </Layout>
        </Router>
    );
};

const Layout = ({ isAuthenticated, onLogout, children }) => {
    const location = useLocation();
    const showNavbar = location.pathname !== '/signup' && location.pathname !== '/login';
    const showFooter = location.pathname !== '/signup' && location.pathname !== '/login';

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {showNavbar && <Navbar isAuthenticated={isAuthenticated} onLogout={onLogout} />}
            <main style={{ flex: 1 }}>{children}</main>
            {showFooter && <Footer />}
        </div>
    );
};

export default App;
