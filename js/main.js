// Orson.dk - Modern JavaScript

// Lightbox functionality
class Lightbox {
    constructor() {
        this.currentIndex = 0;
        this.images = [];
        this.init();
    }

    init() {
        // Create lightbox HTML
        const lightboxHTML = `
            <div class="lightbox" id="lightbox">
                <span class="lightbox-close" onclick="lightbox.close()">&times;</span>
                <span class="lightbox-nav lightbox-prev" onclick="lightbox.prev()">&#10094;</span>
                <span class="lightbox-nav lightbox-next" onclick="lightbox.next()">&#10095;</span>
                <div class="lightbox-content">
                    <img id="lightbox-img" src="" alt="">
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', lightboxHTML);

        // Add click handlers to gallery items
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.addEventListener('click', () => this.open(index));
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (document.getElementById('lightbox').classList.contains('active')) {
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.prev();
                if (e.key === 'ArrowRight') this.next();
            }
        });
    }

    open(index) {
        this.images = Array.from(document.querySelectorAll('.gallery-item img')).map(img => img.src.replace('/thumbs/', '/').replace('/th_', '/'));
        this.currentIndex = index;
        this.show();
        document.getElementById('lightbox').classList.add('active');
    }

    close() {
        document.getElementById('lightbox').classList.remove('active');
    }

    show() {
        document.getElementById('lightbox-img').src = this.images[this.currentIndex];
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.show();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.show();
    }
}

// Initialize lightbox when DOM is ready
let lightbox;
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.gallery-item')) {
        lightbox = new Lightbox();
    }
});

// Visit counter using localStorage (replaces cookie script)
function trackVisits() {
    const visits = parseInt(localStorage.getItem('orson-visits') || '0');
    const newVisits = visits + 1;
    localStorage.setItem('orson-visits', newVisits);
    
    const messageEl = document.getElementById('visit-message');
    if (messageEl) {
        if (visits === 0) {
            messageEl.innerHTML = 'Kan du ikke finde ud af hvordan du kommer videre? <br><b>Brug menuerne i toppen!</b>';
        } else {
            messageEl.innerHTML = 'Men nu har du jo været på sitet nogen gange, <br>så mon ikke du er ved at kende Orson rimelig godt?';
        }
    }
}

// Christmas calendar
function initCalendar() {
    const doors = document.querySelectorAll('.calendar-door');
    doors.forEach((door, index) => {
        const dayNum = index + 1;
        door.addEventListener('click', () => {
            const img = door.querySelector('img');
            const isOpen = img.src.includes('aaben');
            
            if (!isOpen) {
                img.src = img.src.replace('lukket', 'aaben');
                // Show the picture for this day
                const picWindow = window.open('', 'calendarPic', 'width=400,height=400');
                picWindow.document.write(`
                    <html>
                    <head><title>Låge ${dayNum}</title></head>
                    <body style="margin:0; text-align:center; background:#213139;">
                        <img src="pic${dayNum}.jpg" style="max-width:100%; height:auto;">
                    </body>
                    </html>
                `);
            }
        });
    });
}

// Dress-up game - drag and drop
class DressUpGame {
    constructor() {
        this.draggedElement = null;
        this.init();
    }

    init() {
        const items = document.querySelectorAll('.dress-up-item');
        items.forEach(item => {
            item.draggable = true;
            item.addEventListener('dragstart', (e) => this.dragStart(e));
        });

        const canvas = document.querySelector('.dress-up-canvas');
        if (canvas) {
            canvas.addEventListener('dragover', (e) => e.preventDefault());
            canvas.addEventListener('drop', (e) => this.drop(e));
        }
    }

    dragStart(e) {
        this.draggedElement = e.target;
        e.dataTransfer.effectAllowed = 'copy';
    }

    drop(e) {
        e.preventDefault();
        if (this.draggedElement) {
            const clone = this.draggedElement.cloneNode(true);
            clone.style.position = 'absolute';
            clone.style.left = e.offsetX + 'px';
            clone.style.top = e.offsetY + 'px';
            clone.style.cursor = 'move';
            
            // Make the dropped item draggable within canvas
            clone.addEventListener('mousedown', function(event) {
                const shiftX = event.clientX - clone.getBoundingClientRect().left;
                const shiftY = event.clientY - clone.getBoundingClientRect().top;

                function moveAt(pageX, pageY) {
                    clone.style.left = pageX - shiftX - e.target.getBoundingClientRect().left + 'px';
                    clone.style.top = pageY - shiftY - e.target.getBoundingClientRect().top + 'px';
                }

                function onMouseMove(event) {
                    moveAt(event.pageX, event.pageY);
                }

                document.addEventListener('mousemove', onMouseMove);

                clone.addEventListener('mouseup', function() {
                    document.removeEventListener('mousemove', onMouseMove);
                }, { once: true });
            });

            e.target.appendChild(clone);
        }
    }
}

// Form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function handleMailingListSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    
    if (!validateEmail(email)) {
        alert('Indtast venligst en gyldig email-adresse');
        return false;
    }
    
    // Show thank you message
    document.querySelector('.content-box').innerHTML = `
        <h1>Tak for din tilmelding!</h1>
        <p>Du er nu tilmeldt Orsons mailingliste og vil få besked når der sker noget nyt.</p>
        <p><a href="index.html">Tilbage til forsiden</a></p>
    `;
    
    return false;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Track visits on home page
    if (document.body.classList.contains('home-page')) {
        trackVisits();
    }
    
    // Initialize calendar if present
    if (document.querySelector('.calendar-grid')) {
        initCalendar();
    }
    
    // Initialize dress-up game if present
    if (document.querySelector('.dress-up-container')) {
        new DressUpGame();
    }
});
