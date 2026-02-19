const USERS_KEY = 'netflix_users';
const SESSION_KEY = 'loggedInUser';

class Auth {
    static getUsers() {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    }

    static setUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    static signUp(name, email, password) {
        const users = this.getUsers();
        
        // Validation
        if (!this.validateEmail(email)) {
            return { success: false, message: 'Invalid email format' };
        }
        if (password.length < 6) {
            return { success: false, message: 'Password must be at least 6 characters' };
        }
        
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return { success: false, message: 'Email already registered' };
        }

        const newUser = { name, email, password };
        users.push(newUser);
        this.setUsers(users);
        
        return { success: true, message: 'Account created successfully' };
    }

    static login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem(SESSION_KEY, email);
            return { success: true };
        } else {
            return { success: false, message: 'Invalid email or password' };
        }
    }

    static logout() {
        localStorage.removeItem(SESSION_KEY);
        window.location.href = 'login.html';
    }

    static getCurrentUser() {
        return localStorage.getItem(SESSION_KEY);
    }

    static checkSession() {
        const user = this.getCurrentUser();
        const path = window.location.pathname;
        const page = path.split('/').pop();

        if (!user && (page === 'home.html')) {
            window.location.href = 'login.html';
        }

        if (user && (page === 'login.html' || page === 'signup.html' || page === 'index.html' || page === '')) {
            window.location.href = 'home.html';
        }
    }

    static validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}
