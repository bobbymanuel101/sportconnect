import './style.css'

// App State
let currentPage = 'home';
let currentUser = {
  id: 1,
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  location: 'New York, NY',
  avatar: 'https://via.placeholder.com/120x120',
  status: 'Ready to play!',
  stats: {
    eventsJoined: 45,
    friends: 128,
    following: 89
  }
};

// Weather data
let currentWeather = {
  temperature: 72,
  condition: 'sunny',
  icon: '☀️',
  description: 'Perfect for outdoor activities!'
};

// Friends data
let userFriends = [
  { id: 1, name: 'Mike Johnson', status: 'Playing basketball', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 12 },
  { id: 2, name: 'Sarah Chen', status: 'Going for a run', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 8 },
  { id: 3, name: 'Alex Rodriguez', status: 'Tennis practice', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 15 },
  { id: 4, name: 'Emma Wilson', status: 'Cycling adventure', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 6 }
];

let friendRequests = [
  { id: 5, name: 'Jessica Brown', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 3 },
  { id: 6, name: 'David Lee', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 7 }
];

let friendSuggestions = [
  { id: 7, name: 'Rachel Green', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 5, reason: 'Both play tennis' },
  { id: 8, name: 'Tom Wilson', avatar: 'https://via.placeholder.com/40x40', mutualFriends: 4, reason: 'Lives nearby' }
];

// Analytics data
let analyticsData = {
  eventsThisMonth: 23,
  averageRating: 4.8,
  attendanceRate: 89,
  newFriends: 12,
  weeklyActivity: [3, 5, 2, 7, 4, 8, 6],
  sportsPreferences: {
    football: 35,
    basketball: 25,
    tennis: 20,
    other: 20
  },
  goals: {
    monthlyEvents: { current: 23, target: 30 },
    socialGoal: { current: 12, target: 20 }
  }
};

// Sample Data
const sampleEvents = [
  {
    id: 1,
    title: 'Sunday Basketball Game',
    sport: 'basketball',
    date: '2025-08-24',
    time: '10:00 AM',
    location: 'Central Park Courts',
    skillLevel: 'intermediate',
    cost: 'Free',
    participants: 8,
    maxParticipants: 12,
    description: 'Friendly pickup basketball game. All skill levels welcome!',
    rating: 4.8,
    organizer: 'Mike Johnson',
    lat: 40.7829,
    lng: -73.9654,
    weather: 'sunny',
    reviews: [
      { id: 1, user: 'Sarah Chen', rating: 5, text: 'Great organization and fun game!', date: '2025-08-10', avatar: 'https://via.placeholder.com/32x32' },
      { id: 2, user: 'Alex Rodriguez', rating: 4, text: 'Good level of play, will join again.', date: '2025-08-05', avatar: 'https://via.placeholder.com/32x32' }
    ]
  },
  {
    id: 2,
    title: 'Morning Running Group',
    sport: 'running',
    date: '2025-08-25',
    time: '7:00 AM',
    location: 'Prospect Park',
    skillLevel: 'beginner',
    cost: 'Free',
    participants: 15,
    maxParticipants: 20,
    description: '5K morning run through beautiful Prospect Park. Great for beginners!',
    rating: 4.6,
    organizer: 'Sarah Chen',
    lat: 40.6602,
    lng: -73.9690,
    weather: 'cloudy',
    reviews: [
      { id: 3, user: 'Mike Johnson', rating: 5, text: 'Perfect pace for beginners. Very welcoming group!', date: '2025-08-12', avatar: 'https://via.placeholder.com/32x32' }
    ]
  },
  {
    id: 3,
    title: 'Tennis Doubles Tournament',
    sport: 'tennis',
    date: '2025-08-26',
    time: '2:00 PM',
    location: 'Queens Tennis Club',
    skillLevel: 'advanced',
    cost: '$25',
    participants: 16,
    maxParticipants: 16,
    description: 'Competitive doubles tournament. Advanced players only.',
    rating: 4.9,
    organizer: 'Alex Rodriguez',
    lat: 40.7282,
    lng: -73.7949,
    weather: 'sunny',
    reviews: [
      { id: 4, user: 'Emma Wilson', rating: 5, text: 'Excellent competition level and well-organized tournament.', date: '2025-08-15', avatar: 'https://via.placeholder.com/32x32' },
      { id: 5, user: 'David Kim', rating: 4, text: 'Great courts and good competition.', date: '2025-08-08', avatar: 'https://via.placeholder.com/32x32' }
    ]
  },
  {
    id: 4,
    title: 'Cycling Adventure',
    sport: 'cycling',
    date: '2025-08-27',
    time: '9:00 AM',
    location: 'Brooklyn Bridge',
    skillLevel: 'intermediate',
    cost: 'Free',
    participants: 12,
    maxParticipants: 15,
    description: '20-mile scenic ride across Brooklyn Bridge and back.',
    rating: 4.7,
    organizer: 'Emma Wilson',
    lat: 40.7061,
    lng: -73.9969,
    weather: 'partly-cloudy',
    reviews: [
      { id: 6, user: 'Jessica Brown', rating: 5, text: 'Amazing route with beautiful views!', date: '2025-08-18', avatar: 'https://via.placeholder.com/32x32' }
    ]
  }
];

