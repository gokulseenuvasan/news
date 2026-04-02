// --- Database / LocalStorage Consolidation ---
const DB_KEY = 'candy_news_db';

function getDB() {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);

    const defaultDB = {
        marquees: [
            "டைம்ஸ் பத்திரிகை ஆசிரியர் K.N. Abdul Samad அவர்களுக்கு சிறந்த சாதனை விருது 2025 வழங்கப்பட்டது",
            "தமிழ்நாடு பத்திரிகையாளர் கலாச்சார சங்கத்தின் தேசிய பத்திரிகையாளர் விழா நடைபெற்றது"
        ],
        homeNews: [
            {
                id: 1,
                category: "கல்வி",
                title: "புதிய கல்விக் கொள்கை 2026: பாடத்திட்டங்களில் மிகப்பெரிய மாற்றம்",
                description: "தமிழகம் முழுவதும் பள்ளிகளில் புதிய பாடத்திட்டம் அமல்படுத்தப்பட உள்ளது. மாணவர்களின் திறனை மேம்படுத்தும் வகையில் சிறப்பு கவனம்.",
                date: "மார்ச் 31, 2026",
                image: "https://images.unsplash.com/photo-1546410531-ea4cea477149?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                points: ["1 முதல் 12 ஆம் வகுப்பு வரை புதிய பாடத்திட்டம்", "செய்முறை தேர்வுகளுக்கு அதிக முக்கியத்துவம்", "நவீன தொழில்நுட்பங்களை பயன்படுத்த ஆசிரியர்களுக்கு பயிற்சி"]
            },
            {
                id: 2,
                category: "சமூகம்",
                title: "சென்னையில் புதிய மெட்ரோ வழித்தடங்கள் திறப்பு",
                description: "மக்கள் பயன்பாட்டிற்காக புதிய 2 மெட்ரோ வழித்தடங்கள் வரும் வாரம் முதல் செயல்படத் தொடங்கும் என அறிவிப்பு வெளியாகி உள்ளது.",
                date: "மார்ச் 30, 2026",
                image: "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                points: ["5 லட்சம் பயணிகள் தினசரி பயனடைவார்கள்", "குறைந்த கட்டணத்தில் விரைவான பயணம்", "அனைத்து ரயில் நிலையங்களிலும் வைஃபை வசதி"]
            },
            {
                id: 3,
                category: "செய்திகள்",
                title: "விவசாயிகளுக்கு மானிய விலையில் புதிய டிராக்டர்கள்",
                description: "விவசாயத்துறையை மேம்படுத்தும் நோக்கில் தமிழக அரசு விவசாயிகளுக்கு 50% மானியத்தில் டிராக்டர்களை வழங்குகிறது.",
                date: "மார்ச் 29, 2026",
                image: "https://images.unsplash.com/photo-1592982537447-6f2648fbde5e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                points: ["சிறு மற்றும் குறு விவசாயிகளுக்கு முன்னுரிமை", "ஆன்லைன் மூலம் எளிதில் விண்ணப்பிக்கலாம்", "நவீன விவசாய உபகரணங்களும் வழங்கப்படும்"]
            },
            {
                id: 4,
                category: "விளையாட்டு",
                title: "உலகக் கோப்பை கிரிக்கெட்: இந்தியா அபார வெற்றி",
                description: "இறுதிப்போட்டியில் பரபரப்பான ஆட்டத்திற்குப் பிறகு ஆஸ்திரேலிய அணியை வீழ்த்தி இந்தியா கோப்பையை கைப்பற்றியது.",
                date: "மார்ச் 28, 2026",
                image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                points: ["விராட் கோலி சிறப்பான சதம்", "பந்துவீச்சில் பும்ரா 5 விக்கெட்டுகளை வீழ்த்தினார்", "ரசிகர்கள் நாடு முழுவதும் உற்சாகக் கொண்டாட்டம்"]
            }
        ]
    };
    saveDB(defaultDB);
    return defaultDB;
}

function saveDB(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
}

// --- CRUD Storage Proxies ---
// By using these proxies, all data is maintained in one standard JSON format in local storage
function getMarquees() { return getDB().marquees; }
function saveMarquees(data) { const db = getDB(); db.marquees = data; saveDB(db); }
function getHomeNews() { return getDB().homeNews; }
function saveHomeNews(data) { const db = getDB(); db.homeNews = data; saveDB(db); }

