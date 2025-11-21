// Authentication JavaScript
function toggleSignupFields() {
    const userType = document.getElementById('signupUserType').value;
    const studentIdGroup = document.getElementById('studentIdGroup');
    const facultyIdGroup = document.getElementById('facultyIdGroup');
    const departmentGroup = document.getElementById('departmentGroup');

    // Hide all optional fields first
    studentIdGroup.style.display = 'none';
    facultyIdGroup.style.display = 'none';
    departmentGroup.style.display = 'none';

    // Show relevant fields based on user type
    if (userType === 'student') {
        studentIdGroup.style.display = 'block';
        departmentGroup.style.display = 'block';
    } else if (userType === 'faculty') {
        facultyIdGroup.style.display = 'block';
        departmentGroup.style.display = 'block';
    }
}

// Form submission handlers
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
});

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userType = formData.get('userType');
    const email = formData.get('email');
    const password = formData.get('password');

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-auth');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.btn-loader');
    
    btnText.textContent = 'Signing In...';
    loader.style.display = 'block';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // For demo purposes - in real app, validate against backend
        if (email && password) {
            // Store user info in localStorage
            const userInfo = {
                type: userType,
                email: email,
                name: email.split('@')[0],
                loggedIn: true
            };
            localStorage.setItem('currentUser', JSON.stringify(userInfo));
            
            // Redirect to appropriate dashboard
            switch(userType) {
                case 'student':
                    window.location.href = 'student-dashboard.html';
                    break;
                case 'faculty':
                    window.location.href = 'faculty-dashboard.html';
                    break;
                case 'admin':
                    window.location.href = 'admin-dashboard.html';
                    break;
            }
        } else {
            alert('Please fill in all fields');
            btnText.textContent = 'Sign In';
            loader.style.display = 'none';
            submitBtn.disabled = false;
        }
    }, 1500);
}

function handleSignup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userType = formData.get('userType');
    const fullName = formData.get('fullName');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');

    // Validate passwords match
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('.btn-auth');
    const btnText = submitBtn.querySelector('.btn-text');
    const loader = submitBtn.querySelector('.btn-loader');
    
    btnText.textContent = 'Creating Account...';
    loader.style.display = 'block';
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Store user info (in real app, send to backend)
        const userInfo = {
            type: userType,
            email: email,
            name: fullName,
            studentId: formData.get('studentId'),
            facultyId: formData.get('facultyId'),
            department: formData.get('department'),
            loggedIn: true
        };
        localStorage.setItem('currentUser', JSON.stringify(userInfo));
        
        // Redirect to appropriate dashboard
        switch(userType) {
            case 'student':
                window.location.href = 'student-dashboard.html';
                break;
            case 'faculty':
                window.location.href = 'faculty-dashboard.html';
                break;
            case 'admin':
                window.location.href = 'admin-dashboard.html';
                break;
        }
    }, 2000);
}

// Check if user is logged in
function checkAuth() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || !currentUser.loggedIn) {
        window.location.href = 'login.html';
        return null;
    }
    return currentUser;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}