const sampleWatchParties = [
  {
    id: 1,
    title: 'Lakers vs Warriors Watch Party',
    game: 'NBA Finals Game 4',
    date: '2025-08-25',
    time: '8:00 PM',
    location: 'Sports Bar Downtown',
    type: 'in-person',
    participants: 25,
    maxParticipants: 50,
    organizer: 'David Kim',
    description: 'Join us for the biggest game of the season! Food and drinks available.'
  },
  {
    id: 2,
    title: 'Premier League: Arsenal vs Man City',
    game: 'Premier League',
    date: '2025-08-26',
    time: '12:30 PM',
    location: 'Online via Zoom',
    type: 'remote',
    participants: 45,
    maxParticipants: 100,
    organizer: 'James Thompson',
    description: 'Virtual watch party with live chat and commentary!'
  }
];

// Navigation Functions
function showPage(pageName) {
  // Hide all pages with fade out
  document.querySelectorAll('.page').forEach(page => {
    page.style.opacity = '0';
    page.style.transform = 'translateY(20px)';
    setTimeout(() => page.classList.remove('active'), 150);
  });
  
  // Show selected page with fade in
  setTimeout(() => {
    const targetPage = document.getElementById(`${pageName}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
      setTimeout(() => {
        targetPage.style.opacity = '1';
        targetPage.style.transform = 'translateY(0)';
      }, 50);
    }
  }, 200);
  
  // Update navigation
  updateNavigation(pageName);
  currentPage = pageName;
  
  // Load page-specific content
  loadPageContent(pageName);
}

function updateNavigation(activePage) {
  // Update top navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === activePage) {
      link.classList.add('active');
    }
  });
  
  // Update bottom navigation
  document.querySelectorAll('.bottom-nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === activePage) {
      item.classList.add('active');
    }
  });
}

function loadPageContent(pageName) {
  switch (pageName) {
    case 'events':
      loadEvents();
      loadWeatherWidget();
      break;
    case 'watch':
      loadWatchParties();
      break;
    case 'profile':
      loadProfile();
      break;
    case 'map':
      loadMapPage();
      break;
    case 'friends':
      loadFriendsPage();
      break;
    case 'analytics':
      loadAnalyticsPage();
      break;
  }
}

// Events Functions
function loadEvents() {
  const eventsGrid = document.getElementById('events-grid');
  eventsGrid.innerHTML = sampleEvents.map(event => createEventCard(event)).join('');
}

function createEventCard(event) {
  const weatherIcon = getWeatherIcon(event.weather);
  return `
    <div class="event-card tilt-card" onclick="showEventDetails(${event.id})">
      <div class="event-image"></div>
      <div class="event-content">
        <h3 class="event-title">${event.title}</h3>
        <div class="event-meta">
          <span>📅 ${formatDate(event.date)}</span>
          <span>⏰ ${event.time}</span>
          <span>📍 ${event.location}</span>
          <span>⭐ ${event.rating}</span>
          <span>${weatherIcon} ${capitalizeFirst(event.weather)}</span>
        </div>
        <p class="event-description">${event.description}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${(event.participants / event.maxParticipants) * 100}%"></div>
        </div>
        <div class="event-meta">
          <span>👥 ${event.participants}/${event.maxParticipants}</span>
          <span>💰 ${event.cost}</span>
          <span>🏆 ${capitalizeFirst(event.skillLevel)}</span>
        </div>
        <div class="event-actions">
          <button class="btn btn-primary" onclick="event.stopPropagation(); joinEvent(${event.id})">Join Event</button>
          <button class="btn btn-secondary" onclick="event.stopPropagation(); saveEvent(${event.id})">Save</button>
          <button class="btn btn-secondary" onclick="event.stopPropagation(); writeReview(${event.id})">Review</button>
        </div>
      </div>
    </div>
  `;
}

// Weather Functions
function loadWeatherWidget() {
  const weatherWidget = document.getElementById('weather-widget');
  if (weatherWidget) {
    const weather = currentWeather;
    weatherWidget.innerHTML = `
      <div class="weather-info">
        <span class="weather-icon">${weather.icon}</span>
        <span class="weather-temp">${weather.temperature}°F</span>
        <span class="weather-desc">${capitalizeFirst(weather.condition)}</span>
      </div>
    `;
  }
}

function getWeatherIcon(weather) {
  const icons = {
    sunny: '☀️',
    cloudy: '☁️',
    'partly-cloudy': '⛅',
    rainy: '🌧️',
    snowy: '❄️'
  };
  return icons[weather] || '🌤️';
}

// Map Functions
function loadMapPage() {
  setTimeout(() => {
    initializeMap();
    loadNearbyEvents();
  }, 100);
}

function initializeMap() {
  const mapContainer = document.getElementById('event-map');
  const mapPlaceholder = mapContainer.querySelector('.map-placeholder');
  
  setTimeout(() => {
    mapPlaceholder.innerHTML = `
      <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #e91e63, #9c27b0); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem;">
        🗺️ Interactive Map View<br>
        <small style="font-size: 0.8rem; margin-top: 10px;">Events displayed as pins</small>
      </div>
    `;
  }, 1000);
}

function loadNearbyEvents() {
  const container = document.getElementById('nearby-events-list');
  const nearbyEvents = sampleEvents.slice(0, 3);
  
  container.innerHTML = nearbyEvents.map(event => `
    <div class="event-card" onclick="showEventDetails(${event.id})" style="margin-bottom: 1rem; padding: 1rem; cursor: pointer;">
      <h4 style="margin-bottom: 0.5rem; font-size: 1rem;">${event.title}</h4>
      <div class="event-meta" style="font-size: 0.75rem;">
        <span>📅 ${formatDate(event.date)}</span>
        <span>📍 ${event.location}</span>
        <span>⭐ ${event.rating}</span>
      </div>
    </div>
  `).join('');
}

function findMyLocation() {
  showNotification('Finding your location...', 'info');
  setTimeout(() => {
    showNotification('Location found! Showing nearby events.', 'success');
    loadNearbyEvents();
  }, 1500);
}

function toggleSatellite() {
  showNotification('Toggled satellite view', 'info');
}

// Friends Functions
function loadFriendsPage() {
  loadAllFriends();
}

function loadAllFriends() {
  const container = document.getElementById('friends-grid');
  container.innerHTML = userFriends.map(friend => createFriendCard(friend)).join('');
}

function createFriendCard(friend) {
  return `
    <div class="friend-card">
      <div class="friend-header">
        <img src="${friend.avatar}" alt="${friend.name}" class="friend-avatar">
        <div class="friend-info">
          <h4>${friend.name}</h4>
          <p>${friend.status}</p>
          <small>${friend.mutualFriends} mutual friends</small>
        </div>
      </div>
      <div class="friend-actions">
        <button class="btn btn-small" onclick="viewFriendProfile(${friend.id})">View Profile</button>
        <button class="btn btn-small" onclick="sendMessage(${friend.id})">Message</button>
      </div>
    </div>
  `;
}

function showFriendsTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('#friends-page .tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  // Show tab content
  document.querySelectorAll('#friends-page .tab-pane').forEach(pane => {
    pane.classList.remove('active');
  });
  document.getElementById(`${tabName}-friends-tab`).classList.add('active');
  
  // Load content based on tab
  switch(tabName) {
    case 'all':
      loadAllFriends();
      break;
    case 'requests':
      loadFriendRequests();
      break;
    case 'suggestions':
      loadFriendSuggestions();
      break;
    case 'activity':
      loadFriendActivity();
      break;
  }
}

function loadFriendRequests() {
  const container = document.getElementById('friend-requests');
  container.innerHTML = friendRequests.map(request => `
    <div class="request-card">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <img src="${request.avatar}" alt="${request.name}" style="width: 40px; height: 40px; border-radius: 50%;">
        <div>
          <h4 style="margin: 0;">${request.name}</h4>
          <small>${request.mutualFriends} mutual friends</small>
        </div>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn btn-small btn-primary" onclick="acceptFriendRequest(${request.id})">Accept</button>
        <button class="btn btn-small" onclick="declineFriendRequest(${request.id})">Decline</button>
      </div>
    </div>
  `).join('') || '<p class="text-muted">No pending requests</p>';
}

function loadFriendSuggestions() {
  const container = document.getElementById('friend-suggestions');
  container.innerHTML = friendSuggestions.map(suggestion => `
    <div class="request-card">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <img src="${suggestion.avatar}" alt="${suggestion.name}" style="width: 40px; height: 40px; border-radius: 50%;">
        <div>
          <h4 style="margin: 0;">${suggestion.name}</h4>
          <small>${suggestion.mutualFriends} mutual friends • ${suggestion.reason}</small>
        </div>
      </div>
      <div>
        <button class="btn btn-small btn-primary" onclick="sendFriendRequest(${suggestion.id})">Add Friend</button>
      </div>
    </div>
  `).join('') || '<p class="text-muted">No suggestions available</p>';
}

function loadFriendActivity() {
  const container = document.getElementById('friend-activity');
  const activities = [
    { user: 'Mike Johnson', action: 'joined Basketball Game', time: '2 hours ago' },
    { user: 'Sarah Chen', action: 'created Morning Run event', time: '4 hours ago' },
    { user: 'Alex Rodriguez', action: 'rated Tennis Tournament 5 stars', time: '1 day ago' },
    { user: 'Emma Wilson', action: 'added 3 new friends', time: '2 days ago' }
  ];
  
  container.innerHTML = activities.map(activity => `
    <div class="activity-item">
      <p><strong>${activity.user}</strong> ${activity.action}</p>
      <div class="activity-time">${activity.time}</div>
    </div>
  `).join('');
}

// Analytics Functions
function loadAnalyticsPage() {
  setTimeout(() => {
    updateAnalyticsNumbers();
    animateCharts();
    updateGoalProgress();
  }, 100);
}

function updateAnalyticsNumbers() {
  const analytics = analyticsData;
  
  // Update overview cards
  document.querySelectorAll('.analytics-number').forEach((element, index) => {
    const values = [analytics.eventsThisMonth, analytics.averageRating, analytics.attendanceRate, analytics.newFriends];
    if (values[index] !== undefined) {
      animateCounter(element, values[index]);
    }
  });
}

function animateCharts() {
  // Animate bars
  const bars = document.querySelectorAll('.chart-bar');
  bars.forEach((bar, index) => {
    setTimeout(() => {
      bar.style.opacity = '1';
    }, index * 100);
  });
  
  // Animate donut chart
  const donutChart = document.querySelector('.donut-chart');
  if (donutChart) {
    donutChart.style.animation = 'donutSpin 2s ease-out';
  }
}

function updateGoalProgress() {
  const goals = analyticsData.goals;
  
  // Update monthly events goal
  const monthlyProgress = (goals.monthlyEvents.current / goals.monthlyEvents.target) * 100;
  const monthlyBar = document.querySelector('.goal-card .progress-fill');
  const monthlyText = document.querySelector('.goal-text');
  
  if (monthlyBar) {
    setTimeout(() => {
      monthlyBar.style.width = `${monthlyProgress}%`;
    }, 500);
  }
  
  if (monthlyText) {
    monthlyText.textContent = `${goals.monthlyEvents.current}/${goals.monthlyEvents.target} events`;
  }
}

function setAnalyticsTimeframe(timeframe) {
  // Update active button
  document.querySelectorAll('.time-filter .btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  showNotification(`Showing ${timeframe} analytics`, 'info');
  
  // Simulate data reload
  setTimeout(() => {
    updateAnalyticsNumbers();
    animateCharts();
  }, 500);
}

// Review Functions
function writeReview(eventId) {
  document.getElementById('review-modal').classList.add('active');
  
  // Store eventId for submission
  document.getElementById('review-form').dataset.eventId = eventId;
}

function closeReviewModal() {
  document.getElementById('review-modal').classList.remove('active');
}

function submitReview(eventId, rating, text) {
  const event = sampleEvents.find(e => e.id === eventId);
  if (event) {
    const newReview = {
      id: Date.now(),
      user: currentUser.name,
      rating: rating,
      text: text,
      date: new Date().toISOString().split('T')[0],
      avatar: currentUser.avatar
    };
    
    event.reviews = event.reviews || [];
    event.reviews.unshift(newReview);
    
    // Update event rating
    const avgRating = event.reviews.reduce((sum, review) => sum + review.rating, 0) / event.reviews.length;
    event.rating = Math.round(avgRating * 10) / 10;
    
    showNotification('Review submitted successfully!', 'success');
    closeReviewModal();
    loadEvents(); // Refresh events to show updated rating
  }
}

// Friend Action Functions
function viewFriendProfile(friendId) {
  const friend = userFriends.find(f => f.id === friendId);
  if (friend) {
    showNotification(`Viewing ${friend.name}'s profile`, 'info');
  }
}

function sendMessage(friendId) {
  const friend = userFriends.find(f => f.id === friendId);
  if (friend) {
    showNotification(`Opening chat with ${friend.name}`, 'info');
  }
}

function acceptFriendRequest(requestId) {
  const request = friendRequests.find(r => r.id === requestId);
  if (request) {
    // Move to friends list
    userFriends.push({...request, status: 'Active'});
    // Remove from requests
    friendRequests = friendRequests.filter(r => r.id !== requestId);
    
    showNotification(`You are now friends with ${request.name}!`, 'success');
    loadFriendRequests();
  }
}

function declineFriendRequest(requestId) {
  friendRequests = friendRequests.filter(r => r.id !== requestId);
  showNotification('Friend request declined', 'info');
  loadFriendRequests();
}

function sendFriendRequest(suggestionId) {
  const suggestion = friendSuggestions.find(s => s.id === suggestionId);
  if (suggestion) {
    showNotification(`Friend request sent to ${suggestion.name}!`, 'success');
    friendSuggestions = friendSuggestions.filter(s => s.id !== suggestionId);
    loadFriendSuggestions();
  }
}

function showFindFriends() {
  const content = `
    <div class="find-friends-form">
      <h3>Find Friends</h3>
      <div class="form-group">
        <label for="friend-search">Search by name or email</label>
        <input type="text" id="friend-search" placeholder="Enter name or email...">
      </div>
      <div class="form-group">
        <button class="btn btn-primary" onclick="searchFriends()">Search</button>
        <button class="btn btn-secondary" onclick="importContacts()">Import Contacts</button>
      </div>
      <div class="form-group">
        <h4>Quick Add</h4>
        <p class="text-muted">Find friends from your sports activities and events</p>
        <button class="btn btn-secondary" onclick="findFromEvents()">Find from Events</button>
      </div>
    </div>
  `;
  showModal('Find Friends', content);
}

function searchFriends() {
  showNotification('Searching for friends...', 'info');
  closeModal();
}

function importContacts() {
  showNotification('Contact import feature coming soon!', 'info');
}

function findFromEvents() {
  showNotification('Found 5 potential friends from your events!', 'success');
  closeModal();
}

// Watch Parties Functions
function loadWatchParties() {
  const watchPartiesContainer = document.getElementById('watch-parties');
  watchPartiesContainer.innerHTML = sampleWatchParties.map(party => createWatchPartyCard(party)).join('');
}

function createWatchPartyCard(party) {
  return `
    <div class="watch-party-card" onclick="showWatchPartyDetails(${party.id})">
      <h3>${party.title}</h3>
      <div class="event-meta">
        <span>🏆 ${party.game}</span>
        <span>📅 ${formatDate(party.date)}</span>
        <span>⏰ ${party.time}</span>
      </div>
      <div class="event-meta">
        <span>📍 ${party.location}</span>
        <span>👥 ${party.participants}/${party.maxParticipants}</span>
        <span>${party.type === 'in-person' ? '🏢' : '💻'} ${capitalizeFirst(party.type)}</span>
      </div>
      <p class="event-description">${party.description}</p>
      <div class="event-actions">
        <button class="btn btn-primary" onclick="event.stopPropagation(); joinWatchParty(${party.id})">Join Party</button>
        <button class="btn btn-secondary" onclick="event.stopPropagation(); shareWatchParty(${party.id})">Share</button>
      </div>
    </div>
  `;
}

// Profile Functions
function loadProfile() {
  // Update profile information
  document.getElementById('profile-name').textContent = currentUser.name;
  document.getElementById('profile-status').textContent = currentUser.status;
  document.getElementById('profile-image').src = currentUser.avatar;
  
  // Load upcoming events
  loadUpcomingEvents();
  loadPastEvents();
  loadFriends();
  
  // Initialize animated counters
  setTimeout(() => {
    initializeCounters();
  }, 500);
}

function loadUpcomingEvents() {
  const container = document.getElementById('upcoming-events');
  const upcomingEvents = sampleEvents.filter(event => new Date(event.date) >= new Date());
  
  container.innerHTML = upcomingEvents.map(event => `
    <div class="event-card">
      <div class="event-content">
        <h4>${event.title}</h4>
        <div class="event-meta">
          <span>📅 ${formatDate(event.date)}</span>
          <span>⏰ ${event.time}</span>
          <span>📍 ${event.location}</span>
        </div>
      </div>
    </div>
  `).join('') || '<p class="text-muted">No upcoming events</p>';
}

function loadPastEvents() {
  const container = document.getElementById('past-events');
  const pastEvents = sampleEvents.filter(event => new Date(event.date) < new Date());
  
  container.innerHTML = pastEvents.map(event => `
    <div class="event-card">
      <div class="event-content">
        <h4>${event.title}</h4>
        <div class="event-meta">
          <span>📅 ${formatDate(event.date)}</span>
          <span>⭐ ${event.rating}</span>
        </div>
      </div>
    </div>
  `).join('') || '<p class="text-muted">No past events</p>';
}

function loadFriends() {
  const container = document.getElementById('friends-list');
  const sampleFriends = [
    { name: 'Mike Johnson', status: 'Playing basketball', avatar: 'https://via.placeholder.com/40x40' },
    { name: 'Sarah Chen', status: 'Going for a run', avatar: 'https://via.placeholder.com/40x40' },
    { name: 'Alex Rodriguez', status: 'Tennis practice', avatar: 'https://via.placeholder.com/40x40' },
    { name: 'Emma Wilson', status: 'Cycling adventure', avatar: 'https://via.placeholder.com/40x40' }
  ];
  
  container.innerHTML = sampleFriends.map(friend => `
    <div class="friend-card" style="display: flex; align-items: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1rem;">
      <img src="${friend.avatar}" alt="${friend.name}" style="width: 40px; height: 40px; border-radius: 50%; margin-right: 1rem;">
      <div>
        <h4 style="margin: 0; font-size: 1rem;">${friend.name}</h4>
        <p style="margin: 0; color: var(--text-secondary); font-size: 0.875rem;">${friend.status}</p>
      </div>
    </div>
  `).join('');
}

// Tab Functions
function showProfileTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  // Show tab content
  document.querySelectorAll('.tab-pane').forEach(pane => {
    pane.classList.remove('active');
  });
  document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Modal Functions
function showModal(title, content) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-content').innerHTML = content;
  document.getElementById('modal-overlay').classList.add('active');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
}

function showEventDetails(eventId) {
  const event = sampleEvents.find(e => e.id === eventId);
  if (event) {
    const weatherIcon = getWeatherIcon(event.weather);
    const reviewsHtml = event.reviews && event.reviews.length > 0 ? `
      <div class="event-reviews">
        <div class="reviews-header">
          <h4>Reviews (${event.reviews.length})</h4>
          <div class="rating-summary">
            <span class="overall-rating">${event.rating}</span>
            <div class="rating-stars">
              ${generateStars(event.rating)}
            </div>
          </div>
        </div>
        ${event.reviews.map(review => `
          <div class="review-item">
            <div class="review-header">
              <div class="reviewer-info">
                <img src="${review.avatar}" alt="${review.user}" class="reviewer-avatar">
                <span class="reviewer-name">${review.user}</span>
              </div>
              <div class="review-rating">${generateStars(review.rating)}</div>
            </div>
            <p class="review-text">${review.text}</p>
            <div class="review-date">${formatDate(review.date)}</div>
          </div>
        `).join('')}
      </div>
    ` : '';
    
    const content = `
      <div class="event-details">
        <h3>${event.title}</h3>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>📅 ${formatDate(event.date)}</span>
          <span>⏰ ${event.time}</span>
          <span>📍 ${event.location}</span>
          <span>⭐ ${event.rating}</span>
          <span>${weatherIcon} ${capitalizeFirst(event.weather)}</span>
        </div>
        <p>${event.description}</p>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>👥 ${event.participants}/${event.maxParticipants} participants</span>
          <span>💰 ${event.cost}</span>
          <span>🏆 ${capitalizeFirst(event.skillLevel)} level</span>
        </div>
        <p><strong>Organizer:</strong> ${event.organizer}</p>
        ${reviewsHtml}
        <div style="margin-top: 2rem;">
          <button class="btn btn-primary" onclick="joinEvent(${event.id}); closeModal();">Join Event</button>
          <button class="btn btn-secondary" onclick="saveEvent(${event.id}); closeModal();">Save Event</button>
          <button class="btn btn-secondary" onclick="shareEvent(${event.id});">Share</button>
          <button class="btn btn-secondary" onclick="writeReview(${event.id}); closeModal();">Write Review</button>
        </div>
      </div>
    `;
    showModal('Event Details', content);
  }
}

function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<span class="star active">⭐</span>';
    } else {
      stars += '<span class="star">⭐</span>';
    }
  }
  return stars;
}

