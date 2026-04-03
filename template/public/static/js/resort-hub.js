/**
 * ================================================
 * INTELLIGENT RESORT HUB - JavaScript
 * ================================================
 * Pure vanilla JavaScript for the hackathon MVP
 * Compatible with Django template integration
 */

// ================================================
// NAVIGATION & VIEW SWITCHING
// ================================================

/**
 * Switch between Guest, Manager, and Employee views
 */
function switchView(view) {
  const views = {
    guest: '/guest-hub.html',
    manager: '/manager-dashboard.html',
    employee: '/employee-dashboard.html'
  };
  
  if (views[view]) {
    window.location.href = views[view];
  }
}

/**
 * Logout and return to login page
 */
function logout() {
  // Clear any stored session data
  localStorage.removeItem('resortHubUser');
  sessionStorage.clear();
  
  // Redirect to login
  window.location.href = '/login.html';
}

// ================================================
// LOGIN PAGE FUNCTIONS
// ================================================

/**
 * Initialize login page interactions
 */
function initLoginPage() {
  // Tab switching
  const tabs = document.querySelectorAll('#authTabs .tab');
  const signinForm = document.getElementById('signinForm');
  const signupForm = document.getElementById('signupForm');
  const signinFooter = document.getElementById('signinFooter');
  const signupFooter = document.getElementById('signupFooter');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.dataset.tab;
      
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      // Show/hide forms
      if (targetTab === 'signin') {
        signinForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        signinFooter.classList.remove('hidden');
        signupFooter.classList.add('hidden');
      } else {
        signinForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        signinFooter.classList.add('hidden');
        signupFooter.classList.remove('hidden');
      }
    });
  });
  
  // Footer link handlers
  document.getElementById('showSignup')?.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('[data-tab="signup"]').click();
  });
  
  document.getElementById('showSignin')?.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('[data-tab="signin"]').click();
  });
  
  // Input type toggle (Email/Phone)
  const togglePills = document.querySelectorAll('.toggle-pills .toggle-pill');
  const inputLabel = document.getElementById('inputLabel');
  const emailInput = document.getElementById('emailInput');
  
  togglePills.forEach(pill => {
    pill.addEventListener('click', function() {
      togglePills.forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      
      const inputType = this.dataset.input;
      if (inputType === 'email') {
        inputLabel.textContent = 'Email Address';
        emailInput.type = 'email';
        emailInput.placeholder = 'guest@resort.com';
      } else {
        inputLabel.textContent = 'Phone Number';
        emailInput.type = 'tel';
        emailInput.placeholder = '+251 9XX XXX XXX';
      }
    });
  });
  
  // Password visibility toggle
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('passwordInput');
  
  togglePassword?.addEventListener('click', function() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // Update icon
    const icon = this.querySelector('svg');
    if (type === 'text') {
      icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    } else {
      icon.innerHTML = '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>';
    }
  });
  
  // Form submissions
  signinForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    handleLogin();
  });
  
  signupForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    handleSignup();
  });
}

/**
 * Handle login form submission
 */
function handleLogin() {
  // Store user session (for demo purposes)
  localStorage.setItem('resortHubUser', JSON.stringify({
    name: 'John Doe',
    room: '304',
    level: 4
  }));
  
  // Redirect to guest hub
  window.location.href = '/guest-hub.html';
}

/**
 * Handle signup form submission
 */
function handleSignup() {
  // For demo, just redirect to guest hub
  localStorage.setItem('resortHubUser', JSON.stringify({
    name: 'New Guest',
    room: '101',
    level: 1
  }));
  
  window.location.href = '/guest-hub.html';
}

/**
 * Login with Telebirr
 */
function loginWithTelebirr() {
  // Simulate Telebirr login
  alert('Redirecting to Telebirr authentication...');
  
  setTimeout(() => {
    localStorage.setItem('resortHubUser', JSON.stringify({
      name: 'Telebirr User',
      room: '205',
      level: 2
    }));
    window.location.href = '/guest-hub.html';
  }, 1000);
}

// ================================================
// MODAL FUNCTIONS
// ================================================

/**
 * Open a modal by ID
 */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

/**
 * Close a modal by ID
 */
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/**
 * Open service modal based on service type
 */
function openServiceModal(serviceType) {
  const modalMap = {
    spa: 'spaModal',
    restaurant: 'restaurantModal',
    fitness: 'fitnessModal',
    pool: 'poolModal'
  };
  
  const modalId = modalMap[serviceType];
  if (modalId) {
    openModal(modalId);
  }
}

/**
 * Open booking modal with service name
 */
function openBookingModal(serviceName) {
  const bookingTitle = document.getElementById('bookingTitle');
  if (bookingTitle) {
    bookingTitle.textContent = `Book: ${serviceName}`;
  }
  openModal('bookingModal');
}

/**
 * Open scanner modal
 */
function openScannerModal() {
  openModal('scannerModal');
}

// Close modal when clicking overlay
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const activeModal = document.querySelector('.modal-overlay.active');
    if (activeModal) {
      activeModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
});

// ================================================
// CHAT FUNCTIONS
// ================================================

let chatOpen = false;

/**
 * Toggle chat overlay visibility
 */
function toggleChat() {
  const chatContainer = document.getElementById('chatContainer');
  chatOpen = !chatOpen;
  
  if (chatOpen) {
    chatContainer.classList.add('active');
  } else {
    chatContainer.classList.remove('active');
  }
}

