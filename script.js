/* =============================================
   VALENTINE LANDING PAGE - JAVASCRIPT
   ============================================= */

// =============================================
// LOCATION DATA
// =============================================
const locations = [
    {
        id: 1,
        name: 'עגלת קפה שישו ☕',
        description: 'נפתח את הבוקר בנסיעה לאזור הכנרת, שם נלך לעגלת קפה וננשנש קצת דברים משמינים ביותר ונשתה קצת קפה, הבחירה של מה נאכל תלויה רק בך!',
        lat: 32.7481,
        lng: 35.4999,
        icon: '☕',
        images: ['images/coffee1.jpeg', 'images/coffee2.jpeg'],
        image: 'images/coffee1.jpeg',
        badge: 'תחנה ראשונה',
        instagram: 'https://www.instagram.com/meshekavnaim?igsh=MTg0cm41b2g4YjZt'
    },
    {
        id: 2,
        name: 'יקב רקנאטי 🍷',
        description: 'מהעגלת קפה נמשיך דרך הכנרת ונגיע ליישוב דלתון ונלך ליקב חמוד להתפנק בטעימות פרימיום ופלטת גבינות מול אחלה נופים.',
        lat: 33.0003,
        lng: 35.4634,
        icon: '🍷',
        images: ['images/winery1.jpeg', 'images/winery2.jpeg'],
        image: 'images/winery1.jpeg',
        badge: 'תחנה שנייה',
        instagram: 'https://www.instagram.com/recanatiwinery/'
    },
    {
        id: 3,
        name: 'הר מירון ⛰️',
        description: 'אחרי שנשתה קצת הרבה יין ונאכל גבינות אנחנו נסע הביתה אבל, לא נשכח לעצור בדרך בתצפית הר מירון לראות עוד קצת ירוק ולהנות מהצפון המוצלח יותר בפער מהמרכז.',
        lat: 32.9915,
        lng: 35.3985,
        icon: '⛰️',
        images: ['images/Meron1.jpg', 'images/meron2.jpg'],
        image: 'images/Meron1.jpg',
        badge: 'תחנה שלישית'
    },
    {
        id: 4,
        name: 'הבית שלנו 🏠',
        description: 'תחנה אחרונה להיום - הבית שלנו, נלך לארוחת שישי ונחזור להתכרבל ולהמון אהבה 😈',
        lat: 32.8085,
        lng: 34.9885,
        icon: '🏠',
        image: 'images/cuddle.jpg',
        badge: 'תחנה אחרונה 💕'
    }
];

// =============================================
// FLOATING HEARTS
// =============================================
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💖', '💗', '💝', '❤️', '🌹', '✨'];

    setInterval(() => {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 18 + 10) + 'px';
        heart.style.animationDuration = (Math.random() * 6 + 7) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 15000);
    }, 1200);
}

// =============================================
// STEP NAVIGATION
// =============================================
function showStep(stepNumber) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(s => {
        s.classList.remove('active');
        s.classList.remove('entering');
    });

    // Show target step
    const target = document.getElementById('step' + stepNumber);
    target.classList.add('active', 'entering');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Initialize map when reaching step 3
    if (stepNumber === 3) {
        setTimeout(() => initMap(), 300);
    }
}

// =============================================
// STEP 1: MEME BUTTONS
// =============================================
function initMemeButtons() {
    const buttons = document.querySelectorAll('.meme-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Flash effect on click
            btn.style.background = 'linear-gradient(135deg, rgba(255, 180, 50, 0.6), rgba(255, 200, 80, 0.8))';
            btn.style.transform = 'scale(1.1)';
            btn.style.boxShadow = '0 0 30px rgba(255, 200, 80, 0.5)';

            // Transition to step 2 after brief delay
            setTimeout(() => {
                showStep(2);
            }, 600);
        });
    });
}

// =============================================
// STEP 2: CONTINUE BUTTON
// =============================================
function initContinueButton() {
    const btn = document.getElementById('btnContinue');
    btn.addEventListener('click', () => {
        showStep(3);
    });
}

// =============================================
// STEP 3: INTERACTIVE MAP
// =============================================
let map = null;
let mapInitialized = false;

