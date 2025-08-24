// Mum Health Progressive Web App
class MumHealthApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.data = this.loadData();
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        this.updateUI();
        this.checkInstallPrompt();
    }

    // Data Management
    loadData() {
        const defaultData = {
            water: 0,
            mood: null,
            bloodPressure: [],
            weight: [],
            symptoms: [],
            meals: {
                breakfast: [],
                lunch: [],
                dinner: []
            },
            exercise: [],
            lastUpdated: new Date().toISOString().split('T')[0]
        };

        const saved = localStorage.getItem('mumHealthData');
        if (saved) {
            const data = JSON.parse(saved);
            // Reset daily data if it's a new day
            const today = new Date().toISOString().split('T')[0];
            if (data.lastUpdated !== today) {
                data.water = 0;
                data.mood = null;
                data.symptoms = [];
                data.lastUpdated = today;
                this.saveData(data);
            }
            return data;
        }
        
        this.saveData(defaultData);
        return defaultData;
    }

    saveData(data = this.data) {
        localStorage.setItem('mumHealthData', JSON.stringify(data));
    }

    // Navigation
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const section = item.dataset.section;
                this.showSection(section);
            });
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('navigation');
        
        if (menuToggle && nav) {
            menuToggle.addEventListener('click', () => {
                nav.classList.toggle('open');
            });
        }
    }

    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeNavItem = document.querySelector(`[data-section="${sectionName}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        this.currentSection = sectionName;
        
        // Close mobile menu
        const nav = document.getElementById('navigation');
        if (nav) {
            nav.classList.remove('open');
        }
    }

    setupEventListeners() {
        // Quick action buttons
        window.logWater = () => this.logWater();
        window.logMood = () => this.showMoodSelector();
        window.startExercise = () => this.showSection('exercise');
        
        // Health functions
        window.logBloodPressure = () => this.logBloodPressure();
        window.logWeight = () => this.logWeight();
        window.toggleSymptom = (btn, symptom) => this.toggleSymptom(btn, symptom);
        
        // Nutrition functions
        window.logMeal = (mealType) => this.logMeal(mealType);
        
        // Exercise functions
        window.startWorkout = (type) => this.startWorkout(type);
        
        // Wellbeing functions
        window.setMood = (mood) => this.setMood(mood);
        window.startMeditation = (duration) => this.startMeditation(duration);
        window.startBreathing = () => this.startBreathing();
    }

    updateUI() {
        this.updateWaterDisplay();
        this.updateMoodDisplay();
        this.updateStatsDisplay();
        this.updateDailyAffirmation();
    }

    // Water tracking
    logWater() {
        this.data.water += 1;
        this.saveData();
        this.updateWaterDisplay();
        this.showNotification('Voda zaznamenána! 💧');
    }

    updateWaterDisplay() {
        const waterStat = document.querySelector('.stat-card .stat-value');
        if (waterStat) {
            waterStat.textContent = `${this.data.water}/8`;
        }
    }

    // Mood tracking
    showMoodSelector() {
        this.showSection('wellbeing');
    }

    setMood(mood) {
        this.data.mood = mood;
        this.saveData();
        this.updateMoodDisplay();
        
        // Update mood buttons
        document.querySelectorAll('.mood-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        event.target.classList.add('active');
        
        const moodEmojis = {
            great: '😄',
            good: '😊',
            ok: '😐',
            tired: '😴',
            stressed: '😰'
        };
        
        this.showNotification(`Nálada zaznamenána: ${moodEmojis[mood]}`);
    }

    updateMoodDisplay() {
        const moodEmojis = {
            great: '😄',
            good: '😊',
            ok: '😐',
            tired: '😴',
            stressed: '😰'
        };
        
        const moodStat = document.querySelectorAll('.stat-card .stat-value')[3];
        if (moodStat && this.data.mood) {
            moodStat.textContent = moodEmojis[this.data.mood];
        }
    }

    // Health tracking
    logBloodPressure() {
        const systolic = document.getElementById('systolic').value;
        const diastolic = document.getElementById('diastolic').value;
        
        if (systolic && diastolic) {
            const entry = {
                systolic: parseInt(systolic),
                diastolic: parseInt(diastolic),
                date: new Date().toISOString(),
                time: new Date().toLocaleTimeString()
            };
            
            this.data.bloodPressure.push(entry);
            this.saveData();
            
            document.getElementById('systolic').value = '';
            document.getElementById('diastolic').value = '';
            
            this.showNotification(`Tlak krve zaznamenán: ${systolic}/${diastolic}`);
        } else {
            this.showNotification('Prosím zadejte obě hodnoty tlaku krve', 'error');
        }
    }

    logWeight() {
        const weight = document.getElementById('weight').value;
        
        if (weight) {
            const entry = {
                weight: parseFloat(weight),
                date: new Date().toISOString(),
                time: new Date().toLocaleTimeString()
            };
            
            this.data.weight.push(entry);
            this.saveData();
            
            document.getElementById('weight').value = '';
            
            this.showNotification(`Váha zaznamenána: ${weight} kg`);
        } else {
            this.showNotification('Prosím zadejte váhu', 'error');
        }
    }

    toggleSymptom(btn, symptom) {
        const isActive = btn.classList.contains('active');
        
        if (isActive) {
            btn.classList.remove('active');
            this.data.symptoms = this.data.symptoms.filter(s => s !== symptom);
        } else {
            btn.classList.add('active');
            if (!this.data.symptoms.includes(symptom)) {
                this.data.symptoms.push(symptom);
            }
        }
        
        this.saveData();
    }

    // Nutrition tracking
    logMeal(mealType) {
        const input = document.getElementById(mealType);
        const meal = input.value.trim();
        
        if (meal) {
            const entry = {
                food: meal,
                time: new Date().toLocaleTimeString(),
                date: new Date().toISOString()
            };
            
            this.data.meals[mealType].push(entry);
            this.saveData();
            
            input.value = '';
            
            const mealNames = {
                breakfast: 'Snídaně',
                lunch: 'Oběd',
                dinner: 'Večeře'
            };
            
            this.showNotification(`${mealNames[mealType]} zaznamenána: ${meal}`);
        } else {
            this.showNotification('Prosím zadejte co jste snědla', 'error');
        }
    }

    // Exercise tracking
    startWorkout(type) {
        const workoutTypes = {
            prenatal: 'Prenatální jóga',
            walking: 'Procházka',
            stretching: 'Protažení',
            breathing: 'Dechová cvičení'
        };
        
        const workoutName = workoutTypes[type];
        this.showNotification(`Začínáte: ${workoutName}! 💪`);
        
        // Here you could integrate with workout timers, videos, etc.
        this.logExercise(workoutName);
    }

    logExercise(exerciseType, duration = 0) {
        const entry = {
            type: exerciseType,
            duration: duration,
            date: new Date().toISOString(),
            time: new Date().toLocaleTimeString()
        };
        
        this.data.exercise.push(entry);
        this.saveData();
    }

    // Meditation and relaxation
    startMeditation(duration) {
        this.showNotification(`Začínáte ${duration} minutovou meditaci 🧘‍♀️`);
        // Here you could implement a meditation timer
        this.startTimer(duration * 60, 'Meditace dokončena! 🌟');
    }

    startBreathing() {
        this.showNotification('Začínáte dechové cvičení 🌬️');
        // Here you could implement breathing exercise guide
    }

    startTimer(seconds, completionMessage) {
        // Simple timer implementation
        let remaining = seconds;
        const timer = setInterval(() => {
            remaining--;
            if (remaining <= 0) {
                clearInterval(timer);
                this.showNotification(completionMessage);
            }
        }, 1000);
    }

    // Stats display
    updateStatsDisplay() {
        // Update sleep (mock data for now)
        const sleepStat = document.querySelectorAll('.stat-card .stat-value')[1];
        if (sleepStat) {
            sleepStat.textContent = '7.5h';
        }
        
        // Update steps (mock data for now)
        const stepsStat = document.querySelectorAll('.stat-card .stat-value')[2];
        if (stepsStat) {
            stepsStat.textContent = '8,420';
        }
    }

    updateDailyAffirmation() {
        const affirmations = [
            "Jsem silná, jsem schopná a zasloužím si lásku a péči.",
            "Každý den se starám o sebe i o své blízké.",
            "Moje tělo je úžasné a dokáže neuvěřitelné věci.",
            "Jsem vděčná za vše, co mám.",
            "Dnes si najdu čas na odpočinek a radost.",
            "Jsem dobrá matka a dělám to nejlepší, co umím.",
            "Zasloužím si chvíle klidu a štěstí.",
            "Moje zdraví je prioritou a starám se o sebe."
        ];
        
        const today = new Date().getDay();
        const affirmation = affirmations[today];
        
        const affirmationCard = document.querySelector('.affirmation-card p');
        if (affirmationCard) {
            affirmationCard.textContent = `"${affirmation}"`;
        }
    }

    // Notifications
    showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '90px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: type === 'error' ? '#ff4757' : '#2ed573',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '0.5rem',
            zIndex: '10000',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            animation: 'slideDown 0.3s ease-out'
        });
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    // PWA Installation
    checkInstallPrompt() {
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            this.showInstallPrompt(deferredPrompt);
        });
        
        window.addEventListener('appinstalled', () => {
            this.showNotification('Aplikace byla úspěšně nainstalována! 🎉');
        });
    }

    showInstallPrompt(deferredPrompt) {
        const installPrompt = document.createElement('div');
        installPrompt.className = 'install-prompt show';
        installPrompt.innerHTML = `
            <div>
                <strong>Nainstalovat Mum Health?</strong>
                <br>Získejte rychlý přístup k aplikaci
            </div>
            <div>
                <button onclick="this.parentElement.parentElement.querySelector('.install-btn').click()">Nainstalovat</button>
                <button class="close-btn" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        const installBtn = document.createElement('button');
        installBtn.className = 'install-btn';
        installBtn.style.display = 'none';
        installBtn.onclick = () => {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                }
                deferredPrompt = null;
                installPrompt.remove();
            });
        };
        
        installPrompt.appendChild(installBtn);
        document.body.appendChild(installPrompt);
        
        // Auto-hide after 10 seconds
        setTimeout(() => {
            if (installPrompt.parentNode) {
                installPrompt.remove();
            }
        }, 10000);
    }
}

// Animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }
        to {
            transform: translateX(-50%) translateY(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mumHealthApp = new MumHealthApp();
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MumHealthApp;
}
