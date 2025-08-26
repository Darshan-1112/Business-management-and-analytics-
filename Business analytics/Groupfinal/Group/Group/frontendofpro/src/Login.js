import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/auth/login/', { email, password });
            if (response.status === 200) {
                onLoginSuccess({ email: response.data.email, userId: response.data.userId, role: response.data.role });
                navigate('/');
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.detail) {
                setError(err.response.data.detail);
            } else {
                setError('Login failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-lg-5 col-md-7 col-sm-9">
                    <div className="card animate-fade-in-scale hover-lift">
                        <div className="card-header text-center">
                            <div className="mb-3" style={{fontSize: '3rem'}}>🔐</div>
                            <h2 className="card-title mb-0 gradient-text">Welcome Back</h2>
                            <p className="text-secondary mb-0">Sign in to your account</p>
                        </div>
                        <div className="card-body p-4">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="email" className="form-label">📧 Email Address</label>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        className="form-control focus-ring" 
                                        value={email} 
                                        onChange={(e) => setEmail(e.target.value)} 
                                        required 
                                        placeholder="Enter your email"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label htmlFor="password" className="form-label">🔒 Password</label>
                                    <input 
                                        type="password" 
                                        id="password" 
                                        className="form-control focus-ring" 
                                        value={password} 
                                        onChange={(e) => setPassword(e.target.value)} 
                                        required 
                                        placeholder="Enter your password"
                                    />
                                </div>
                                {loading && (
                                    <div className="text-center mb-3">
                                        <div className="loading-spinner mx-auto mb-2"></div>
                                        <span className="text-secondary">Authenticating...</span>
                                    </div>
                                )}
                                {error && (
                                    <div className="alert alert-danger animate-fade-in-up" role="alert">
                                        <strong>⚠️ Error:</strong> {error}
                                    </div>
                                )}
                                <button 
                                    type="submit" 
                                    className="btn btn-primary w-100 py-3 mb-3" 
                                    disabled={loading}
                                >
                                    {loading ? '🔄 Logging in...' : '🚀 Login'}
                                </button>
                            </form>
                            <div className="text-center">
                                <span className="text-secondary">Don't have an account? </span>
                                <Link to="/signup" className="text-gradient fw-bold">Sign up</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;