// --- Index Page Logic ---
function initIndexPage() {
    const marqueeContainer = document.getElementById('dynamic-marquee');
    if (marqueeContainer) {
        const marquees = getMarquees();
        if (marquees.length === 0) {
            marqueeContainer.innerHTML = `<span class="mr-12">இன்றைய முக்கிய செய்திகள் இல்லை.</span>`;
        } else {
            let html = '';
            marquees.forEach((text, i) => {
                const iconClass = i % 2 === 0 ? 'fas fa-circle text-[6px]' : 'fas fa-diamond text-[8px] text-[#ffc107]';
                html += `
                <span class="mr-12 inline-flex items-center whitespace-nowrap">
                    <i class="${iconClass} mr-2 align-middle"></i> ${text}
                </span>`;
            });
            marqueeContainer.innerHTML = html;
        }
    }
}

// Date functionality
function updateDateTime() {
    const dateElement = document.getElementById('current-date');
    const dayElement = document.getElementById('current-day');
    
    if (dateElement && dayElement) {
        const now = new Date();
        
        // Month names in Tamil
        const tamilMonths = [
            "ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", 
            "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"
        ];
        // Day names in Tamil
        const tamilDays = [
            "ஞாயிற்றுக்கிழமை", "திங்கட்கிழமை", "செவ்வாய்க்கிழமை", "புதன்கிழமை", 
            "வியாழக்கிழமை", "வெள்ளிக்கிழமை", "சனிக்கிழமை"
        ];
        // Day names in English
        const englishDays = [
            "Sunday", "Monday", "Tuesday", "Wednesday", 
            "Thursday", "Friday", "Saturday"
        ];
        
        const month = tamilMonths[now.getMonth()];
        const date = now.getDate();
        const year = now.getFullYear();
        
        const tamilDay = tamilDays[now.getDay()];
        const englishDay = englishDays[now.getDay()];
        
        dateElement.textContent = `${month} ${date}, ${year}`;
        dayElement.textContent = `${tamilDay} | ${englishDay}`;
    }
}

// --- News Grid Logic ---
let currentCategoryFilter = 'முகப்பு';

window.filterNews = function(category, element) {
    if (element) {
        // Reset all tabs
        const links = document.querySelectorAll('#nav-tabs .nav-link');
        links.forEach(link => {
            link.className = 'nav-link block px-4 py-3 xl:px-5 xl:py-4 hover:text-white transition-colors';
            const border = link.querySelector('.nav-active-border');
            if (border) border.remove();
        });
        
        // Highlight currently active tab
        element.className = 'nav-link block px-4 py-3 xl:px-5 xl:py-4 text-[#d4ac1d]';
        element.innerHTML += '<span class="nav-active-border absolute bottom-0 left-0 w-full h-[3px] bg-[#d4ac1d]"></span>';
    }
    
    currentCategoryFilter = category;
    initNewsGrid();
};

function initNewsGrid() {
    const grid = document.getElementById('news-grid');
    if (!grid) return;
    
    let newsData = getHomeNews();
    
    // Filter logic based on the active tab (Home tab usually shows all, but according to prompt let's filter)
    if (currentCategoryFilter !== 'முகப்பு') {
        newsData = newsData.filter(news => news.category === currentCategoryFilter);
    }
    
    let html = '';
    
    if (newsData.length === 0) {
        html = '<div class="col-span-full py-10 text-center text-gray-500 font-medium border-2 border-dashed border-gray-300 rounded-lg"><i class="far fa-newspaper text-3xl mb-3 mt-4 text-gray-400 block"></i>இந்த பிரிவில் செய்திகள் ஏதுமில்லை.</div>';
    } else {
        newsData.forEach(news => {
        html += `
        <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col group max-h-[420px]" onclick="openNewsModal(${news.id})">
            <div class="h-48 overflow-hidden relative shrink-0">
                <img src="${news.image}" alt="${news.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="absolute top-3 right-3 bg-[#b31b2c] text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                    ${news.category || 'புதிய செய்தி'}
                </div>
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <p class="text-xs text-gray-500 mb-2 flex items-center gap-1"><i class="far fa-calendar-alt"></i> ${news.date}</p>
                <h3 class="text-lg font-bold text-gray-800 mb-2 line-clamp-2 leading-tight group-hover:text-[#b31b2c] transition-colors">${news.title}</h3>
                <p class="text-sm text-gray-600 line-clamp-3 mb-4 flex-1">${news.description}</p>
                <div class="text-[#b31b2c] text-sm font-semibold flex items-center gap-1 mt-auto">
                    மேலும் படிக்க <i class="fas fa-chevron-right text-[10px] mt-0.5"></i>
                </div>
            </div>
        </div>
        `;
        });
    }
    
    grid.innerHTML = html;
}

