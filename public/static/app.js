// Liverton Academy - Main JavaScript
// Toast Notification System
const Toast = {
  container: null,
  
  init() {
    this.container = document.getElementById('toastContainer');
  },
  
  show(message, type = 'info', duration = 3000) {
    if (!this.container) this.init();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type} text-white px-6 py-4 rounded-lg shadow-lg flex items-center space-x-3`;
    
    const icons = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      warning: 'fa-exclamation-triangle',
      info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
      <i class="fas ${icons[type]} text-xl"></i>
      <span class="flex-1">${message}</span>
      <button onclick="this.parentElement.remove()" class="hover:bg-white hover:bg-opacity-20 rounded p-1">
        <i class="fas fa-times"></i>
      </button>
    `;
    
    this.container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },
  
  success(message, duration) {
    this.show(message, 'success', duration);
  },
  
  error(message, duration) {
    this.show(message, 'error', duration);
  },
  
  warning(message, duration) {
    this.show(message, 'warning', duration);
  },
  
  info(message, duration) {
    this.show(message, 'info', duration);
  }
};

// Modal System
const Modal = {
  create(title, content, actions = []) {
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4';
    backdrop.onclick = (e) => {
      if (e.target === backdrop) backdrop.remove();
    };
    
    const modal = document.createElement('div');
    modal.className = 'bg-white rounded-lg shadow-2xl max-w-md w-full p-6 animate-fade-in-up';
    
    const actionsHTML = actions.map(action => 
      `<button 
        class="${action.className || 'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'}"
        onclick="${action.onclick}"
      >${action.label}</button>`
    ).join('');
    
    modal.innerHTML = `
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-2xl font-bold text-gray-800">${title}</h3>
        <button onclick="this.closest('.modal-backdrop').remove()" class="text-gray-500 hover:text-gray-700">
          <i class="fas fa-times text-xl"></i>
        </button>
      </div>
      <div class="mb-6 text-gray-600">
        ${content}
      </div>
      <div class="flex justify-end space-x-3">
        ${actionsHTML}
      </div>
    `;
    
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    
    return backdrop;
  }
};

// Loading Skeleton
const LoadingSkeleton = {
  create(type = 'card', count = 1) {
    const skeletons = {
      card: `
        <div class="bg-white p-6 rounded-lg shadow-lg animate-pulse">
          <div class="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div class="h-3 bg-gray-200 rounded w-full mb-2"></div>
          <div class="h-3 bg-gray-200 rounded w-5/6"></div>
        </div>
      `,
      list: `
        <div class="bg-white p-4 rounded-lg shadow animate-pulse">
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
            <div class="flex-1">
              <div class="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div class="h-2 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      `,
      table: `
        <tr class="animate-pulse">
          <td class="px-6 py-4"><div class="h-4 bg-gray-200 rounded"></div></td>
          <td class="px-6 py-4"><div class="h-4 bg-gray-200 rounded"></div></td>
          <td class="px-6 py-4"><div class="h-4 bg-gray-200 rounded"></div></td>
        </tr>
      `
    };
    
    return Array(count).fill(skeletons[type]).join('');
  }
};

// Counter Animation
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 16);
}

// Initialize counters on scroll
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        animateCounter(entry.target);
        entry.target.classList.add('counted');
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(counter => observer.observe(counter));
}

// Dark Mode Toggle
function initDarkMode() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  if (!darkModeToggle) return;
  
  const isDark = localStorage.getItem('darkMode') === 'true';
  if (isDark) {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun text-yellow-400"></i>';
  }
  
  darkModeToggle.addEventListener('click', () => {
    const isDarkNow = document.documentElement.classList.toggle('dark');
    document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDarkNow);
    
    darkModeToggle.innerHTML = isDarkNow 
      ? '<i class="fas fa-sun text-yellow-400"></i>'
      : '<i class="fas fa-moon text-gray-600"></i>';
    
    Toast.success(`${isDarkNow ? 'Dark' : 'Light'} mode activated`);
  });
}

// Mobile Menu Toggle
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.classList.add('shadow-xl');
    } else {
      navbar.classList.remove('shadow-xl');
    }
    
    lastScroll = currentScroll;
  });
}

// API Helper
const API = {
  async get(endpoint) {
    try {
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      Toast.error('Failed to fetch data');
      throw error;
    }
  },
  
  async post(endpoint, data) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      Toast.error('Failed to send data');
      throw error;
    }
  }
};

// Format Date
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// Format Time Ago
function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1
  };
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval !== 1 ? 's' : ''} ago`;
    }
  }
  
  return 'just now';
}

// Debounce Function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
  Toast.init();
  initCounters();
  initDarkMode();
  initMobileMenu();
  initNavbarScroll();
  
  // Show welcome message on home page
  if (window.location.pathname === '/') {
    setTimeout(() => {
      Toast.success('Welcome to Liverton Academy!', 4000);
    }, 1000);
  }
});

// Export for use in other files
window.Toast = Toast;
window.Modal = Modal;
window.LoadingSkeleton = LoadingSkeleton;
window.API = API;
window.formatDate = formatDate;
window.timeAgo = timeAgo;
window.debounce = debounce;
