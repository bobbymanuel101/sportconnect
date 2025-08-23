(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const m of s.addedNodes)m.tagName==="LINK"&&m.rel==="modulepreload"&&a(m)}).observe(document,{childList:!0,subtree:!0});function n(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(i){if(i.ep)return;i.ep=!0;const s=n(i);fetch(i.href,s)}})();let p={name:"John Doe",avatar:"https://via.placeholder.com/120x120",status:"Ready to play!"},B={temperature:72,condition:"sunny",icon:"☀️"},g=[{id:1,name:"Mike Johnson",status:"Playing basketball",avatar:"https://via.placeholder.com/40x40",mutualFriends:12},{id:2,name:"Sarah Chen",status:"Going for a run",avatar:"https://via.placeholder.com/40x40",mutualFriends:8},{id:3,name:"Alex Rodriguez",status:"Tennis practice",avatar:"https://via.placeholder.com/40x40",mutualFriends:15},{id:4,name:"Emma Wilson",status:"Cycling adventure",avatar:"https://via.placeholder.com/40x40",mutualFriends:6}],l=[{id:5,name:"Jessica Brown",avatar:"https://via.placeholder.com/40x40",mutualFriends:3},{id:6,name:"David Lee",avatar:"https://via.placeholder.com/40x40",mutualFriends:7}],f=[{id:7,name:"Rachel Green",avatar:"https://via.placeholder.com/40x40",mutualFriends:5,reason:"Both play tennis"},{id:8,name:"Tom Wilson",avatar:"https://via.placeholder.com/40x40",mutualFriends:4,reason:"Lives nearby"}],$={eventsThisMonth:23,averageRating:4.8,attendanceRate:89,newFriends:12,goals:{monthlyEvents:{current:23,target:30}}};const u=[{id:1,title:"Sunday Basketball Game",sport:"basketball",date:"2025-08-24",time:"10:00 AM",location:"Central Park Courts",skillLevel:"intermediate",cost:"Free",participants:8,maxParticipants:12,description:"Friendly pickup basketball game. All skill levels welcome!",rating:4.8,organizer:"Mike Johnson",lat:40.7829,lng:-73.9654,weather:"sunny",reviews:[{id:1,user:"Sarah Chen",rating:5,text:"Great organization and fun game!",date:"2025-08-10",avatar:"https://via.placeholder.com/32x32"},{id:2,user:"Alex Rodriguez",rating:4,text:"Good level of play, will join again.",date:"2025-08-05",avatar:"https://via.placeholder.com/32x32"}]},{id:2,title:"Morning Running Group",sport:"running",date:"2025-08-25",time:"7:00 AM",location:"Prospect Park",skillLevel:"beginner",cost:"Free",participants:15,maxParticipants:20,description:"5K morning run through beautiful Prospect Park. Great for beginners!",rating:4.6,organizer:"Sarah Chen",lat:40.6602,lng:-73.969,weather:"cloudy",reviews:[{id:3,user:"Mike Johnson",rating:5,text:"Perfect pace for beginners. Very welcoming group!",date:"2025-08-12",avatar:"https://via.placeholder.com/32x32"}]},{id:3,title:"Tennis Doubles Tournament",sport:"tennis",date:"2025-08-26",time:"2:00 PM",location:"Queens Tennis Club",skillLevel:"advanced",cost:"$25",participants:16,maxParticipants:16,description:"Competitive doubles tournament. Advanced players only.",rating:4.9,organizer:"Alex Rodriguez",lat:40.7282,lng:-73.7949,weather:"sunny",reviews:[{id:4,user:"Emma Wilson",rating:5,text:"Excellent competition level and well-organized tournament.",date:"2025-08-15",avatar:"https://via.placeholder.com/32x32"},{id:5,user:"David Kim",rating:4,text:"Great courts and good competition.",date:"2025-08-08",avatar:"https://via.placeholder.com/32x32"}]},{id:4,title:"Cycling Adventure",sport:"cycling",date:"2025-08-27",time:"9:00 AM",location:"Brooklyn Bridge",skillLevel:"intermediate",cost:"Free",participants:12,maxParticipants:15,description:"20-mile scenic ride across Brooklyn Bridge and back.",rating:4.7,organizer:"Emma Wilson",lat:40.7061,lng:-73.9969,weather:"partly-cloudy",reviews:[{id:6,user:"Jessica Brown",rating:5,text:"Amazing route with beautiful views!",date:"2025-08-18",avatar:"https://via.placeholder.com/32x32"}]}],E=[{id:1,title:"Lakers vs Warriors Watch Party",game:"NBA Finals Game 4",date:"2025-08-25",time:"8:00 PM",location:"Sports Bar Downtown",type:"in-person",participants:25,maxParticipants:50,organizer:"David Kim",description:"Join us for the biggest game of the season! Food and drinks available."},{id:2,title:"Premier League: Arsenal vs Man City",game:"Premier League",date:"2025-08-26",time:"12:30 PM",location:"Online via Zoom",type:"remote",participants:45,maxParticipants:100,organizer:"James Thompson",description:"Virtual watch party with live chat and commentary!"}];function y(t){document.querySelectorAll(".page").forEach(e=>{e.style.opacity="0",e.style.transform="translateY(20px)",setTimeout(()=>e.classList.remove("active"),150)}),setTimeout(()=>{const e=document.getElementById(`${t}-page`);e&&(e.classList.add("active"),setTimeout(()=>{e.style.opacity="1",e.style.transform="translateY(0)"},50))},200),A(t),R(t)}function A(t){document.querySelectorAll(".nav-link").forEach(e=>{e.classList.remove("active"),e.dataset.page===t&&e.classList.add("active")}),document.querySelectorAll(".bottom-nav-item").forEach(e=>{e.classList.remove("active"),e.dataset.page===t&&e.classList.add("active")})}function R(t){switch(t){case"events":h(),D();break;case"watch":M();break;case"profile":ce();break;case"map":z();break;case"friends":J();break;case"analytics":K();break}}function h(){const t=document.getElementById("events-grid");t.innerHTML=u.map(e=>W(e)).join("")}function W(t){const e=x(t.weather);return`
    <div class="event-card tilt-card" onclick="showEventDetails(${t.id})">
      <div class="event-image"></div>
      <div class="event-content">
        <h3 class="event-title">${t.title}</h3>
        <div class="event-meta">
          <span>📅 ${r(t.date)}</span>
          <span>⏰ ${t.time}</span>
          <span>📍 ${t.location}</span>
          <span>⭐ ${t.rating}</span>
          <span>${e} ${c(t.weather)}</span>
        </div>
        <p class="event-description">${t.description}</p>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${t.participants/t.maxParticipants*100}%"></div>
        </div>
        <div class="event-meta">
          <span>👥 ${t.participants}/${t.maxParticipants}</span>
          <span>💰 ${t.cost}</span>
          <span>🏆 ${c(t.skillLevel)}</span>
        </div>
        <div class="event-actions">
          <button class="btn btn-primary" onclick="event.stopPropagation(); joinEvent(${t.id})">Join Event</button>
          <button class="btn btn-secondary" onclick="event.stopPropagation(); saveEvent(${t.id})">Save</button>
          <button class="btn btn-secondary" onclick="event.stopPropagation(); writeReview(${t.id})">Review</button>
        </div>
      </div>
    </div>
  `}function D(){const t=document.getElementById("weather-widget");if(t){const e=B;t.innerHTML=`
      <div class="weather-info">
        <span class="weather-icon">${e.icon}</span>
        <span class="weather-temp">${e.temperature}°F</span>
        <span class="weather-desc">${c(e.condition)}</span>
      </div>
    `}}function x(t){return{sunny:"☀️",cloudy:"☁️","partly-cloudy":"⛅",rainy:"🌧️",snowy:"❄️"}[t]||"🌤️"}function z(){setTimeout(()=>{j(),P()},100)}function j(){const e=document.getElementById("event-map").querySelector(".map-placeholder");setTimeout(()=>{e.innerHTML=`
      <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #e91e63, #9c27b0); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem;">
        🗺️ Interactive Map View<br>
        <small style="font-size: 0.8rem; margin-top: 10px;">Events displayed as pins</small>
      </div>
    `},1e3)}function P(){const t=document.getElementById("nearby-events-list"),e=u.slice(0,3);t.innerHTML=e.map(n=>`
    <div class="event-card" onclick="showEventDetails(${n.id})" style="margin-bottom: 1rem; padding: 1rem; cursor: pointer;">
      <h4 style="margin-bottom: 0.5rem; font-size: 1rem;">${n.title}</h4>
      <div class="event-meta" style="font-size: 0.75rem;">
        <span>📅 ${r(n.date)}</span>
        <span>📍 ${n.location}</span>
        <span>⭐ ${n.rating}</span>
      </div>
    </div>
  `).join("")}function H(){o("Finding your location...","info"),setTimeout(()=>{o("Location found! Showing nearby events.","success"),P()},1500)}function G(){o("Toggled satellite view","info")}function J(){k()}function k(){const t=document.getElementById("friends-grid");t.innerHTML=g.map(e=>O(e)).join("")}function O(t){return`
    <div class="friend-card">
      <div class="friend-header">
        <img src="${t.avatar}" alt="${t.name}" class="friend-avatar">
        <div class="friend-info">
          <h4>${t.name}</h4>
          <p>${t.status}</p>
          <small>${t.mutualFriends} mutual friends</small>
        </div>
      </div>
      <div class="friend-actions">
        <button class="btn btn-small" onclick="viewFriendProfile(${t.id})">View Profile</button>
        <button class="btn btn-small" onclick="sendMessage(${t.id})">Message</button>
      </div>
    </div>
  `}function N(t){switch(document.querySelectorAll("#friends-page .tab-btn").forEach(e=>{e.classList.remove("active")}),event.target.classList.add("active"),document.querySelectorAll("#friends-page .tab-pane").forEach(e=>{e.classList.remove("active")}),document.getElementById(`${t}-friends-tab`).classList.add("active"),t){case"all":k();break;case"requests":b();break;case"suggestions":L();break;case"activity":V();break}}function b(){const t=document.getElementById("friend-requests");t.innerHTML=l.map(e=>`
    <div class="request-card">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <img src="${e.avatar}" alt="${e.name}" style="width: 40px; height: 40px; border-radius: 50%;">
        <div>
          <h4 style="margin: 0;">${e.name}</h4>
          <small>${e.mutualFriends} mutual friends</small>
        </div>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn btn-small btn-primary" onclick="acceptFriendRequest(${e.id})">Accept</button>
        <button class="btn btn-small" onclick="declineFriendRequest(${e.id})">Decline</button>
      </div>
    </div>
  `).join("")||'<p class="text-muted">No pending requests</p>'}function L(){const t=document.getElementById("friend-suggestions");t.innerHTML=f.map(e=>`
    <div class="request-card">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <img src="${e.avatar}" alt="${e.name}" style="width: 40px; height: 40px; border-radius: 50%;">
        <div>
          <h4 style="margin: 0;">${e.name}</h4>
          <small>${e.mutualFriends} mutual friends • ${e.reason}</small>
        </div>
      </div>
      <div>
        <button class="btn btn-small btn-primary" onclick="sendFriendRequest(${e.id})">Add Friend</button>
      </div>
    </div>
  `).join("")||'<p class="text-muted">No suggestions available</p>'}function V(){const t=document.getElementById("friend-activity"),e=[{user:"Mike Johnson",action:"joined Basketball Game",time:"2 hours ago"},{user:"Sarah Chen",action:"created Morning Run event",time:"4 hours ago"},{user:"Alex Rodriguez",action:"rated Tennis Tournament 5 stars",time:"1 day ago"},{user:"Emma Wilson",action:"added 3 new friends",time:"2 days ago"}];t.innerHTML=e.map(n=>`
    <div class="activity-item">
      <p><strong>${n.user}</strong> ${n.action}</p>
      <div class="activity-time">${n.time}</div>
    </div>
  `).join("")}function K(){setTimeout(()=>{F(),S(),U()},100)}function F(){const t=$;document.querySelectorAll(".analytics-number").forEach((e,n)=>{const a=[t.eventsThisMonth,t.averageRating,t.attendanceRate,t.newFriends];a[n]!==void 0&&I(e,a[n])})}function S(){document.querySelectorAll(".chart-bar").forEach((n,a)=>{setTimeout(()=>{n.style.opacity="1"},a*100)});const e=document.querySelector(".donut-chart");e&&(e.style.animation="donutSpin 2s ease-out")}function U(){const t=$.goals,e=t.monthlyEvents.current/t.monthlyEvents.target*100,n=document.querySelector(".goal-card .progress-fill"),a=document.querySelector(".goal-text");n&&setTimeout(()=>{n.style.width=`${e}%`},500),a&&(a.textContent=`${t.monthlyEvents.current}/${t.monthlyEvents.target} events`)}function Y(t){document.querySelectorAll(".time-filter .btn").forEach(e=>{e.classList.remove("active")}),event.target.classList.add("active"),o(`Showing ${t} analytics`,"info"),setTimeout(()=>{F(),S()},500)}function Q(t){document.getElementById("review-modal").classList.add("active"),document.getElementById("review-form").dataset.eventId=t}function T(){document.getElementById("review-modal").classList.remove("active")}function Z(t,e,n){const a=u.find(i=>i.id===t);if(a){const i={id:Date.now(),user:p.name,rating:e,text:n,date:new Date().toISOString().split("T")[0],avatar:p.avatar};a.reviews=a.reviews||[],a.reviews.unshift(i);const s=a.reviews.reduce((m,q)=>m+q.rating,0)/a.reviews.length;a.rating=Math.round(s*10)/10,o("Review submitted successfully!","success"),T(),h()}}function X(t){const e=g.find(n=>n.id===t);e&&o(`Viewing ${e.name}'s profile`,"info")}function _(t){const e=g.find(n=>n.id===t);e&&o(`Opening chat with ${e.name}`,"info")}function ee(t){const e=l.find(n=>n.id===t);e&&(g.push({...e,status:"Active"}),l=l.filter(n=>n.id!==t),o(`You are now friends with ${e.name}!`,"success"),b())}function te(t){l=l.filter(e=>e.id!==t),o("Friend request declined","info"),b()}function ne(t){const e=f.find(n=>n.id===t);e&&(o(`Friend request sent to ${e.name}!`,"success"),f=f.filter(n=>n.id!==t),L())}function ae(){v("Find Friends",`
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
  `)}function ie(){o("Searching for friends...","info"),d()}function se(){o("Contact import feature coming soon!","info")}function oe(){o("Found 5 potential friends from your events!","success"),d()}function M(){const t=document.getElementById("watch-parties");t.innerHTML=E.map(e=>re(e)).join("")}function re(t){return`
    <div class="watch-party-card" onclick="showWatchPartyDetails(${t.id})">
      <h3>${t.title}</h3>
      <div class="event-meta">
        <span>🏆 ${t.game}</span>
        <span>📅 ${r(t.date)}</span>
        <span>⏰ ${t.time}</span>
      </div>
      <div class="event-meta">
        <span>📍 ${t.location}</span>
        <span>👥 ${t.participants}/${t.maxParticipants}</span>
        <span>${t.type==="in-person"?"🏢":"💻"} ${c(t.type)}</span>
      </div>
      <p class="event-description">${t.description}</p>
      <div class="event-actions">
        <button class="btn btn-primary" onclick="event.stopPropagation(); joinWatchParty(${t.id})">Join Party</button>
        <button class="btn btn-secondary" onclick="event.stopPropagation(); shareWatchParty(${t.id})">Share</button>
      </div>
    </div>
  `}function ce(){document.getElementById("profile-name").textContent=p.name,document.getElementById("profile-status").textContent=p.status,document.getElementById("profile-image").src=p.avatar,le(),de(),ue(),setTimeout(()=>{Ee()},500)}function le(){const t=document.getElementById("upcoming-events"),e=u.filter(n=>new Date(n.date)>=new Date);t.innerHTML=e.map(n=>`
    <div class="event-card">
      <div class="event-content">
        <h4>${n.title}</h4>
        <div class="event-meta">
          <span>📅 ${r(n.date)}</span>
          <span>⏰ ${n.time}</span>
          <span>📍 ${n.location}</span>
        </div>
      </div>
    </div>
  `).join("")||'<p class="text-muted">No upcoming events</p>'}function de(){const t=document.getElementById("past-events"),e=u.filter(n=>new Date(n.date)<new Date);t.innerHTML=e.map(n=>`
    <div class="event-card">
      <div class="event-content">
        <h4>${n.title}</h4>
        <div class="event-meta">
          <span>📅 ${r(n.date)}</span>
          <span>⭐ ${n.rating}</span>
        </div>
      </div>
    </div>
  `).join("")||'<p class="text-muted">No past events</p>'}function ue(){const t=document.getElementById("friends-list"),e=[{name:"Mike Johnson",status:"Playing basketball",avatar:"https://via.placeholder.com/40x40"},{name:"Sarah Chen",status:"Going for a run",avatar:"https://via.placeholder.com/40x40"},{name:"Alex Rodriguez",status:"Tennis practice",avatar:"https://via.placeholder.com/40x40"},{name:"Emma Wilson",status:"Cycling adventure",avatar:"https://via.placeholder.com/40x40"}];t.innerHTML=e.map(n=>`
    <div class="friend-card" style="display: flex; align-items: center; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); margin-bottom: 1rem;">
      <img src="${n.avatar}" alt="${n.name}" style="width: 40px; height: 40px; border-radius: 50%; margin-right: 1rem;">
      <div>
        <h4 style="margin: 0; font-size: 1rem;">${n.name}</h4>
        <p style="margin: 0; color: var(--text-secondary); font-size: 0.875rem;">${n.status}</p>
      </div>
    </div>
  `).join("")}function me(t){document.querySelectorAll(".tab-btn").forEach(e=>{e.classList.remove("active")}),event.target.classList.add("active"),document.querySelectorAll(".tab-pane").forEach(e=>{e.classList.remove("active")}),document.getElementById(`${t}-tab`).classList.add("active")}function v(t,e){document.getElementById("modal-title").textContent=t,document.getElementById("modal-content").innerHTML=e,document.getElementById("modal-overlay").classList.add("active")}function d(){document.getElementById("modal-overlay").classList.remove("active")}function pe(t){const e=u.find(n=>n.id===t);if(e){const n=x(e.weather),a=e.reviews&&e.reviews.length>0?`
      <div class="event-reviews">
        <div class="reviews-header">
          <h4>Reviews (${e.reviews.length})</h4>
          <div class="rating-summary">
            <span class="overall-rating">${e.rating}</span>
            <div class="rating-stars">
              ${w(e.rating)}
            </div>
          </div>
        </div>
        ${e.reviews.map(s=>`
          <div class="review-item">
            <div class="review-header">
              <div class="reviewer-info">
                <img src="${s.avatar}" alt="${s.user}" class="reviewer-avatar">
                <span class="reviewer-name">${s.user}</span>
              </div>
              <div class="review-rating">${w(s.rating)}</div>
            </div>
            <p class="review-text">${s.text}</p>
            <div class="review-date">${r(s.date)}</div>
          </div>
        `).join("")}
      </div>
    `:"",i=`
      <div class="event-details">
        <h3>${e.title}</h3>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>📅 ${r(e.date)}</span>
          <span>⏰ ${e.time}</span>
          <span>📍 ${e.location}</span>
          <span>⭐ ${e.rating}</span>
          <span>${n} ${c(e.weather)}</span>
        </div>
        <p>${e.description}</p>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>👥 ${e.participants}/${e.maxParticipants} participants</span>
          <span>💰 ${e.cost}</span>
          <span>🏆 ${c(e.skillLevel)} level</span>
        </div>
        <p><strong>Organizer:</strong> ${e.organizer}</p>
        ${a}
        <div style="margin-top: 2rem;">
          <button class="btn btn-primary" onclick="joinEvent(${e.id}); closeModal();">Join Event</button>
          <button class="btn btn-secondary" onclick="saveEvent(${e.id}); closeModal();">Save Event</button>
          <button class="btn btn-secondary" onclick="shareEvent(${e.id});">Share</button>
          <button class="btn btn-secondary" onclick="writeReview(${e.id}); closeModal();">Write Review</button>
        </div>
      </div>
    `;v("Event Details",i)}}function w(t){let e="";for(let n=1;n<=5;n++)n<=t?e+='<span class="star active">⭐</span>':e+='<span class="star">⭐</span>';return e}function ve(t){const e=E.find(n=>n.id===t);if(e){const n=`
      <div class="watch-party-details">
        <h3>${e.title}</h3>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>🏆 ${e.game}</span>
          <span>📅 ${r(e.date)}</span>
          <span>⏰ ${e.time}</span>
        </div>
        <div class="event-meta" style="margin: 1rem 0;">
          <span>📍 ${e.location}</span>
          <span>👥 ${e.participants}/${e.maxParticipants} participants</span>
          <span>${e.type==="in-person"?"🏢":"💻"} ${c(e.type)}</span>
        </div>
        <p>${e.description}</p>
        <p><strong>Organizer:</strong> ${e.organizer}</p>
        <div style="margin-top: 2rem;">
          <button class="btn btn-primary" onclick="joinWatchParty(${e.id}); closeModal();">Join Party</button>
          <button class="btn btn-secondary" onclick="shareWatchParty(${e.id});">Share</button>
        </div>
      </div>
    `;v("Watch Party Details",n)}}function fe(t){o("Successfully joined the event!","success")}function ge(t){o("Event saved to your list!","success")}function he(t){o("Event link copied to clipboard!","success")}function ye(t){o("Successfully joined the watch party!","success")}function be(t){o("Watch party link copied to clipboard!","success")}function we(){v("Create Event",`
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
  `)}function $e(){v("Create Watch Party",`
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
  `)}function r(t){return new Date(t).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function c(t){return t.charAt(0).toUpperCase()+t.slice(1)}function o(t,e="info"){const n=document.getElementById("toast"),a=document.getElementById("toast-message");a.textContent=t,n.className=`toast ${e}`,n.classList.add("show"),setTimeout(()=>{n.classList.remove("show")},3e3)}function C(t){document.documentElement.setAttribute("data-theme",t),document.querySelectorAll(".theme-option").forEach(n=>{n.classList.remove("active")});const e=document.querySelector(`.theme-${t}`);e&&e.classList.add("active"),localStorage.setItem("preferred-theme",t),o(`Switched to ${t} theme!`,"success")}function I(t,e,n=2e3){let a=0;const i=e/(n/16),s=setInterval(()=>{a+=i,a>=e&&(a=e,clearInterval(s)),t.textContent=Math.floor(a)},16)}function Ee(){document.querySelectorAll(".stat-number").forEach((e,n)=>{const a=parseInt(e.textContent);e.textContent="0",setTimeout(()=>{I(e,a)},n*200)})}function xe(t,e=3){let n="";for(let a=0;a<e;a++)n+=`
      <div class="skeleton-card">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text" style="width: 60%;"></div>
      </div>
    `;t.innerHTML=n,setTimeout(()=>{t.id==="events-grid"&&h()},1500)}function Pe(){o("Profile picture updated!","success")}document.addEventListener("DOMContentLoaded",function(){const t=localStorage.getItem("preferred-theme")||"pink";C(t),document.querySelectorAll(".nav-link, .bottom-nav-item").forEach(e=>{e.addEventListener("click",function(n){n.preventDefault();const a=this.dataset.page;a&&y(a)})}),document.getElementById("modal-overlay").addEventListener("click",function(e){e.target===this&&d()}),document.addEventListener("submit",function(e){e.target.id==="create-event-form"&&(e.preventDefault(),o("Event created successfully!","success"),d(),h()),e.target.id==="create-watch-party-form"&&(e.preventDefault(),o("Watch party created successfully!","success"),d(),M()),e.target.id==="settings-form"&&(e.preventDefault(),o("Settings saved successfully!","success"))}),document.querySelectorAll(".filter-select, .filter-input").forEach(e=>{e.addEventListener("change",function(){const n=document.getElementById("events-grid");xe(n,4),o("Filters applied!","info")})}),document.addEventListener("submit",function(e){var n;if(e.target.id==="review-form"){e.preventDefault();const a=parseInt(e.target.dataset.eventId),i=((n=document.querySelector(".star.active:last-of-type"))==null?void 0:n.dataset.rating)||5,s=document.getElementById("review-text").value;s.trim()?Z(a,parseInt(i),s):o("Please write a review text","error")}}),document.addEventListener("click",function(e){if(e.target.classList.contains("star")&&e.target.closest("#star-rating")){const n=parseInt(e.target.dataset.rating);document.querySelectorAll("#star-rating .star").forEach((i,s)=>{s<n?i.classList.add("active"):i.classList.remove("active")})}}),y("home")});window.showPage=y;window.showProfileTab=me;window.showFriendsTab=N;window.showEventDetails=pe;window.showWatchPartyDetails=ve;window.joinEvent=fe;window.saveEvent=ge;window.shareEvent=he;window.joinWatchParty=ye;window.shareWatchParty=be;window.showCreateEvent=we;window.showCreateWatchParty=$e;window.closeModal=d;window.closeReviewModal=T;window.writeReview=Q;window.changeProfilePicture=Pe;window.setTheme=C;window.setAnalyticsTimeframe=Y;window.findMyLocation=H;window.toggleSatellite=G;window.showFindFriends=ae;window.searchFriends=ie;window.importContacts=se;window.findFromEvents=oe;window.viewFriendProfile=X;window.sendMessage=_;window.acceptFriendRequest=ee;window.declineFriendRequest=te;window.sendFriendRequest=ne;
//# sourceMappingURL=index-BBlhYI6Q.js.map
