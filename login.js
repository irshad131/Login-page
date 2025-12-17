// --- PRISM FLUX AUTH LOGIC ---
let mode = 'login';

function switchMode() {
    const title = document.getElementById('auth-title');
    const subtitle = document.getElementById('auth-subtitle');
    const btn = document.getElementById('main-btn');
    const toggleText = document.getElementById('toggle-text');
    
    // Target the inputs and labels specifically
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');
    const emailLabel = document.getElementById('label-email');
    const passLabel = document.getElementById('label-pass');

    if (mode === 'login') {
        mode = 'signup';
        
        // 1. Change Headings
        title.innerText = "Create Neural ID";
        subtitle.innerText = "Register your identity in the network";
        
        // 2. Change Input Details
        emailLabel.innerText = "New Node Email";
        emailInput.placeholder = "Enter your best email";
        passLabel.innerText = "Choose Security Key";
        passInput.placeholder = "Min. 8 characters";
        
        // 3. Change Button & Toggle
        btn.innerText = "Create Account";
        toggleText.innerHTML = 'Already a member? <span onclick="switchMode()">Sign in</span>';
        
    } else {
        mode = 'login';
        
        // 1. Reset Headings
        title.innerText = "Neural Interface Login";
        subtitle.innerText = "Sign in to continue to the Neural Core";
        
        // 2. Reset Input Details
        emailLabel.innerText = "Access ID";
        emailInput.placeholder = "Email address";
        passLabel.innerText = "Security Key";
        passInput.placeholder = "Password";
        
        // 3. Reset Button & Toggle
        btn.innerText = "Sign In";
        toggleText.innerHTML = 'New to Prism Flux? <span onclick="switchMode()">Create an account</span>';
    }
}
// 2. Handle Password Visibility (The Eye Icon)
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

// 3. Handle Form Submission to Node.js Backend
document.getElementById('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`http://localhost:3000/${mode}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            // Success: Apply a smooth fade-out before redirecting
            document.body.style.transition = 'opacity 0.5s';
            document.body.style.opacity = '0';
            setTimeout(() => window.location.href = "item1.html", 500);
        } else {
            alert("SYSTEM ALERT: " + data.message);
        }
    } catch (err) {
        alert("CRITICAL_ERROR: Backend server unreachable. Check Node.js console.");
    }
});

// 4. Handle Social Auth Simulation
function handleSocial(platform) {
    console.log(`OAuth Request: ${platform}`);
    alert(`Connecting to ${platform} Secure Login...`);
    setTimeout(() => { window.location.href = "item1.html"; }, 1200);
}
function openAuth() {
    // 1. Show the main login modal
    document.getElementById('auth-modal').classList.add('active');
    
    // 2. Hide the small trigger popup
    document.getElementById('access-popup').style.display = 'none';
}

function closeAuth() {
    // 1. Hide the login modal
    document.getElementById('auth-modal').classList.remove('active');
    
    // 2. Bring back the trigger popup
    document.getElementById('access-popup').style.display = 'flex';
}