import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Navbar.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = ({ isAuthenticated, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post('http://127.0.0.1:8000/api/auth/logout/');
        } catch (e) { /* ignore */ }
        if (onLogout) onLogout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">🚀 Business Analytics Pro</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/">Home</NavLink>
                        </li>
                        {isAuthenticated && (
                            <li className="nav-item">
                                <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/dashboard">Dashboard</NavLink>
                        </li>
                        )}
                        <li className="nav-item">
                            <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/product">Product</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/employee">Employee</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/sells">Sales</NavLink>
                        </li>
                        {isAuthenticated && (
                            <>
                            <li className="nav-item">
                                    <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/expenses">Expenses</NavLink>
                            </li>
                            
                            </>
                        )}
                        {!isAuthenticated ? (
                            <>
                                <li className="nav-item">
                                    <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/signup">Signup</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} to="/login">Login</NavLink>
                                </li>
                            </>
                        ) : (
                            <li className="nav-item">
                                <button className="btn btn-outline-danger" onClick={handleLogout}>🚪 Logout</button>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