function initMap() {
    if (mapInitialized) return;
    mapInitialized = true;

    // Initialize map centered on northern Israel
    map = L.map('map', {
        center: [32.92, 35.50],
        zoom: 11,
        zoomControl: true,
        scrollWheelZoom: true,
        attributionControl: false
    });

    // Dark styled map tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
    }).addTo(map);

    // Add route line between locations
    const routeCoords = locations.map(loc => [loc.lat, loc.lng]);
    const routeLine = L.polyline(routeCoords, {
        color: '#ff6b9d',
        weight: 3,
        opacity: 0.5,
        dashArray: '12 8',
        className: 'route-path'
    }).addTo(map);

    // Add markers with delay for animation effect
    locations.forEach((loc, index) => {
        setTimeout(() => {
            addMarker(loc, index + 1);
        }, index * 500);
    });

    // Fit map to show all markers
    const group = L.featureGroup(routeCoords.map(c => L.marker(c)));
    map.fitBounds(group.getBounds().pad(0.3));
}

function addMarker(location, number) {
    // Create custom icon
    const iconHtml = `
        <div class="pin-marker">
            <span class="pin-icon">${location.icon}</span>
            <span class="pin-number">${number}</span>
        </div>
    `;

    const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-pin',
        iconSize: [50, 60],
        iconAnchor: [25, 55],
        popupAnchor: [0, -45]
    });

    const marker = L.marker([location.lat, location.lng], {
        icon: customIcon
    }).addTo(map);

    // Click to open modal
    marker.on('click', () => {
        openLocationModal(location);
    });
}

// =============================================
// LOCATION MODAL
// =============================================
function openLocationModal(location) {
    const modal = document.getElementById('locationModal');
    const image = document.getElementById('modalImage');
    const title = document.getElementById('modalTitle');
    const desc = document.getElementById('modalDescription');
    const badge = document.getElementById('modalBadge');
    const imageContainer = document.querySelector('.modal-image-container');

    title.textContent = location.name;
    desc.textContent = location.description;
    badge.textContent = location.badge;

    // Add Instagram link if available
    const existingLink = document.querySelector('.modal-instagram');
    if (existingLink) existingLink.remove();

    if (location.instagram) {
        const link = document.createElement('a');
        link.href = location.instagram;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'modal-instagram';
        link.innerHTML = '📸 לעמוד האינסטגרם';
        document.querySelector('.modal-text').appendChild(link);
    }

    // Check if location has multiple images
    const imagesToShow = location.images || [location.image];

    if (imagesToShow.length > 1) {
        // Multiple images - create mini carousel
        let currentImg = 0;
        imageContainer.innerHTML = `
            <img src="${imagesToShow[0]}" alt="${location.name}" class="modal-image" id="modalImage" style="display:block;">
            <div class="modal-step-badge" id="modalBadge">${location.badge}</div>
            <div class="modal-img-nav">
                ${imagesToShow.map((_, i) => `<span class="nav-dot ${i === 0 ? 'active' : ''}" data-idx="${i}"></span>`).join('')}
            </div>
        `;
        // Add click handlers for dots
        imageContainer.querySelectorAll('.nav-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                const idx = parseInt(e.target.dataset.idx);
                imageContainer.querySelector('.modal-image').src = imagesToShow[idx];
                imageContainer.querySelectorAll('.nav-dot').forEach(d => d.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    } else {
        // Single image
        const testImg = new Image();
        testImg.onload = () => {
            imageContainer.innerHTML = `
                <img src="${imagesToShow[0]}" alt="${location.name}" class="modal-image" style="display:block;">
                <div class="modal-step-badge" id="modalBadge">${location.badge}</div>
            `;
        };
        testImg.onerror = () => {
            imageContainer.innerHTML = `
                <div class="modal-image placeholder" style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a1028,#0f0a1a);font-size:80px;">
                    ${location.icon}
                </div>
                <div class="modal-step-badge" id="modalBadge">${location.badge}</div>
            `;
        };
        testImg.src = imagesToShow[0];
    }

    modal.classList.remove('hidden');
}

function closeLocationModal() {
    document.getElementById('locationModal').classList.add('hidden');
}

function initModal() {
    document.getElementById('modalClose').addEventListener('click', closeLocationModal);
    document.getElementById('modalBackdrop').addEventListener('click', closeLocationModal);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLocationModal();
    });
}

// =============================================
// INITIALIZE EVERYTHING
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initMemeButtons();
    initContinueButton();
    initModal();
});