window.openNewsModal = function(id) {
    const newsData = getHomeNews();
    const news = newsData.find(n => n.id == id);
    if (!news) return;
    
    document.getElementById('modal-title').textContent = news.title;
    document.getElementById('modal-date').textContent = news.date;
    document.getElementById('modal-description').textContent = news.description;
    document.getElementById('modal-image').src = news.image;
    
    const pointsUl = document.getElementById('modal-points');
    pointsUl.innerHTML = '';
    news.points.forEach(pt => {
        pointsUl.innerHTML += `<li>${pt}</li>`;
    });
    
    const modal = document.getElementById('news-modal');
    modal.classList.remove('hidden');
    // small delay to allow display flex to apply before opacity translation
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
}

window.closeNewsModal = function() {
    const modal = document.getElementById('news-modal');
    modal.classList.add('opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300); // Wait for transition to finish
}

// --- Admin Page Logic ---
let editIndex = -1;

function initAdminPage() {
    const form = document.getElementById('marquee-form');
    if (!form) return; // Not admin page
    
    renderAdminTable();
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = document.getElementById('marquee-input');
        const text = input.value.trim();
        if (!text) return;
        
        const marquees = getMarquees();
        
        if (editIndex > -1) {
            marquees[editIndex] = text;
            editIndex = -1; // reset
            document.getElementById('submit-btn').innerText = 'Add News';
        } else {
            marquees.push(text);
        }
        
        saveMarquees(marquees);
        input.value = '';
        renderAdminTable();
        
        // Alert to show it's saved
        alert('Marquee news successfully saved!');
    });
}

