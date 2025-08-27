// User management and data storage
class UserManager {
    constructor() {
        this.usersKey = 'gameRecommendationUsers';
        this.currentUserKey = 'currentGameRecommendationUser';
        this.init();
    }
    
    init() {
        // Initialize users in localStorage if not exists
        if (!localStorage.getItem(this.usersKey)) {
            localStorage.setItem(this.usersKey, JSON.stringify({}));
        }
    }
    
    getUsers() {
        return JSON.parse(localStorage.getItem(this.usersKey) || '{}');
    }
    
    saveUsers(users) {
        localStorage.setItem(this.usersKey, JSON.stringify(users));
    }
    
    usernameExists(username) {
        const users = this.getUsers();
        return username in users;
    }
    
    registerUser(username, password, categories = []) {
        if (this.usernameExists(username)) {
            return { success: false, message: 'Username already exists' };
        }
        
        const users = this.getUsers();
        users[username] = { password, categories };
        this.saveUsers(users);
        
        return { success: true, message: 'User registered successfully' };
    }
    
    loginUser(username, password) {
        const users = this.getUsers();
        
        if (!this.usernameExists(username)) {
            return { success: false, message: 'User does not exist' };
        }
        
        if (users[username].password !== password) {
            return { success: false, message: 'Incorrect password' };
        }
        
        // Store current user in localStorage
        localStorage.setItem(this.currentUserKey, username);
        
        return { 
            success: true, 
            message: 'Login successful',
            hasPreferences: users[username].categories.length > 0
        };
    }
    
    getCurrentUser() {
        const username = localStorage.getItem(this.currentUserKey);
        if (!username) return null;
        
        const users = this.getUsers();
        return { username, ...users[username] };
    }
    
    logoutUser() {
        localStorage.removeItem(this.currentUserKey);
    }
    
    updateUserCategories(username, categories) {
        const users = this.getUsers();
        
        if (!this.usernameExists(username)) {
            return { success: false, message: 'User does not exist' };
        }
        
        users[username].categories = categories;
        this.saveUsers(users);
        
        return { success: true, message: 'Preferences updated successfully' };
    }
}

// Game data - in a real application, this would come from a database
const gameData = [
    {
        id: 1,
        title: "Epic Adventure",
        description: "Embark on a journey through mystical lands and ancient ruins.",
        image: "https://via.placeholder.com/300x180?text=Epic+Adventure",
        downloads: 1250000,
        thumbsUp: 85,
        thumbsDown: 15,
        tags: ["adventure", "rpg", "fantasy"],
        price: 29.99
    },
    {
        id: 2,
        title: "Space Warriors",
        description: "Battle alien invaders in this fast-paced FPS game.",
        image: "https://via.placeholder.com/300x180?text=Space+Warriors",
        downloads: 980000,
        thumbsUp: 78,
        thumbsDown: 22,
        tags: ["fps", "action", "sci-fi"],
        price: 19.99
    },
    {
        id: 3,
        title: "Soccer Championship",
        description: "Experience the thrill of professional soccer with realistic physics.",
        image: "https://via.placeholder.com/300x180?text=Soccer+Championship",
        downloads: 750000,
        thumbsUp: 82,
        thumbsDown: 18,
        tags: ["sports", "simulation"],
        price: 39.99
    },
    {
        id: 4,
        title: "Racing Extreme",
        description: "High-speed racing with stunning graphics and realistic car models.",
        image: "https://via.placeholder.com/300x180?text=Racing+Extreme",
        downloads: 1100000,
        thumbsUp: 91,
        thumbsDown: 9,
        tags: ["racing", "action"],
        price: 24.99
    },
    {
        id: 5,
        title: "Strategy Empire",
        description: "Build your empire and conquer opponents in this strategic masterpiece.",
        image: "https://via.placeholder.com/300x180?text=Strategy+Empire",
        downloads: 620000,
        thumbsUp: 89,
        thumbsDown: 11,
        tags: ["strategy", "simulation"],
        price: 34.99
    },
    {
        id: 6,
        title: "Puzzle Quest",
        description: "Challenge your mind with hundreds of intricate puzzles.",
        image: "https://via.placeholder.com/300x180?text=Puzzle+Quest",
        downloads: 890000,
        thumbsUp: 94,
        thumbsDown: 6,
        tags: ["puzzle", "adventure"],
        price: 9.99
    },
    {
        id: 7,
        title: "Zombie Survival",
        description: "Survive the zombie apocalypse in this thrilling action game.",
        image: "https://via.placeholder.com/300x180?text=Zombie+Survival",
        downloads: 1350000,
        thumbsUp: 87,
        thumbsDown: 13,
        tags: ["action", "horror", "fps"],
        price: 29.99
    },
    {
        id: 8,
        title: "Farm Simulator",
        description: "Build and manage your own farm in this relaxing simulation game.",
        image: "https://via.placeholder.com/300x180?text=Farm+Simulator",
        downloads: 720000,
        thumbsUp: 90,
        thumbsDown: 10,
        tags: ["simulation", "casual"],
        price: 14.99
    },
    {
        id: 9,
        title: "Free Runner",
        description: "Parkour through urban environments in this free-to-play game.",
        image: "https://via.placeholder.com/300x180?text=Free+Runner",
        downloads: 1850000,
        thumbsUp: 80,
        thumbsDown: 20,
        tags: ["action", "sports"],
        price: 0
    }
];

// Initialize user manager
const userManager = new UserManager();