function showWatchPartyDetails(partyId) {
  const party = sampleWatchParties.find(p => p.id === partyId);
  if (party) {
    const content = `
      <div class="watch-party-details">
        <h3>${party.title}</h3>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>🏆 ${party.game}</span>
          <span>📅 ${formatDate(party.date)}</span>
          <span>⏰ ${party.time}</span>
        </div>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>📍 ${party.location}</span>
          <span>👥 ${party.participants}/${party.maxParticipants} participants</span>
          <span>${party.type === 'in-person' ? '🏢' : '💻'} ${capitalizeFirst(party.type)}</span>
        </div>
        <p>${party.description}</p>
        <p><strong>Organizer:</strong> ${party.organizer}</p>
        <div style="margin-top: 2rem;">
          <button class="btn btn-primary" onclick="joinWatchParty(${party.id}); closeModal();">Join Party</button>
          <button class="btn btn-secondary" onclick="shareWatchParty(${party.id});">Share</button>
        </div>
      </div>
    `;
    showModal('Watch Party Details', content);
  }
}

// Action Functions
function joinEvent(eventId) {
  showNotification('Successfully joined the event!', 'success');
}

function saveEvent(eventId) {
  showNotification('Event saved to your list!', 'success');
}

function shareEvent(eventId) {
  showNotification('Event link copied to clipboard!', 'success');
}

