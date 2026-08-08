// Project Data - Your Real Projects
const projects = [
    {
        id: 1,
        title: "Apex Athletic",
        description: "Modern athletic brand e-commerce platform featuring product showcase, multilingual support (English/Albanian), and user authentication system for a professional shopping experience.",
        image: "Projects/Apex-Athletics-Preview.png",
        url: "https://apex-athletic.vercel.app/",
        repo: "https://github.com/Diellmorina4/APEX-ATHLETIC",
        tag: "E-Commerce",
        languages: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        id: 2,
        title: "Limani Studio",
        description: "Professional photography and video production portfolio. Showcases wedding photography, event coverage, and creative production services with a sleek, elegant design.",
        image: "Projects/Foto-Limani-Preview.png",
        url: "https://foto-limani.netlify.app/",
        repo: "https://github.com/diellmorina/Limani-website",
        tag: "Photography",
        languages: ["HTML", "CSS", "Bootstrap", "JavaScript"]
    },
    {
        id: 3,
        title: "SUVATIMI-H",
        description: "Professional facade and exterior renovation services website. Features project gallery, service descriptions, supplier information, and bilingual interface (English/Albanian).",
        image: "Projects/suvatimi.png",
        url: "https://suvatimi.vercel.app/",
        repo: "https://github.com/Diellmorina4/suvatimi",
        tag: "Business",
        languages: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 4,
        title: "Nissi Barber Shop",
        description: "Professional barber shop website showcasing services, gallery, and booking information. Clean, modern design tailored for a salon business.",
        image: "Projects/nissi-Preview.png",
        url: "https://barbershop-nissi.vercel.app/",
        repo: "https://github.com/diellmorina/barbershop-nissi",
        tag: "Barber Shop",
        languages: ["HTML", "CSS", "Bootstrap", "JavaScript"]
    },
    {
        id: 5,
        title: "Fshati Ratkoc",
        description: "Informative website about Ratkoc village in Kosovo. Showcases local culture, history, attractions, and community information with a clean, modern design.",
        image: "Projects/Ratkoc-Preview.png",
        url: "https://fshati-ratkoc.vercel.app/",
        repo: "https://github.com/diellmorina/Fshati-Ratkoc",
        tag: "Local",
        languages: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 6,
        title: "Pekara Vojvodina",
        description: "Freshly baked every day, Pekara Vojvodina offers delicious breads, pastries, burek, sandwiches, and desserts made with traditional recipes and high-quality ingredients. Experience the taste of homemade goodness in every bite..",
        image: "Projects/Furra-Preview.jpeg",
        url: "https://pekara-vojvodina.vercel.app/",
        repo: "https://github.com/diellmorina/Pekara-vojvodina",
        tag: "Business",
        languages: ["HTML", "CSS", "Bootstrap", "JavaScript"]
    },
    {
        id: 7,
        title: "Donate to charity",
        description: "A simple charity donation website that allows users to donate to various causes. Features a clean design, easy navigation, and secure payment options.",
        image: "Projects/Charity.png",
        url: "https://donate-to-charity.vercel.app/",
        repo: "https://github.com/diellmorina/Charity",
        tag: "Charity",
        languages: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: 8,  
        title: "Discord Bot",
        description: "Neon AI is a modern AI assistant that delivers fast, intelligent, and accurate responses through a clean, user-friendly interface. Whether you need help with coding, writing, problem-solving, or everyday questions, Neon AI provides real-time assistance to boost productivity and simplify your workflow.",
        image: "Projects/neon_ai.png",
        url: "https://neon-ai-bot.vercel.app/",
        repo: "https://github.com/diellmorina/NEON-AI-WEBSITE.git",
        tag: "AI Bot Website",
        languages: ["HTML", "CSS", "JavaScript", "Node.js"]
    },
    {
        id: 9,
        title : "Pulse AI",
        description : "Pulse AI is a modern AI workspace concept designed to bring multiple AI-powered tools into one seamless experience. The project focuses on a clean dark interface, responsive design, and a futuristic visual identity across desktop and mobile. It includes concepts for AI chat, document intelligence, image generation, website building, and code assistance.",
        image : "Projects/pulse-ai.png",
        url : "https://pulse-ai-cloud.lovable.app/",
        tag : "AI Website",
        languages : ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
    },
    {
        id:10,
        title : "Restaurant Lindi",
        description : "**Restaurant Lindi** is a modern restaurant website designed to showcase the restaurant, its menu, services, and overall dining experience. It provides visitors with an attractive and easy-to-navigate interface where they can explore dishes, learn more about the restaurant, and find essential information before visiting.",
        image : "Projects/RestaurantLindi.png",
        url : "https://restaurant-lindi.lovable.app/",
        tag : "Restaurant",
        languages : ["HTML", "CSS", "JavaScript"]
    }
];


