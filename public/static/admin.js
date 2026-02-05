// Admin Dashboard Script
document.addEventListener('DOMContentLoaded', async () => {
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('mainContent');
  const studentsTable = document.getElementById('studentsTable');
  
  // Sidebar toggle
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
      mainContent.classList.toggle('ml-64');
      mainContent.classList.toggle('ml-0');
    });
  }
  
  // Initialize counters
  initCounters();
  
  // Load students data
  try {
    const response = await API.get('/api/students');
    const students = response.data;
    renderStudentsTable(students);
  } catch (error) {
    studentsTable.innerHTML = '<tr><td colspan="5" class="text-center py-4 text-red-600">Failed to load students</td></tr>';
  }
  
  // Initialize charts
  initEnrollmentChart();
  initPerformanceChart();
  
  // Load stats
  loadDashboardStats();
});

function renderStudentsTable(students) {
  const table = document.getElementById('studentsTable');
  
  table.innerHTML = students.map(student => {
    const statusColor = student.status === 'online' ? 'text-green-600 bg-green-100' : 'text-gray-600 bg-gray-100';
    
    return `
      <tr class="hover:bg-gray-50 transition">
        <td class="px-6 py-4">
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              ${student.name.split(' ').map(n => n[0]).join('')}
            </div>
            <span class="font-medium text-gray-800">${student.name}</span>
          </div>
        </td>
        <td class="px-6 py-4 text-gray-600">${student.form}</td>
        <td class="px-6 py-4 text-gray-600">${student.stream}</td>
        <td class="px-6 py-4">
          <span class="px-3 py-1 ${statusColor} rounded-full text-xs font-semibold capitalize">
            ${student.status}
          </span>
        </td>
        <td class="px-6 py-4">
          <div class="flex space-x-2">
            <button onclick="viewStudent(${student.id})" 
                    class="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    title="View">
              <i class="fas fa-eye"></i>
            </button>
            <button onclick="editStudent(${student.id})" 
                    class="p-2 text-green-600 hover:bg-green-50 rounded transition"
                    title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button onclick="deleteStudent(${student.id})" 
                    class="p-2 text-red-600 hover:bg-red-50 rounded transition"
                    title="Delete">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function initEnrollmentChart() {
  const ctx = document.getElementById('enrollmentChart');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Student Enrollment',
        data: [750, 780, 800, 820, 835, 850],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          min: 700
        }
      }
    }
  });
}

function initPerformanceChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Math', 'English', 'Physics', 'Chemistry', 'Biology', 'Computer'],
      datasets: [{
        label: 'Average Score (%)',
        data: [85, 78, 82, 88, 80, 92],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(14, 165, 233, 0.8)'
        ]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}

async function loadDashboardStats() {
  try {
    const response = await API.get('/api/stats');
    const stats = response.data;
    
    // Stats are already displayed via counters
    console.log('Dashboard stats loaded:', stats);
  } catch (error) {
    console.error('Failed to load stats:', error);
  }
}

function viewStudent(id) {
  Modal.create(
    'Student Profile',
    `
      <div class="space-y-4">
        <div class="flex items-center space-x-4 mb-4">
          <div class="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            AW
          </div>
          <div>
            <h4 class="text-xl font-bold text-gray-800">Alice Wambui</h4>
            <p class="text-gray-600">Form 4A • Student ID: ${id}</p>
          </div>
        </div>
        
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-gray-50 p-3 rounded">
            <p class="text-sm text-gray-600">Email</p>
            <p class="font-semibold">alice.wambui@student.liverton.ac.ke</p>
          </div>
          <div class="bg-gray-50 p-3 rounded">
            <p class="text-sm text-gray-600">Phone</p>
            <p class="font-semibold">+254 712 345 678</p>
          </div>
          <div class="bg-gray-50 p-3 rounded">
            <p class="text-sm text-gray-600">Guardian</p>
            <p class="font-semibold">John Wambui</p>
          </div>
          <div class="bg-gray-50 p-3 rounded">
            <p class="text-sm text-gray-600">Enrollment Date</p>
            <p class="font-semibold">Jan 2023</p>
          </div>
        </div>
        
        <div class="bg-blue-50 p-4 rounded-lg">
          <h5 class="font-semibold text-gray-800 mb-2">Academic Performance</h5>
          <div class="space-y-2">
            <div class="flex justify-between">
              <span class="text-gray-600">Average Score</span>
              <span class="font-bold text-blue-600">87%</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Attendance</span>
              <span class="font-bold text-green-600">95%</span>
            </div>
          </div>
        </div>
      </div>
    `,
    [
      {
        label: 'Close',
        className: 'px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300',
        onclick: 'this.closest(".modal-backdrop").remove()'
      },
      {
        label: 'Edit Profile',
        className: 'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700',
        onclick: `editStudent(${id}); this.closest('.modal-backdrop').remove()`
      }
    ]
  );
}

function editStudent(id) {
  Modal.create(
    'Edit Student',
    `
      <form id="editStudentForm" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
          <input type="text" value="Alice Wambui" 
                 class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Form</label>
          <select class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Form 1</option>
            <option>Form 2</option>
            <option>Form 3</option>
            <option selected>Form 4</option>
            <option>Form 5</option>
            <option>Form 6</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Stream</label>
          <input type="text" value="A" 
                 class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Email</label>
          <input type="email" value="alice.wambui@student.liverton.ac.ke" 
                 class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
        </div>
      </form>
    `,
    [
      {
        label: 'Cancel',
        className: 'px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300',
        onclick: 'this.closest(".modal-backdrop").remove()'
      },
      {
        label: 'Save Changes',
        className: 'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700',
        onclick: `saveStudentEdit(${id}); this.closest('.modal-backdrop').remove()`
      }
    ]
  );
}

function deleteStudent(id) {
  Modal.create(
    'Delete Student',
    `
      <div class="text-center">
        <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="fas fa-exclamation-triangle text-3xl text-red-600"></i>
        </div>
        <p class="text-gray-700 mb-2">Are you sure you want to delete this student?</p>
        <p class="text-sm text-gray-500">This action cannot be undone.</p>
      </div>
    `,
    [
      {
        label: 'Cancel',
        className: 'px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300',
        onclick: 'this.closest(".modal-backdrop").remove()'
      },
      {
        label: 'Delete',
        className: 'px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700',
        onclick: `confirmDelete(${id}); this.closest('.modal-backdrop').remove()`
      }
    ]
  );
}

function saveStudentEdit(id) {
  Toast.success('Student information updated successfully');
}

function confirmDelete(id) {
  Toast.success('Student deleted successfully');
  // Reload table
  setTimeout(() => location.reload(), 1000);
}

window.viewStudent = viewStudent;
window.editStudent = editStudent;
window.deleteStudent = deleteStudent;
window.saveStudentEdit = saveStudentEdit;
window.confirmDelete = confirmDelete;
