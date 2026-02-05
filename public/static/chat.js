// Chat System Script
document.addEventListener('DOMContentLoaded', async () => {
  const contactsList = document.getElementById('contactsList');
  const messagesContainer = document.getElementById('messagesContainer');
  const messageInput = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatHeader = document.getElementById('chatHeader');
  const searchContacts = document.getElementById('searchContacts');
  
  let currentChat = null;
  let messages = {};
  
  // Mock contacts data
  const contacts = {
    teachers: [
      { id: 1, name: 'Mr. John Kamau', subject: 'Mathematics', status: 'online', avatar: 'JK' },
      { id: 2, name: 'Dr. Sarah Mwangi', subject: 'Physics', status: 'online', avatar: 'SM' },
      { id: 3, name: 'Ms. Grace Achieng', subject: 'English', status: 'offline', avatar: 'GA' },
      { id: 4, name: 'Mr. David Ochieng', subject: 'Computer Science', status: 'online', avatar: 'DO' }
    ],
    students: [
      { id: 101, name: 'Alice Wambui', form: 'Form 4A', status: 'online', avatar: 'AW' },
      { id: 102, name: 'Brian Otieno', form: 'Form 5 Science', status: 'offline', avatar: 'BO' },
      { id: 103, name: 'Catherine Njeri', form: 'Form 3B', status: 'online', avatar: 'CN' },
      { id: 104, name: 'Daniel Kipchoge', form: 'Form 6 Arts', status: 'online', avatar: 'DK' }
    ]
  };
  
  // Initialize with teachers
  renderContacts('teachers');
  
  // Contact type toggle
  document.querySelectorAll('[data-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      document.querySelectorAll('[data-type]').forEach(b => {
        b.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600', 'font-semibold');
        b.classList.add('text-gray-600');
      });
      btn.classList.add('text-blue-600', 'border-b-2', 'border-blue-600', 'font-semibold');
      btn.classList.remove('text-gray-600');
      
      const type = btn.getAttribute('data-type');
      renderContacts(type);
    });
  });
  
  // Search contacts
  searchContacts.addEventListener('input', debounce((e) => {
    const query = e.target.value.toLowerCase();
    const activeType = document.querySelector('[data-type].text-blue-600').getAttribute('data-type');
    const filtered = contacts[activeType].filter(c => 
      c.name.toLowerCase().includes(query)
    );
    renderContacts(activeType, filtered);
  }, 300));
  
  // Send message
  sendBtn.addEventListener('click', sendMessage);
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
  
  function renderContacts(type, filteredContacts = null) {
    const list = filteredContacts || contacts[type];
    
    contactsList.innerHTML = list.map(contact => `
      <div class="contact-item p-4 hover:bg-gray-50 cursor-pointer border-b transition"
           onclick="openChat('${type}', ${contact.id})">
        <div class="flex items-center space-x-3">
          <div class="relative">
            <div class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              ${contact.avatar}
            </div>
            <div class="absolute bottom-0 right-0 status-${contact.status}"></div>
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-gray-800 truncate">${contact.name}</p>
            <p class="text-sm text-gray-500 truncate">
              ${contact.subject || contact.form}
            </p>
          </div>
          ${contact.status === 'online' ? '<span class="text-xs text-green-600 font-semibold">Online</span>' : ''}
        </div>
      </div>
    `).join('');
  }
  
  function openChat(type, contactId) {
    const contact = contacts[type].find(c => c.id === contactId);
    currentChat = { type, contact };
    
    // Update chat header
    chatHeader.innerHTML = `
      <div class="flex items-center space-x-3">
        <div class="relative">
          <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
            ${contact.avatar}
          </div>
          <div class="absolute bottom-0 right-0 status-${contact.status}"></div>
        </div>
        <div>
          <div class="font-semibold text-gray-800">${contact.name}</div>
          <div class="text-sm text-gray-500">${contact.status === 'online' ? 'Online' : 'Offline'}</div>
        </div>
      </div>
      <div class="flex space-x-2">
        <button class="p-2 rounded-lg hover:bg-gray-100">
          <i class="fas fa-video text-gray-600"></i>
        </button>
        <button class="p-2 rounded-lg hover:bg-gray-100">
          <i class="fas fa-phone text-gray-600"></i>
        </button>
        <button class="p-2 rounded-lg hover:bg-gray-100">
          <i class="fas fa-ellipsis-v text-gray-600"></i>
        </button>
      </div>
    `;
    
    // Initialize messages if not exists
    if (!messages[contactId]) {
      messages[contactId] = [
        {
          text: `Hello! This is ${contact.name}. How can I help you today?`,
          sent: false,
          time: new Date(Date.now() - 3600000)
        }
      ];
    }
    
    renderMessages();
  }
  
  function renderMessages() {
    if (!currentChat) return;
    
    const chatMessages = messages[currentChat.contact.id] || [];
    
    messagesContainer.innerHTML = chatMessages.map(msg => {
      const messageClass = msg.sent ? 'message-sent' : 'message-received';
      const alignment = msg.sent ? 'justify-end' : 'justify-start';
      
      return `
        <div class="flex ${alignment} mb-4 animate-fade-in-up">
          <div class="${messageClass} message-bubble">
            <p class="text-sm">${msg.text}</p>
            <p class="${msg.sent ? 'text-blue-100' : 'text-gray-400'} text-xs mt-1">
              ${formatMessageTime(msg.time)}
            </p>
          </div>
        </div>
      `;
    }).join('');
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
  
  function sendMessage() {
    if (!currentChat || !messageInput.value.trim()) return;
    
    const message = {
      text: messageInput.value.trim(),
      sent: true,
      time: new Date()
    };
    
    if (!messages[currentChat.contact.id]) {
      messages[currentChat.contact.id] = [];
    }
    
    messages[currentChat.contact.id].push(message);
    messageInput.value = '';
    
    renderMessages();
    
    // Simulate response
    setTimeout(() => {
      messages[currentChat.contact.id].push({
        text: "Thank you for your message! I'll get back to you shortly.",
        sent: false,
        time: new Date()
      });
      renderMessages();
    }, 1500);
  }
  
  function formatMessageTime(date) {
    const now = new Date();
    const msgDate = new Date(date);
    const diff = now - msgDate;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return msgDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return msgDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  
  window.openChat = openChat;
});