function joinWatchParty(partyId) {
  showNotification('Successfully joined the watch party!', 'success');
}

function shareWatchParty(partyId) {
  showNotification('Watch party link copied to clipboard!', 'success');
}

function showCreateEvent() {
  const content = `
    <div class="create-event-form">
      <h3>Create New Event</h3>
      <form id="create-event-form">
        <div class="form-group">
          <label for="event-title">Event Title</label>
          <input type="text" id="event-title" required>
        </div>
        <div class="form-group">
          <label for="event-sport">Sport</label>
          <select id="event-sport" required>
            <option value="">Select Sport</option>
            <option value="football">Football</option>
            <option value="basketball">Basketball</option>
            <option value="tennis">Tennis</option>
            <option value="running">Running</option>
            <option value="cycling">Cycling</option>
          </select>
        </div>
        <div class="form-group">
          <label for="event-date">Date</label>
          <input type="date" id="event-date" required>
        </div>
        <div class="form-group">
          <label for="event-time">Time</label>
          <input type="time" id="event-time" required>
        </div>
        <div class="form-group">
          <label for="event-location">Location</label>
          <input type="text" id="event-location" required>
        </div>
        <div class="form-group">
          <label for="event-description">Description</label>
          <textarea id="event-description" rows="3"></textarea>
        </div>
        <div style="margin-top: 2rem;">
          <button type="submit" class="btn btn-primary">Create Event</button>
          <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </div>
      </form>
    </div>
  `;
  showModal('Create Event', content);
}

