// Floating sewing buttons background
const btnColors = ['#fadadd', '#f8bbd0', '#fff', '#e1bee7', '#26a69a', '#f06292'];
const floatingButtons = document.getElementById('floating-buttons');

function createFloatingButton(left, delay, color) {
    const btn = document.createElement('div');
    btn.className = 'floating-btn';
    btn.style.left = left + 'vw';
    btn.style.top = '110vh';
    btn.style.background = `radial-gradient(circle at 30% 30%, #ffffff 60%, ${color} 100%)`;
    btn.style.animationDelay = delay + 's';
    btn.innerHTML = `<svg viewBox="0 0 22 22" fill="none">
        <circle cx="11" cy="11" r="10" stroke="#f06292" stroke-width="2" fill="${color}" />
        <circle cx="7" cy="7" r="2" fill="#fff" />
        <circle cx="15" cy="7" r="2" fill="#fff" />
        <circle cx="7" cy="15" r="2" fill="#fff" />
        <circle cx="15" cy="15" r="2" fill="#fff" />
    </svg>`;
    floatingButtons.appendChild(btn);
}
for(let i=0; i<12; i++){
    const left = Math.random() * 90; // vw
    const delay = Math.random() * 17;
    const color = btnColors[Math.floor(Math.random() * btnColors.length)];
    createFloatingButton(left, delay, color);
}

// Sewing-style button changes bio text color (profile page only)
const sewingBtn = document.getElementById('sewing-btn');
if (sewingBtn) {
    const bioText = document.getElementById('bio-text');
    const bioColors = ['#26a69a', '#f06292', '#ce93d8', '#039be5', '#757575'];
    let colorIndex = 0;
    sewingBtn.addEventListener('click', function() {
        colorIndex = (colorIndex + 1) % bioColors.length;
        bioText.style.color = bioColors[colorIndex];
    });
}

// Dynamic greeting in navbar left corner
function getGreeting() {
    const now = new Date();
    const hour = now.getHours();
    if (hour < 12) return "Good Morning 🌞";
    if (hour < 18) return "Good Afternoon ☀️";
    return "Good Evening 🌙";
}
const greetingNav = document.getElementById('greeting-nav');
if (greetingNav) {
    greetingNav.textContent = getGreeting();
}

// Responsive Navbar Hamburger
const navHamburger = document.getElementById('nav-hamburger');
const navLinks = document.getElementById('nav-links');
navHamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Contact Form Validation (contact page only)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formSuccess = document.getElementById('form-success');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let valid = true;
        // Name validation
        if (nameInput.value.trim().length < 2) {
            nameError.textContent = "Please enter your name.";
            valid = false;
        } else {
            nameError.textContent = "";
        }
        // Email validation
        const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = "Please enter a valid email.";
            valid = false;
        } else {
            emailError.textContent = "";
        }
        // Message validation
        if (messageInput.value.trim().length < 5) {
            messageError.textContent = "Please enter your message.";
            valid = false;
        } else {
            messageError.textContent = "";
        }
        if (valid) {
            formSuccess.textContent = "Message sent! Thank you 😊";
            contactForm.reset();
            setTimeout(() => formSuccess.textContent = "", 3600);
        } else {
            formSuccess.textContent = "";
        }
    });
}

// Dark/Light Mode Toggle
const modeToggle = document.getElementById('mode-toggle');
const modeIcon = document.getElementById('mode-icon');
function setDarkMode(enabled) {
    document.body.classList.toggle('dark-mode', enabled);
    modeIcon.textContent = enabled ? "🌕" : "🌑"; 
    localStorage.setItem('darkMode', enabled ? '1' : '0');
}
if (localStorage.getItem('darkMode') === '1') {
    setDarkMode(true);
} else {
    setDarkMode(false);
}
modeToggle.addEventListener('click', () => {
    setDarkMode(!document.body.classList.contains('dark-mode'));
});