// DOM Elements
const projectsContainer = document.getElementById('projectsContainer');
const modal = document.getElementById('projectModal');
const closeBtn = document.querySelector('.close');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const installButton = document.getElementById('installButton');
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installButton) {
        installButton.style.display = 'inline-flex';
    }
});

if (installButton) {
    installButton.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;

        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
            installButton.textContent = 'Installed';
        }
        deferredInstallPrompt = null;
        installButton.style.display = 'none';
    });
}

if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch((error) => {
            console.error('Service worker registration failed:', error);
        });
    });
}

// Hamburger Menu Toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Close menu when scrolling
window.addEventListener('scroll', () => {
    if (hamburger && hamburger.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// Initialize Projects
function initializeProjects() {
    if (projectsContainer) {
        renderProjects();
        attachEventListeners();
    }
}

function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    preloader.classList.add('hide');
    setTimeout(() => {
        if (preloader.parentNode) {
            preloader.parentNode.removeChild(preloader);
        }
    }, 450);
}

// Animate loader percent from 0% -> 100% and keep preloader at least 2s
const PRELOADER_MIN = 2000; // milliseconds
let loadEventFired = false;
let progressFinished = false;

function maybeHide() {
    if (loadEventFired && progressFinished) hidePreloader();
}

function animatePreloaderPercent(duration) {
    const el = document.getElementById('loaderPercent');
    if (!el) return;
    const start = preloaderStart;
    function frame() {
        const elapsed = performance.now() - start;
        const pct = Math.min(100, Math.round((elapsed / duration) * 100));
        el.textContent = pct + '%';
        if (elapsed < duration) {
            requestAnimationFrame(frame);
        } else {
            el.textContent = '100%';
            progressFinished = true;
            maybeHide();
        }
    }
    requestAnimationFrame(frame);
}

// Render Projects to Grid
function renderProjects() {
    projectsContainer.innerHTML = projects.map(project => `
        <div class="project-card">
            <div class="project-image-wrap">
                <img src="${project.image}" alt="${project.title}" class="project-image">
                <div class="project-card-actions">
                    <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="project-link-button" aria-label="View Live Site">
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M5 12h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                            <path d="M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </a>
                    ${project.repo ? `<a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="project-link-button project-link-button--github" aria-label="View GitHub Repository"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.753-1.333-1.753-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.805 1.305 3.49.998.108-.775.418-1.305.76-1.605-2.665-.305-5.466-1.335-5.466-5.93 0-1.31.47-2.38 1.235-3.22-.125-.305-.54-1.53.115-3.185 0 0 1.005-.32 3.3 1.23a11.5 11.5 0 0 1 3.005-.405c1.02.005 2.045.14 3.005.405 2.28-1.55 3.285-1.23 3.285-1.23.66 1.655.245 2.88.12 3.185.77.84 1.235 1.91 1.235 3.22 0 4.605-2.805 5.625-5.475 5.92.43.37.81 1.1.81 2.22 0 1.605-.015 2.895-.015 3.285 0 .32.21.695.825.575C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg></a>` : ''}
                </div>
            </div>
            <div class="project-info">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-languages">
                    ${project.languages.map(language => `<span class="language-chip">${language}</span>`).join('')}
                </div>
                <span class="project-tag">${project.tag}</span>
            </div>
        </div>
    `).join('');
}

// Open Modal with Project Details
function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    document.getElementById('modalImage').src = project.image;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    document.getElementById('modalLink').href = project.url;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeProjectModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Attach Event Listeners
function attachEventListeners() {
    closeBtn.onclick = closeProjectModal;

    window.onclick = function(event) {
        if (event.target === modal) {
            closeProjectModal();
        }
    }

    // Close on Escape Key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeProjectModal();
        }
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Close hamburger menu if open
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Initialize on Page Load
document.addEventListener('DOMContentLoaded', initializeProjects);

// --- Phone verification for contact form ---
(() => {
    const phone = document.getElementById('phone');
    const phoneVerification = document.getElementById('phoneVerification');
    const sendCodeBtn = document.getElementById('sendCodeBtn');
    const codeInput = document.getElementById('codeInput');
    const verifyCodeBtn = document.getElementById('verifyCodeBtn');
    const phoneMsg = document.getElementById('phoneMsg');
    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');

    if (!contactForm) return;

    let currentPhone = '';

    function showVerificationUI(show) {
        phoneVerification.style.display = show ? 'block' : 'none';
    }

    function setMessage(text, color) {
        phoneMsg.textContent = text || '';
        phoneMsg.style.color = color || '#333';
    }

    function generateCode() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    // Save verification state in sessionStorage: { phone: { verified: bool, code: '123456', expires: ms } }
    function saveState(phoneVal, obj) {
        const key = 'phone_ver_' + phoneVal;
        sessionStorage.setItem(key, JSON.stringify(obj));
    }

    function loadState(phoneVal) {
        const key = 'phone_ver_' + phoneVal;
        const v = sessionStorage.getItem(key);
        return v ? JSON.parse(v) : null;
    }

    phone.addEventListener('input', () => {
        const val = phone.value.trim();
        currentPhone = val;
        if (val.length > 3) {
            showVerificationUI(true);
            const st = loadState(val);
            if (st && st.verified && st.expires > Date.now()) {
                setMessage('Phone verified', 'green');
            } else {
                setMessage('Not verified', '#333');
            }
        } else {
            showVerificationUI(false);
        }
    });

    sendCodeBtn.addEventListener('click', async () => {
        const phoneVal = phone.value.trim();
        if (!phoneVal) { setMessage('Enter a phone number first', 'red'); return; }
        setMessage('Sending code...', '#666');
        sendCodeBtn.disabled = true;
        // Try server endpoint first
        try {
            const res = await fetch('/api/send-code', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: phoneVal })
            });
            if (res.ok) {
                codeInput.style.display = 'inline-block';
                verifyCodeBtn.style.display = 'inline-block';
                setMessage('Code sent. Check your SMS.', '#066');
            } else {
                throw new Error('server');
            }
        } catch (e) {
            // client-side fallback (demo mode) — show code in UI for testing
            const code = generateCode();
            const expires = Date.now() + 5 * 60 * 1000;
            saveState(phoneVal, { verified: false, code, expires });
            codeInput.style.display = 'inline-block';
            verifyCodeBtn.style.display = 'inline-block';
            setMessage('Demo code sent (visible for testing)', '#066');
            // For demo only: reveal code briefly in console and message
            console.info('Demo verification code for', phoneVal, ':', code);
        } finally {
            sendCodeBtn.disabled = false;
        }
    });

    verifyCodeBtn.addEventListener('click', async () => {
        const phoneVal = phone.value.trim();
        const code = codeInput.value.trim();
        if (!phoneVal || !code) { setMessage('Provide phone and code', 'red'); return; }
        setMessage('Verifying...', '#666');
        verifyCodeBtn.disabled = true;
        try {
            const res = await fetch('/api/verify-code', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: phoneVal, code })
            });
            if (res.ok) {
                const json = await res.json();
                if (json.verified) {
                    saveState(phoneVal, { verified: true, code: null, expires: Date.now() + 24 * 60 * 60 * 1000 });
                    setMessage('Phone verified', 'green');
                } else {
                    setMessage('Invalid code', 'red');
                }
            } else {
                // fallback: check client-side stored code
                const st = loadState(phoneVal);
                if (st && st.code === code && st.expires > Date.now()) {
                    saveState(phoneVal, { verified: true, code: null, expires: Date.now() + 24 * 60 * 60 * 1000 });
                    setMessage('Phone verified (demo)', 'green');
                } else {
                    setMessage('Invalid code', 'red');
                }
            }
        } catch (e) {
            const st = loadState(phoneVal);
            if (st && st.code === code && st.expires > Date.now()) {
                saveState(phoneVal, { verified: true, code: null, expires: Date.now() + 24 * 60 * 60 * 1000 });
                setMessage('Phone verified (demo)', 'green');
            } else {
                setMessage('Verification failed', 'red');
            }
        } finally {
            verifyCodeBtn.disabled = false;
        }
    });

    // Prevent form submit if phone present but not verified, then clear the form and keep the user on page
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const phoneVal = phone.value.trim();
        if (phoneVal.length > 3) {
            const st = loadState(phoneVal);
            if (!(st && st.verified && st.expires > Date.now())) {
                setMessage('Please verify your phone before submitting', 'red');
                codeInput.focus();
                return;
            }
        }

        contactForm.reset();
        if (contactMessage) {
            contactMessage.innerHTML = `
                <h2>Thanks! Your message has been sent.</h2>
                <p>I’ll review your request and get back to you soon.</p>
            `;
            contactMessage.classList.add('show');
        }
        if (phoneMsg) {
            setMessage('', '#000');
        }
        contactForm.style.display = 'none';
    });

})();