// DOM Content Loaded event
document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on and initialize accordingly
    const path = window.location.pathname;
    const page = path.split('/').pop();
    
    if (page === 'login.html' || page === '' || page === 'index.html') {
        initLoginPage();
    } else if (page === 'form.html') {
        initFormPage();
    } else if (page === 'dashboard.html') {
        initDashboardPage();
    }
});

// Login Page Initialization
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginToggle = document.getElementById('loginToggle');
    const signupToggle = document.getElementById('signupToggle');
    const authMessage = document.getElementById('authMessage');
    
    // Form toggle functionality
    loginToggle.addEventListener('click', () => {
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        authMessage.style.display = 'none';
    });
    
    signupToggle.addEventListener('click', () => {
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        authMessage.style.display = 'none';
    });
    
    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        const result = userManager.loginUser(username, password);
        
        if (result.success) {
            if (result.hasPreferences) {
                window.location.href = 'dashboard.html';
            } else {
                window.location.href = 'form.html';
            }
        } else {
            showAuthMessage(result.message, 'error');
        }
    });
    
    // Signup form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('signupUsername').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validate passwords match
        if (password !== confirmPassword) {
            showAuthMessage('Passwords do not match', 'error');
            return;
        }
        
        const result = userManager.registerUser(username, password);
        
        if (result.success) {
            showAuthMessage('Account created successfully. You can now log in.', 'success');
            // Switch to login form
            loginToggle.click();
        } else {
            showAuthMessage(result.message, 'error');
        }
    });
    
    function showAuthMessage(message, type) {
        authMessage.textContent = message;
        authMessage.className = `message ${type}`;
    }
}

// Form Page Initialization
function initFormPage() {
    const currentUser = userManager.getCurrentUser();
    
    // Redirect to login if no user is logged in
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    const checkboxes = document.querySelectorAll('input[name="category"]');
    const selectedCount = document.getElementById('selectedCount');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('preferenceForm');
    
    // Update selected count
    function updateSelectedCount() {
        const selected = document.querySelectorAll('input[name="category"]:checked').length;
        selectedCount.textContent = selected;
        submitBtn.disabled = selected === 0 || selected > 3;
    }
    
    // Add event listeners to checkboxes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const selected = document.querySelectorAll('input[name="category"]:checked').length;
            
            // Limit to 3 selections
            if (selected > 3) {
                this.checked = false;
            }
            
            updateSelectedCount();
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
            .map(checkbox => checkbox.value);
        
        // Update user preferences
        userManager.updateUserCategories(currentUser.username, selectedCategories);
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    });
}

// Dashboard Page Initialization
function initDashboardPage() {
    const currentUser = userManager.getCurrentUser();
    
    // Redirect to login if no user is logged in
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display username
    document.getElementById('usernameDisplay').textContent = currentUser.username;
    
    // Logout functionality
    document.getElementById('logoutBtn').addEventListener('click', function() {
        userManager.logoutUser();
        window.location.href = 'login.html';
    });
    
    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Load games
    loadRecommendedGames(currentUser.categories);
    loadPopularGames();
}

function loadRecommendedGames(userCategories) {
    const container = document.getElementById('recommendedGames');
    container.innerHTML = '';
    
    // Filter games based on user preferences
    let recommendedGames = gameData.filter(game => 
        game.tags.some(tag => userCategories.includes(tag))
    );
    
    // If no recommendations based on preferences, show some popular games
    if (recommendedGames.length === 0) {
        recommendedGames = gameData.sort((a, b) => b.downloads - a.downloads).slice(0, 3);
    }
    
    // Display games
    recommendedGames.forEach(game => {
        container.appendChild(createGameCard(game));
    });
}

function loadPopularGames() {
    const container = document.getElementById('popularGames');
    container.innerHTML = '';
    
    // Get most downloaded games
    const popularGames = gameData.sort((a, b) => b.downloads - a.downloads).slice(0, 6);
    
    // Display games
    popularGames.forEach(game => {
        container.appendChild(createGameCard(game));
    });
}

function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    
    card.innerHTML = `
        <div class="game-image" style="background-image: url('${game.image}')"></div>
        <div class="game-info">
            <h3 class="game-title">${game.title}</h3>
            <p class="game-description">${game.description}</p>
            <div class="game-stats">
                <span class="game-downloads">${formatDownloads(game.downloads)} downloads</span>
                <div class="game-rating">
                    <span class="thumbs-up">${game.thumbsUp}% 👍</span>
                    <span class="thumbs-down">${game.thumbsDown}% 👎</span>
                </div>
            </div>
            <div class="game-tags">
                ${game.tags.map(tag => `<span class="game-tag">${tag}</span>`).join('')}
            </div>
            <div class="game-price ${game.price === 0 ? 'free' : ''}">
                ${game.price === 0 ? 'Free to Play' : `$${game.price.toFixed(2)}`}
            </div>
        </div>
    `;
    
    return card;
}

function formatDownloads(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num;
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) return;
    
    // Filter games based on search term
    const filteredGames = gameData.filter(game => 
        game.title.toLowerCase().includes(searchTerm) || 
        game.description.toLowerCase().includes(searchTerm) ||
        game.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    // Clear current games and display search results
    const recommendedContainer = document.getElementById('recommendedGames');
    const popularContainer = document.getElementById('popularGames');
    
    recommendedContainer.innerHTML = '';
    popularContainer.innerHTML = '<h2>Search Results</h2>';
    
    if (filteredGames.length === 0) {
        popularContainer.innerHTML += '<p>No games found matching your search.</p>';
    } else {
        filteredGames.forEach(game => {
            popularContainer.appendChild(createGameCard(game));
        });
    }
}