// Authentication and Session Management
const AUTH_KEY = 'cameraRental_auth';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

// Initialize auth system
function initAuth() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Check if user is logged in
function isLoggedIn() {
    const auth = localStorage.getItem(AUTH_KEY);
    return auth !== null;
}

// Get current user
function getCurrentUser() {
    const auth = localStorage.getItem(AUTH_KEY);
    if (!auth) return null;
    return JSON.parse(auth);
}

// Admin login
function loginAdmin(username, password) {
    // Accept both 'admin' and 'admin@gmail.com' as valid admin usernames
    const validUsernames = ['admin', 'admin@gmail.com'];

    if (validUsernames.includes(username.toLowerCase()) && password === ADMIN_PASSWORD) {
        const adminData = {
            role: 'admin',
            username: ADMIN_USERNAME,
            email: 'admin@gmail.com',
            name: 'Administrator',
            loginTime: new Date().toISOString()
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(adminData));
        return { success: true, role: 'admin' };
    }
    return { success: false, message: 'Invalid admin credentials' };
}

// User login
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        const userData = {
            role: 'user',
            id: user.id,
            email: user.email,
            name: user.name,
            phone: user.phone,
            loginTime: new Date().toISOString()
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
        return { success: true, role: 'user' };
    }
    return { success: false, message: 'Invalid email or password' };
}

// Register new user
function registerUser(userData) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
        return { success: false, message: 'Email already registered' };
    }

    const newUser = {
        id: 'user_' + Date.now(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone,
        registeredAt: new Date().toISOString(),
        wishlist: [],
        orders: []
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    return { success: true, message: 'Registration successful' };
}

// Logout
function logout() {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = '/login.html';
}

// Protect page (redirect if not logged in)
function protectPage(requiredRole = null) {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = '/login.html';
        return false;
    }

    if (requiredRole && user.role !== requiredRole) {
        window.location.href = user.role === 'admin' ? '/admin/dashboard.html' : '/user/dashboard.html';
        return false;
    }

    return true;
}

// Initialize on load
initAuth();