function showCreateWatchParty() {
  const content = `
    <div class="create-watch-party-form">
      <h3>Create Watch Party</h3>
      <form id="create-watch-party-form">
        <div class="form-group">
          <label for="party-title">Party Title</label>
          <input type="text" id="party-title" required>
        </div>
        <div class="form-group">
          <label for="party-game">Game</label>
          <input type="text" id="party-game" placeholder="e.g., Lakers vs Warriors" required>
        </div>
        <div class="form-group">
          <label for="party-date">Date</label>
          <input type="date" id="party-date" required>
        </div>
        <div class="form-group">
          <label for="party-time">Time</label>
          <input type="time" id="party-time" required>
        </div>
        <div class="form-group">
          <label for="party-type">Type</label>
          <select id="party-type" required>
            <option value="">Select Type</option>
            <option value="in-person">In-Person</option>
            <option value="remote">Remote</option>
          </select>
        </div>
        <div class="form-group">
          <label for="party-location">Location</label>
          <input type="text" id="party-location" required>
        </div>
        <div class="form-group">
          <label for="party-description">Description</label>
          <textarea id="party-description" rows="3"></textarea>
        </div>
        <div style="margin-top: 2rem;">
          <button type="submit" class="btn btn-primary">Create Watch Party</button>
          <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        </div>
      </form>
    </div>
  `;
  showModal('Create Watch Party', content);
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function showNotification(message, type = 'info') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  
  // Set message and type
  toastMessage.textContent = message;
  toast.className = `toast ${type}`;
  
  // Show toast
  toast.classList.add('show');
  
  // Hide toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// Theme Switcher Functions
function setTheme(theme) {
  // Update root data attribute
  document.documentElement.setAttribute('data-theme', theme);
  
  // Update active theme option
  document.querySelectorAll('.theme-option').forEach(option => {
    option.classList.remove('active');
  });
  
  const activeTheme = document.querySelector(`.theme-${theme}`);
  if (activeTheme) {
    activeTheme.classList.add('active');
  }
  
  // Store preference
  localStorage.setItem('preferred-theme', theme);
  
  showNotification(`Switched to ${theme} theme!`, 'success');
}

// Animated Counter Function
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(start);
  }, 16);
}

