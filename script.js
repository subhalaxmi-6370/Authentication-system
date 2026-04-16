// --- SIGNUP LOGIC ---
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const pass = document.getElementById('signupPassword').value;
        const confirmPass = document.getElementById('confirmPassword').value;

        if (pass.length < 6) return alert("Password must be at least 6 characters.");
        if (pass !== confirmPass) return alert("Passwords do not match!");

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('users') || "[]");
        if (users.find(u => u.email === email)) return alert("User already exists!");

        users.push({ name, email, pass });
        localStorage.setItem('users', JSON.stringify(users));
        alert("Registration Successful!");
        window.location.href = 'login.html';
    });
}

// --- LOGIN LOGIC ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const pass = document.getElementById('loginPassword').value;

        const users = JSON.parse(localStorage.getItem('users') || "[]");
        const user = users.find(u => u.email === email && u.pass === pass);

        if (user) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', user.name);
            window.location.href = 'home.html';
        } else {
            alert("Invalid email or password!");
        }
    });
}

// --- HOME PAGE PROTECTION & LOGOUT ---
if (window.location.pathname.includes('home.html')) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = 'login.html';
    } else {
        document.getElementById('userName').textContent = localStorage.getItem('currentUser');
    }

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    });
}