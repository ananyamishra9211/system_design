let publications = [
    {
        id: 1,
        title: "Official Notification: End-Term Semester Examination Phase I (Theory)",
        excerpt: "As per the Controller of Examinations, the theory examinations for all undergraduate programs are scheduled to commence from May 15th, 2026.",
        category: "Examination",
        tagClass: "tag-orange",
        dept: "Admin Office",
        published: "Apr 21, 2026",
        unread: true
    },
    {
        id: 2,
        title: "Campus Recruitment: Microsoft India Engineering Intake 2026",
        excerpt: "Microsoft India is inviting applications for the Software Engineering role. Eligibility: CGPA 8.0 and above. Register by Friday.",
        category: "Placement",
        tagClass: "tag-green",
        dept: "T&P Cell",
        published: "Apr 20, 2026",
        unread: true
    },
    {
        id: 3,
        title: "Revised Academic Calendar – Academic Session 2025-2026 (Even Semester)",
        excerpt: "The last date for internal assessment submissions has been extended by one week. Faculty members are requested to update the portal.",
        category: "Academic",
        tagClass: "tag-blue",
        dept: "Academic Affairs",
        published: "Apr 19, 2026",
        unread: false
    }
];

let activeFilter = 'All Publications';
let searchText = '';
let showUrgentOnly = false;

// --- Rendering Logic ---
function renderPublications() {
    const grid = document.getElementById('notice-grid');
    
    const filtered = publications.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase()) || 
                              item.excerpt.toLowerCase().includes(searchText.toLowerCase());
        
        const matchesCategory = (activeFilter === 'All Publications') || 
                                (item.category === activeFilter) ||
                                (activeFilter === 'Academic Affairs' && item.category === 'Academic') ||
                                (activeFilter === 'Examinations' && item.category === 'Examination');
        
        const matchesUrgent = !showUrgentOnly || item.unread;

        return matchesSearch && matchesCategory && matchesUrgent;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-state">No publications found matching your criteria.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <article class="notice-card">
            <div class="card-top">
                <span class="category-tag ${item.tagClass}">${item.category}</span>
                <span class="card-meta">${item.published}</span>
            </div>
            <h4>${item.title}</h4>
            <p>${item.excerpt}</p>
            <div class="card-footer">
                <div class="meta-item">
                    <i class="far fa-building"></i>
                    <span>${item.dept}</span>
                </div>
                <a href="#" class="read-more">View Full Document <i class="fas fa-chevron-right" style="font-size: 0.7rem"></i></a>
            </div>
        </article>
    `).join('');
}

// --- Event Listeners ---

// 1. Search Logic
const searchInput = document.querySelector('.search-bar input');
searchInput.addEventListener('input', (e) => {
    searchText = e.target.value;
    renderPublications();
});

// 2. Sidebar Navigation / Category Filtering
const navItems = document.querySelectorAll('.nav-links li');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        activeFilter = item.innerText.trim();
        renderPublications();
    });
});

// 3. Tab Switching (All Listings / Urgent)
const tabs = document.querySelectorAll('.tabs button');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        showUrgentOnly = tab.innerText.includes('Urgent');
        renderPublications();
    });
});

// 4. Modal Logic
const modal = document.getElementById('modal-overlay');
const addBtn = document.getElementById('add-notice');
const closeBtn = document.getElementById('close-modal');

addBtn.addEventListener('click', () => modal.classList.add('show'));
closeBtn.addEventListener('click', () => modal.classList.remove('show'));

// Handle Form Submission
const form = document.getElementById('notice-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const newNotice = {
        id: publications.length + 1,
        title: document.getElementById('notif-title').value,
        excerpt: document.getElementById('notif-desc').value,
        category: document.getElementById('notif-category').value,
        tagClass: document.getElementById('notif-category').value === 'Examination' ? 'tag-orange' : 
                  document.getElementById('notif-category').value === 'Academic' ? 'tag-blue' : 'tag-green',
        dept: "Student Admin",
        published: "Just Now",
        unread: true
    };

    publications.unshift(newNotice); // Add to top
    renderPublications();
    modal.classList.remove('show');
    form.reset();
});

// 5. Notifications Dropdown
const notifTrigger = document.getElementById('notif-trigger');
const notifDropdown = document.getElementById('notif-dropdown');
notifTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('show');
});

// 6. Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.querySelector('i').className = isDark ? 'fas fa-sun' : 'fas fa-moon';
});

// 7. Logout Simulation
const logoutBtn = document.querySelector('.logout-btn');
logoutBtn.addEventListener('click', () => {
    if(confirm('Are you sure you want to sign out of the portal?')) {
        alert('Signed out successfully.');
        location.reload();
    }
});

// Search cmd-k shortcut
document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
    }
});

// Close dropdowns on outside click
window.addEventListener('click', () => {
    notifDropdown.classList.remove('show');
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderPublications();
});
