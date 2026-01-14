// News data for dynamic content
const newsData = [
    {
        category: "Politik",
        title: "Aktuelle Entwicklungen in der Politik",
        time: "Vor 2 Stunden",
        color: "#0066CC",
        image: "https://via.placeholder.com/300x200/0066CC/FFFFFF?text=Nachrichten+1"
    },
    {
        category: "Wirtschaft",
        title: "Wirtschaftsnachrichten des Tages",
        time: "Vor 4 Stunden",
        color: "#CC0000",
        image: "https://via.placeholder.com/300x200/CC0000/FFFFFF?text=Nachrichten+2"
    },
    {
        category: "Umwelt",
        title: "Klimaschutz im Fokus",
        time: "Vor 5 Stunden",
        color: "#006633",
        image: "https://via.placeholder.com/300x200/006633/FFFFFF?text=Nachrichten+3"
    },
    {
        category: "Sport",
        title: "Sportliche Höhepunkte",
        time: "Vor 1 Stunde",
        color: "#FF6600",
        image: "https://via.placeholder.com/300x200/FF6600/FFFFFF?text=Nachrichten+4"
    },
    {
        category: "Kultur",
        title: "Kulturelle Veranstaltungen",
        time: "Vor 3 Stunden",
        color: "#9933CC",
        image: "https://via.placeholder.com/300x200/9933CC/FFFFFF?text=Nachrichten+5"
    },
    {
        category: "Technologie",
        title: "Neueste Tech-Trends",
        time: "Vor 6 Stunden",
        color: "#CC6600",
        image: "https://via.placeholder.com/300x200/CC6600/FFFFFF?text=Nachrichten+6"
    }
];

// Add click handlers to news cards
document.addEventListener('DOMContentLoaded', function() {
    const newsCards = document.querySelectorAll('.news-card');

    newsCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            const newsItem = newsData[index];
            if (newsItem) {
                showNewsDetail(newsItem);
            }
        });
    });

    // Add smooth scroll for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                smoothScroll(href);
            }
        });
    });

    // Add animation on scroll
    observeElements();
});

// Show news detail modal
function showNewsDetail(newsItem) {
    const modal = document.createElement('div');
    modal.className = 'news-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${newsItem.image}" alt="${newsItem.title}">
            <div class="modal-body">
                <span class="category" style="background-color: ${newsItem.color}">${newsItem.category}</span>
                <h2>${newsItem.title}</h2>
                <p class="news-time">${newsItem.time}</p>
                <p class="news-description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                    nisi ut aliquip ex ea commodo consequat.
                </p>
                <p class="news-full-text">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse
                    cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                    cupidatat non proident, sunt in culpa qui officia deserunt mollit
                    anim id est laborum. Sed ut perspiciatis unde omnis iste natus error
                    sit voluptatem accusantium doloremque laudantium.
                </p>
            </div>
        </div>
    `;

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .news-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: fadeIn 0.3s;
        }

        .modal-content {
            background: white;
            border-radius: 12px;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
            animation: slideUp 0.3s;
        }

        .modal-content img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 12px 12px 0 0;
        }

        .modal-body {
            padding: 2rem;
        }

        .modal-body h2 {
            font-size: 2rem;
            margin: 1rem 0;
            color: #333;
        }

        .news-description, .news-full-text {
            margin: 1rem 0;
            color: #555;
            line-height: 1.8;
        }

        .close-modal {
            position: absolute;
            top: 1rem;
            right: 1rem;
            font-size: 2rem;
            color: white;
            cursor: pointer;
            background: rgba(0, 0, 0, 0.5);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s;
        }

        .close-modal:hover {
            background: rgba(0, 0, 0, 0.8);
        }

        @keyframes slideUp {
            from {
                transform: translateY(50px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
    `;

    if (!document.querySelector('.modal-styles')) {
        style.className = 'modal-styles';
        document.head.appendChild(style);
    }

    document.body.appendChild(modal);

    // Close modal handlers
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', escHandler);
        }
    });
}

// Smooth scroll function
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Observe elements for animation on scroll
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    const cards = document.querySelectorAll('.news-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(card);
    });
}

// Update time stamps dynamically
setInterval(() => {
    const timeElements = document.querySelectorAll('.news-time');
    timeElements.forEach(element => {
        // This would be updated with real-time data in a production app
        element.textContent = element.textContent;
    });
}, 60000); // Update every minute

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});