function renderAdminTable() {
    const marquees = getMarquees();
    const tbody = document.getElementById('marquee-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    marquees.forEach((text, index) => {
        const tr = document.createElement('tr');
        tr.className = 'border-b hover:bg-gray-50';
        tr.innerHTML = `
            <td class="py-3 px-4 text-sm text-gray-800">${index + 1}</td>
            <td class="py-3 px-4 text-sm text-gray-800 max-w-md truncate whitespace-nowrap overflow-hidden">${text}</td>
            <td class="py-3 px-4 text-sm font-medium">
                <button onclick="editMarquee(${index})" class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
                <button onclick="deleteMarquee(${index})" class="text-red-600 hover:text-red-900">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Attach these to window so inline onclick handlers in HTML work
window.editMarquee = function(index) {
    const marquees = getMarquees();
    document.getElementById('marquee-input').value = marquees[index];
    editIndex = index;
    document.getElementById('submit-btn').innerText = 'Update News';
    document.getElementById('marquee-input').focus();
}

window.deleteMarquee = function(index) {
    if (confirm('Are you sure you want to delete this news item?')) {
        const marquees = getMarquees();
        marquees.splice(index, 1);
        saveMarquees(marquees);
        
        // Reset form if currently editing the deleted item
        if (editIndex === index) {
            editIndex = -1;
            document.getElementById('marquee-input').value = '';
            document.getElementById('submit-btn').innerText = 'Add News';
        } else if (editIndex > index) {
            // Adjust edit index if deleting an item before the edited item
            editIndex--;
        }
        
        renderAdminTable();
    }
}

// --- Admin UI Toggle & Home Master Logic ---
let homeEditId = null;

window.showSection = function(sectionId) {
    // Hide all
    let marqueeSec = document.getElementById('section-marquee');
    let homeSec = document.getElementById('section-homemaster');
    if (marqueeSec) marqueeSec.classList.add('hidden');
    if (homeSec) homeSec.classList.add('hidden');

    // Reset nav
    let navMar = document.getElementById('nav-marquee');
    let navHom = document.getElementById('nav-homemaster');
    if(navMar) navMar.className = 'flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all';
    if(navHom) navHom.className = 'flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all';
    
    // Show target
    let targetSec = document.getElementById('section-' + sectionId);
    let targetNav = document.getElementById('nav-' + sectionId);
    if(targetSec) targetSec.classList.remove('hidden');
    if(targetNav) targetNav.className = 'flex items-center gap-3 px-4 py-3 bg-[#b31b2c] text-white rounded-lg shadow-md transition-all';
    
    // Header text
    const headerTitle = document.getElementById('admin-header-title');
    if(headerTitle) {
        if(sectionId === 'marquee') headerTitle.innerText = 'முக்கிய செய்திகள் (Marquee Management)';
        else headerTitle.innerText = 'முகப்பு செய்திகள் (Home Master Management)';
    }
}

function initHomeAdmin() {
    const form = document.getElementById('home-form');
    if (!form) return;
    
    renderHomeTable();
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const cat = document.getElementById('home-cat').value;
        const date = document.getElementById('home-date').value;
        const title = document.getElementById('home-title').value;
        const desc = document.getElementById('home-desc').value;
        const pointsSplit = document.getElementById('home-points').value.split('\n').filter(p => p.trim() !== '');
        
        const fileInput = document.getElementById('home-image');
        const existingImage = document.getElementById('home-existing-image').value;
        
        // If file selected, read as base64, else use existing
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const reader = new FileReader();
            reader.onload = function(event) {
                saveHomeArticle(cat, date, title, desc, pointsSplit, event.target.result);
            };
            reader.readAsDataURL(file);
        } else {
            // Must have existing image if editing without upload, or fallback to placeholder
            const fallbackImg = existingImage || "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80";
            saveHomeArticle(cat, date, title, desc, pointsSplit, fallbackImg);
        }
    });
}

function saveHomeArticle(category, date, title, description, points, image) {
    const newsData = getHomeNews();
    
    if (homeEditId) {
        const idx = newsData.findIndex(n => n.id === homeEditId);
        if(idx > -1) {
            newsData[idx] = { id: homeEditId, category, date, title, description, points, image };
        }
        homeEditId = null;
        document.getElementById('home-submit-btn').innerText = 'Add Article';
    } else {
        newsData.push({
            id: Date.now(),
            category, date, title, description, points, image
        });
    }
    
    saveHomeNews(newsData);
    document.getElementById('home-form').reset();
    document.getElementById('home-existing-image').value = '';
    renderHomeTable();
    alert('Home Article successfully saved!');
}

function renderHomeTable() {
    const newsData = getHomeNews();
    const tbody = document.getElementById('home-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    newsData.forEach((news) => {
        const tr = document.createElement('tr');
        tr.className = 'border-b hover:bg-gray-50';
        tr.innerHTML = `
            <td class="py-3 px-4">
                <div class="w-12 h-12 rounded bg-gray-200 overflow-hidden flex-shrink-0">
                    <img src="${news.image}" class="w-full h-full object-cover" />
                </div>
            </td>
            <td class="py-3 px-4">
                <p class="text-sm font-bold text-gray-800 line-clamp-1">${news.title}</p>
                <p class="text-xs text-gray-500">${news.date}</p>
            </td>
            <td class="py-3 px-4 text-sm font-semibold text-[#b31b2c]">${news.category || '-'}</td>
            <td class="py-3 px-4 text-sm font-medium text-center">
                <button onclick="editHomeNews(${news.id})" class="text-blue-600 hover:text-blue-900 mr-3"><i class="fas fa-edit"></i></button>
                <button onclick="deleteHomeNews(${news.id})" class="text-red-600 hover:text-red-900"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.editHomeNews = function(id) {
    const newsData = getHomeNews();
    const news = newsData.find(n => n.id === id);
    if(!news) return;
    
    document.getElementById('home-cat').value = news.category || '';
    document.getElementById('home-date').value = news.date || '';
    document.getElementById('home-title').value = news.title || '';
    document.getElementById('home-desc').value = news.description || '';
    document.getElementById('home-points').value = (news.points || []).join('\n');
    document.getElementById('home-existing-image').value = news.image || '';
    
    homeEditId = id;
    document.getElementById('home-submit-btn').innerText = 'Update Article';
    document.getElementById('home-cat').focus();
}

window.deleteHomeNews = function(id) {
    if (confirm('Are you sure you want to delete this article?')) {
        let newsData = getHomeNews();
        newsData = newsData.filter(n => n.id !== id);
        saveHomeNews(newsData);
        
        if (homeEditId === id) {
            homeEditId = null;
            document.getElementById('home-form').reset();
            document.getElementById('home-existing-image').value = '';
            document.getElementById('home-submit-btn').innerText = 'Add Article';
        }
        
        renderHomeTable();
    }
}

// --- App Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    updateDateTime();
    initIndexPage();
    initNewsGrid();
    initAdminPage();
    initHomeAdmin();
});
