/**
 * GramPulse - Application Logic
 */

const app = {
    state: {
        currentView: 'dashboard',
        language: 'EN', // EN, HI, TA
        isListening: false
    },

    init: () => {
        app.updateDate();
        app.renderWeather(); // Render Dashboard Weather
        app.renderFullWeather(); // Render Weather Page
        app.renderCrops();
        app.renderWater();
        app.renderSchemes();
        app.setupEventListeners();
    },

    setupEventListeners: () => {
        // Mic Button
        const micBtn = document.getElementById('mic-btn');
        micBtn.addEventListener('click', app.toggleListening);

        // Language Switch
        const langBtns = document.querySelectorAll('.lang-switch button');
        langBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                langBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                app.setLanguage(e.target.innerText);
            });
        });

        document.getElementById('soil-filter').addEventListener('change', app.renderCrops);
    },

    updateDate: () => {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('date-display').innerText = now.toLocaleDateString('en-IN', options);
    },

    renderWeather: () => {
        const w = GRAM_DATA.weather.current;
        document.querySelector('.weather-summary .temp').innerText = w.temp;
        document.querySelector('.weather-summary .condition').innerText = w.condition;
        document.querySelector('.weather-summary .weather-icon').innerText = w.icon;
    },

    renderFullWeather: () => {
        const w = GRAM_DATA.weather.current;
        const container = document.getElementById('weather-content');
        if (!container) return;

        let html = `
            <div class="weather-card-large">
                <div class="main-info">
                    <span class="material-icons-round big-icon">${w.icon}</span>
                    <div class="temps">
                        <span class="curr-temp">${w.temp}</span>
                        <span class="curr-cond">${w.condition}</span>
                    </div>
                </div>
                <div class="details-grid">
                    <div class="detail-item">
                        <span class="material-icons-round">water_drop</span>
                        <span>Humidity ${w.humidity}</span>
                    </div>
                    <div class="detail-item">
                        <span class="material-icons-round">air</span>
                        <span>Wind ${w.wind}</span>
                    </div>
                </div>
                <div class="advice-box">
                    <span class="material-icons-round">tips_and_updates</span>
                    <p>${w.advice}</p>
                </div>
            </div>
            <h3>Forecast</h3>
            <div class="forecast-list">
        `;

        GRAM_DATA.weather.forecast.forEach(f => {
            html += `
                <div class="forecast-item">
                    <span>${f.day}</span>
                    <span class="material-icons-round">${f.icon}</span>
                    <span>${f.temp}</span>
                </div>
            `;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    renderCrops: () => {
        const container = document.getElementById('crop-content');
        if (!container) return;

        const selectedSoil = document.getElementById('soil-filter').value.toLowerCase();
        const matchingCrops = GRAM_DATA.crops.filter(crop =>
            selectedSoil === 'all' || crop.soil.toLowerCase() === selectedSoil
        );
        if (matchingCrops.length === 0) {
            container.innerHTML = '<p class="empty-filter">No sample crops match this soil type.</p>';
            return;
        }

        let html = '<div class="card-list">';
        matchingCrops.forEach(crop => {
            html += `
                <div class="data-card">
                    <div class="card-icon">${crop.image}</div>
                    <div class="card-info">
                        <h3>${crop.name}</h3>
                        <p>Soil: ${crop.soil} • Water: ${crop.water}</p>
                        <p class="small-text">${crop.advice}</p>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    },

    renderWater: () => {
        const container = document.getElementById('water-content');
        if (!container) return;

        let html = '<div class="water-tips-list">';
        GRAM_DATA.water_tips.forEach(tip => {
            html += `
                <div class="tip-card">
                    <div class="tip-header">
                        <span class="material-icons-round">water_drop</span>
                        <h3>${tip.title}</h3>
                    </div>
                    <p>${tip.detail}</p>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    },

    renderSchemes: () => {
        const container = document.getElementById('schemes-content');
        if (!container) return;

        let html = '<div class="scheme-list">';
        GRAM_DATA.schemes.forEach(s => {
            html += `
                <div class="data-card">
                    <div class="card-icon material-icons-round theme-color">${s.icon}</div>
                    <div class="card-info">
                        <h3>${s.name}</h3>
                        <p class="benefit">${s.benefit}</p>
                        <p class="eligibility">For: ${s.eligibility}</p>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    },

    navigateTo: (viewId) => {
        // Hide all views
        document.querySelectorAll('main > section').forEach(el => {
            el.classList.remove('active-view');
            el.classList.add('hidden-view');
        });

        // Show target view
        const target = document.getElementById(viewId);
        if (target) {
            target.classList.remove('hidden-view');
            target.classList.add('active-view');
        }

        // Update Nav
        document.querySelectorAll('.bottom-nav .nav-item').forEach(el => {
            el.classList.remove('active');
        });

        // Find nav item by partial matching onclick attribute or data attribute if we added one
        const navItems = document.querySelectorAll('.bottom-nav .nav-item');
        navItems.forEach(el => {
            if (el.getAttribute('onclick').includes(viewId)) {
                el.classList.add('active');
            }
        });

        app.state.currentView = viewId;
    },

    toggleListening: () => {
        const btn = document.getElementById('mic-btn');
        const icon = btn.querySelector('.material-icons-round');

        app.state.isListening = !app.state.isListening;

        if (app.state.isListening) {
            btn.classList.add('listening');
            icon.innerText = 'stop';
            // Simulate listening delay then "hear" something
            setTimeout(() => {
                app.simulateUserQuery();
            }, 2000);
        } else {
            btn.classList.remove('listening');
            icon.innerText = 'mic';
        }
    },

    simulateUserQuery: () => {
        const demoQueries = [
            "What crops for black soil?",
            "Will it rain tomorrow?",
            "How to save water?",
            "Explain PM Kisan scheme."
        ];
        // Cycle casually or random
        const randomQuery = demoQueries[Math.floor(Math.random() * demoQueries.length)];

        app.addMessage(randomQuery, 'user');
        app.toggleListening(); // Stop listening UI

        // Simulate thinking time
        setTimeout(() => {
            app.processQuery(randomQuery);
        }, 1000);
    },

    addMessage: (text, type) => {
        const history = document.getElementById('chat-history');
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${type}-message`;
        msgDiv.innerText = text;
        history.appendChild(msgDiv);
        history.scrollTop = history.scrollHeight;
    },

    processQuery: (query) => {
        const lowerQ = query.toLowerCase();
        let response = "";

        // Simple Keyword Intent Detection
        if (lowerQ.includes('rain') || lowerQ.includes('weather') || lowerQ.includes('cloud')) {
            response = "Tomorrow will be sunny, 33°C. No rain expected for 3 days.";
            app.navigateTo('weather');
        } else if (lowerQ.includes('crop') || lowerQ.includes('soil') || lowerQ.includes('grow')) {
            if (lowerQ.includes('black')) {
                response = "For Black soil, Cotton is excellent. It needs medium water.";
            } else {
                response = "Wheat is good for this season. Ensure Loamy soil.";
            }
            app.navigateTo('crops');
        } else if (lowerQ.includes('water') || lowerQ.includes('save') || lowerQ.includes('irrigation')) {
            response = "To save water, try Drip Irrigation. It delivers water directly to roots.";
            app.navigateTo('water');
        } else if (lowerQ.includes('scheme') || lowerQ.includes('kisan')) {
            response = "PM-Kisan gives ₹6,000/year to landholding farmers. Apply at CSC.";
            app.navigateTo('schemes');
        } else {
            response = "I can help with Weather, Crops, Water, or Schemes.";
        }

        app.addMessage(response, 'bot');
    },

    setLanguage: (lang) => {
        app.state.language = lang;
        console.log("Language switched to:", lang);
        app.addMessage(`Language switched (Simulation)`, 'bot');
    }
};

// Start App
window.addEventListener('DOMContentLoaded', app.init);

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker Registered'))
            .catch(err => console.log('Service Worker Error:', err));
    });
}