// Initialize Counters
function initializeCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach((counter, index) => {
    const target = parseInt(counter.textContent);
    counter.textContent = '0';
    setTimeout(() => {
      animateCounter(counter, target);
    }, index * 200);
  });
}

// Skeleton Loading
function showSkeletonLoading(container, count = 3) {
  let skeletonHTML = '';
  for (let i = 0; i < count; i++) {
    skeletonHTML += `
      <div class="skeleton-card">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text" style="width: 60%;"></div>
      </div>
    `;
  }
  container.innerHTML = skeletonHTML;
  
  // Simulate loading delay
  setTimeout(() => {
    // Replace with actual content
    if (container.id === 'events-grid') {
      loadEvents();
    }
  }, 1500);
}

function changeProfilePicture() {
  showNotification('Profile picture updated!', 'success');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Load saved theme
  const savedTheme = localStorage.getItem('preferred-theme') || 'pink';
  setTheme(savedTheme);
  
  // Navigation event listeners
  document.querySelectorAll('.nav-link, .bottom-nav-item').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const page = this.dataset.page;
      if (page) {
        showPage(page);
      }
    });
  });
  
  // Modal close on overlay click
  document.getElementById('modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) {
      closeModal();
    }
  });
  
  // Form submissions
  document.addEventListener('submit', function(e) {
    if (e.target.id === 'create-event-form') {
      e.preventDefault();
      showNotification('Event created successfully!', 'success');
      closeModal();
      loadEvents(); // Refresh events
    }
    
    if (e.target.id === 'create-watch-party-form') {
      e.preventDefault();
      showNotification('Watch party created successfully!', 'success');
      closeModal();
      loadWatchParties(); // Refresh watch parties
    }
    
    if (e.target.id === 'settings-form') {
      e.preventDefault();
      showNotification('Settings saved successfully!', 'success');
    }
  });
  
  // Filter event listeners
  document.querySelectorAll('.filter-select, .filter-input').forEach(filter => {
    filter.addEventListener('change', function() {
      // Show skeleton loading
      const eventsGrid = document.getElementById('events-grid');
      showSkeletonLoading(eventsGrid, 4);
      showNotification('Filters applied!', 'info');
    });
  });
  
  // Review form submission
  document.addEventListener('submit', function(e) {
    if (e.target.id === 'review-form') {
      e.preventDefault();
      const eventId = parseInt(e.target.dataset.eventId);
      const rating = document.querySelector('.star.active:last-of-type')?.dataset.rating || 5;
      const text = document.getElementById('review-text').value;
      
      if (text.trim()) {
        submitReview(eventId, parseInt(rating), text);
      } else {
        showNotification('Please write a review text', 'error');
      }
    }
  });
  
  // Star rating interaction
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('star') && e.target.closest('#star-rating')) {
      const rating = parseInt(e.target.dataset.rating);
      const stars = document.querySelectorAll('#star-rating .star');
      
      stars.forEach((star, index) => {
        if (index < rating) {
          star.classList.add('active');
        } else {
          star.classList.remove('active');
        }
      });
    }
  });
  
  // Initialize the app
  showPage('home');
});

