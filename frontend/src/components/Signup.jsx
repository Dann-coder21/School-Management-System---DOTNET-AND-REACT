import React, { useState } from 'react';
import Swal from 'sweetalert2';

const Signup = ({ onSwitch, onSignupSuccess }) => {
    // 1. STATE: Added 'confirmPassword' for validation
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 2. VALIDATION: Check if passwords match before sending to backend
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Note: Replace with your actual backend URL
            const response = await fetch('http://localhost:5084/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: formData.username,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword
                }),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                Swal.fire({
                    title: 'Welcome aboard!',
                    text: 'Account created successfully! Please sign in.',
                    icon: 'success',
                    confirmButtonColor: '#2563eb',
                    timer: 3000,
                    timerProgressBar: true
                });
                onSwitch(); // Switch back to login view on success
            } else {
                setError(data.message || 'Registration failed');
                Swal.fire({
                    title: 'Oops...',
                    text: data.message || 'Registration failed',
                    icon: 'error',
                    confirmButtonColor: '#ef4444'
                });
            }
        } catch (err) {
            setError('Connection error. Please ensure the backend is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-overlay">
            <div className="login-card">
                <div className="login-header">
                    <h1>Create Account</h1>
                    <p>Join the School Management System</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Choose a username"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="At least 6 characters"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Repeat your password"
                            required
                        />
                    </div>

                    {error && <div className="login-error">{error}</div>}

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                    
                    <div className="login-footer">
                        <p>Already have an account? <button type="button" className="link-btn" onClick={onSwitch}>Login here</button></p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
