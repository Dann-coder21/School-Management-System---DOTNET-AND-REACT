const BASE_URL = 'http://localhost:5084/api';

const apiRequest = async (endpoint, options = {}) => {
    // 1. Get the user data from localStorage
    const savedUser = localStorage.getItem('eduUser');
    const user = savedUser ? JSON.parse(savedUser) : null;

    // 2. Prepare headers
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
    };

    // 3. IF we have a token, add it to the "Authorization" header
    if (user && user.token) {
        headers['Authorization'] = `Bearer ${user.token}`;
    }

    // 4. Make the actual request
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    // 5. If the token is invalid (401), we might want to log the user out
    if (response.status === 401) {
        localStorage.removeItem('eduUser');
        window.location.reload(); // Force a refresh to show login screen
    }

    return response;
};

export default apiRequest;
