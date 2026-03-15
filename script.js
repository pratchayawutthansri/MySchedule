// Theme Toggle
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// View Toggle
const appContainer = document.querySelector('.app');
let isMobileView = window.innerWidth <= 768;

function toggleView() {
    isMobileView = !isMobileView;
    const btn = document.querySelector('.view-toggle');
    
    if (isMobileView) {
        appContainer.classList.remove('force-desktop');
        appContainer.classList.add('force-mobile');
        btn.textContent = '🖥️ เดสก์ท็อป';
    } else {
        appContainer.classList.remove('force-mobile');
        appContainer.classList.add('force-desktop');
        btn.textContent = '📱 มือถือ';
    }
}

// Auto-switch based on screen size (reset overrides)
window.addEventListener('resize', () => {
    const isActuallyMobile = window.innerWidth <= 768;
    if (isActuallyMobile !== isMobileView) {
        // Clear manual overrides when crossing the breakpoint naturally
        appContainer.classList.remove('force-mobile', 'force-desktop');
        isMobileView = isActuallyMobile;
        const btn = document.querySelector('.view-toggle');
        btn.textContent = isMobileView ? '🖥️ เดสก์ท็อป' : '📱 มือถือ';
    }
});

// Initialize view state
if (isMobileView) {
    document.querySelector('.view-toggle').textContent = '🖥️ เดสก์ท็อป';
}

// Class Details Modal
function showClassDetails(code, credits, room, count) {
    document.getElementById('modalCode').textContent = code;
    document.getElementById('modalCredits').textContent = credits + ' หน่วยกิต';
    document.getElementById('modalRoom').textContent = room;
    document.getElementById('modalCount').textContent = count + ' คน';
    
    // Determine day from code
    const dayMap = {
        '155-380': 'อังคาร',
        '155-458': 'อังคาร',
        '103-210': 'พุธ',
        '155-495': 'พุธ',
        '155-394': 'พฤหัสบดี',
        '155-392': 'พฤหัสบดี',
        '155-327': 'เสาร์'
    };
    document.getElementById('modalDay').textContent = dayMap[code] || '-';
    
    const modal = document.getElementById('classModal');
    modal.classList.add('show');
}

function closeModal(event) {
    if (event && event.target !== event.currentTarget && !event.target.classList.contains('close-btn')) return;
    document.getElementById('classModal').classList.remove('show');
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Animate stats on load
window.addEventListener('load', () => {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach((stat, index) => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current);
            }
        }, 30);
    });
});

// Add hover effect to class cards
document.querySelectorAll('.class-card, .mobile-class').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});