/**
 * Send a chat message
 */
function sendMessage() {
  const chatInput = document.getElementById('chatInput');
  const message = chatInput.value.trim();
  
  if (message) {
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I'd be happy to help you with that! Let me check our availability.",
        "Great choice! I can arrange that for you right away.",
        "Of course! Would you like me to add this to your itinerary?",
        "I've noted your request. Is there anything else I can assist with?"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      addChatMessage(randomResponse, 'bot');
    }, 1000);
  }
}

/**
 * Send a suggestion pill message
 */
function sendSuggestion(suggestion) {
  addChatMessage(suggestion, 'user');
  
  // Simulate AI response
  setTimeout(() => {
    let response = '';
    if (suggestion.includes('Spa')) {
      response = "Excellent choice! I've found a 15% discount on our signature African Stone Massage today. Would you like me to book it for you?";
    } else if (suggestion.includes('Dinner')) {
      response = "Our Savanna Fine Dining restaurant has availability at 7:30 PM tonight. Shall I make a reservation for you?";
    } else if (suggestion.includes('Garden')) {
      response = "The Secret Garden is beautiful this time of day! It's also your next scavenger hunt location. Would you like directions?";
    } else {
      response = "I'll help you with that right away!";
    }
    addChatMessage(response, 'bot');
  }, 800);
}

/**
 * Add a message to the chat
 */
function addChatMessage(message, sender) {
  const chatMessages = document.querySelector('.chat-messages');
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${sender}`;
  messageDiv.textContent = message;
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ================================================
// BOOKING FUNCTIONS
// ================================================

/**
 * Confirm a booking
 */
function confirmBooking(event) {
  event.preventDefault();
  
  // Show confirmation
  alert('Booking confirmed! You will receive a confirmation shortly.');
  closeModal('bookingModal');
  
  // Close service modals too
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
  document.body.style.overflow = '';
}

/**
 * Pay with Telebirr
 */
function payWithTelebirr() {
  alert('Redirecting to Telebirr payment...');
  
  setTimeout(() => {
    alert('Payment successful! Booking confirmed.');
    closeModal('bookingModal');
    document.querySelectorAll('.modal-overlay').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  }, 1500);
}

// ================================================
// MANAGER DASHBOARD FUNCTIONS
// ================================================

/**
 * Dismiss alert bar
 */
function dismissAlert() {
  const alertBar = document.getElementById('alertBar');
  if (alertBar) {
    alertBar.style.display = 'none';
  }
}

/**
 * Toggle QR station status
 */
function toggleStation(checkbox, stationName) {
  const status = checkbox.checked ? 'Live' : 'Inactive';
  console.log(`Station "${stationName}" is now ${status}`);
  
  // In production, this would send an API request
  // fetch('/api/stations/toggle', { method: 'POST', body: JSON.stringify({ station: stationName, active: checkbox.checked }) });
}

// ================================================
// EMPLOYEE DASHBOARD FUNCTIONS
// ================================================

/**
 * Respond to a mood alert
 */
function respondToAlert(roomNumber) {
  alert(`Opening response workflow for Room ${roomNumber}...`);
  
  // In production, this would open a detailed response modal or redirect to a response page
}

// ================================================
// UTILITY FUNCTIONS
// ================================================

/**
 * Format currency in Ethiopian Birr
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency: 'ETB',
    minimumFractionDigits: 0
  }).format(amount);
}

/**
 * Format time ago
 */
function timeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' min ago';
  
  return 'Just now';
}

// ================================================
// INITIALIZATION
// ================================================

document.addEventListener('DOMContentLoaded', function() {
  // Check if on login page
  if (document.getElementById('authTabs')) {
    initLoginPage();
  }
  
  // Initialize chat input enter key
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
  
  // Add drag and drop for kanban (basic implementation)
  const orderCards = document.querySelectorAll('.order-card[draggable="true"]');
  const kanbanColumns = document.querySelectorAll('.kanban-cards');
  
  orderCards.forEach(card => {
    card.addEventListener('dragstart', function(e) {
      e.dataTransfer.setData('text/plain', '');
      this.classList.add('dragging');
    });
    
    card.addEventListener('dragend', function() {
      this.classList.remove('dragging');
    });
  });
  
  kanbanColumns.forEach(column => {
    column.addEventListener('dragover', function(e) {
      e.preventDefault();
      this.classList.add('drag-over');
    });
    
    column.addEventListener('dragleave', function() {
      this.classList.remove('drag-over');
    });
    
    column.addEventListener('drop', function(e) {
      e.preventDefault();
      this.classList.remove('drag-over');
      const dragging = document.querySelector('.dragging');
      if (dragging) {
        this.appendChild(dragging);
        updateKanbanCount();
      }
    });
  });
});

/**
 * Update kanban column counts
 */
function updateKanbanCount() {
  const columns = document.querySelectorAll('.kanban-column');
  columns.forEach(column => {
    const count = column.querySelectorAll('.order-card').length;
    const countBadge = column.querySelector('.kanban-count');
    if (countBadge) {
      countBadge.textContent = count;
    }
  });
}

// Add drag-over styles
const style = document.createElement('style');
style.textContent = `
  .order-card.dragging {
    opacity: 0.5;
    transform: rotate(2deg);
  }
  .kanban-cards.drag-over {
    background: rgba(245, 158, 11, 0.1);
    border: 2px dashed var(--gold);
    border-radius: var(--radius);
  }
`;
document.head.appendChild(style);
