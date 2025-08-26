import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignupForm = ({ onSignupSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const response = await axios.post('http://127.0.0.1:8000/api/users/', {
                email: email,
                password: password,
            });

            if (response.status === 200 || response.status === 201) {
                setSuccess('Signup successful! Redirecting...');
                const payload = { email: response.data.email || email, userId: response.data.id, role: response.data.role || 'Employee' };
                if (onSignupSuccess) onSignupSuccess(payload); // Notify parent component with payload
                setTimeout(() => {
                    navigate('/'); // Use navigate to redirect
                }, 1000);
            } else {
                setError('An unexpected error occurred during signup.');
            }
        } catch (error) {
            if (error.response) {
                const data = error.response.data;
                const msg = typeof data === 'string' ? data : (data.detail || JSON.stringify(data) || 'Signup failed. Please check the input.');
                setError(msg);
            } else if (error.request) {
                setError('No response from the server. Please try again later.');
            } else {
                setError('An error occurred while setting up the signup request.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-lg animate-fade-in-up">
                        <div className="card-header text-center">
                            <h2 className="card-title mb-0 gradient-text">🚀 Sign Up</h2>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="form-control"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Password</label>
                                    <input
                                        type="password"
                                        id="password"
                                        className="form-control"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                {loading && <div className="text-center">Signing up...</div>}
                                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                                {success && <div className="alert alert-success" role="alert">{success}</div>}
                                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                                    {loading ? 'Signing up...' : 'Sign Up'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;