// Global functions for HTML onclick attributes
window.showPage = showPage;
window.showProfileTab = showProfileTab;
window.showFriendsTab = showFriendsTab;
window.showEventDetails = showEventDetails;
window.showWatchPartyDetails = showWatchPartyDetails;
window.joinEvent = joinEvent;
window.saveEvent = saveEvent;
window.shareEvent = shareEvent;
window.joinWatchParty = joinWatchParty;
window.shareWatchParty = shareWatchParty;
window.showCreateEvent = showCreateEvent;
window.showCreateWatchParty = showCreateWatchParty;
window.closeModal = closeModal;
window.closeReviewModal = closeReviewModal;
window.writeReview = writeReview;
window.changeProfilePicture = changeProfilePicture;
window.setTheme = setTheme;
window.setAnalyticsTimeframe = setAnalyticsTimeframe;
window.findMyLocation = findMyLocation;
window.toggleSatellite = toggleSatellite;
window.showFindFriends = showFindFriends;
window.searchFriends = searchFriends;
window.importContacts = importContacts;
window.findFromEvents = findFromEvents;
window.viewFriendProfile = viewFriendProfile;
window.sendMessage = sendMessage;
window.acceptFriendRequest = acceptFriendRequest;
window.declineFriendRequest = declineFriendRequest;
window.sendFriendRequest = sendFriendRequest;
