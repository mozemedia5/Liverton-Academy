// eLearning Dashboard Script
document.addEventListener('DOMContentLoaded', async () => {
  const coursesContainer = document.getElementById('coursesContainer');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('mainContent');
  
  // Sidebar toggle
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
      mainContent.classList.toggle('ml-64');
      mainContent.classList.toggle('ml-0');
    });
  }
  
  // Load courses
  try {
    const response = await API.get('/api/courses');
    const courses = response.data;
    
    renderCourses(courses);
  } catch (error) {
    coursesContainer.innerHTML = '<p class="text-red-600 col-span-3">Failed to load courses</p>';
  }
});

function renderCourses(courses) {
  const container = document.getElementById('coursesContainer');
  
  container.innerHTML = courses.map((course, index) => {
    const progressColor = course.progress >= 70 ? 'bg-green-500' : 
                         course.progress >= 40 ? 'bg-blue-500' : 'bg-orange-500';
    
    return `
      <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 animate-fade-in-up"
           style="animation-delay: ${index * 0.1}s">
        <div class="h-32 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
          <i class="fas fa-book-open text-white text-4xl"></i>
        </div>
        
        <div class="p-6">
          <div class="flex items-start justify-between mb-3">
            <h3 class="text-xl font-bold text-gray-800">${course.title}</h3>
            <span class="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs font-semibold">${course.form}</span>
          </div>
          
          <div class="flex items-center space-x-2 mb-3">
            <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <i class="fas fa-user-tie text-gray-600 text-sm"></i>
            </div>
            <div>
              <p class="text-sm text-gray-600">${course.teacher}</p>
              <p class="text-xs text-gray-400">${course.students} students</p>
            </div>
          </div>
          
          <p class="text-sm text-gray-600 mb-4">${course.description}</p>
          
          <div class="mb-3">
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-600">Progress</span>
              <span class="font-semibold text-gray-800">${course.progress}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill ${progressColor}" style="width: ${course.progress}%"></div>
            </div>
          </div>
          
          <button onclick="openCourse(${course.id})" 
                  class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <i class="fas fa-play mr-2"></i>Continue Learning
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openCourse(courseId) {
  Modal.create(
    'Course Content',
    `
      <div class="space-y-4">
        <p class="text-gray-600">Course materials and lessons would be displayed here.</p>
        
        <div class="bg-gray-50 p-4 rounded-lg">
          <h4 class="font-semibold text-gray-800 mb-2">Available Modules:</h4>
          <ul class="space-y-2">
            <li class="flex items-center space-x-2">
              <i class="fas fa-check-circle text-green-600"></i>
              <span class="text-gray-700">Module 1: Introduction</span>
            </li>
            <li class="flex items-center space-x-2">
              <i class="fas fa-check-circle text-green-600"></i>
              <span class="text-gray-700">Module 2: Fundamentals</span>
            </li>
            <li class="flex items-center space-x-2">
              <i class="fas fa-circle text-gray-300"></i>
              <span class="text-gray-700">Module 3: Advanced Topics</span>
            </li>
            <li class="flex items-center space-x-2">
              <i class="fas fa-circle text-gray-300"></i>
              <span class="text-gray-700">Module 4: Final Project</span>
            </li>
          </ul>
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
        label: 'Start Learning',
        className: 'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700',
        onclick: `Toast.success('Opening course content...'); this.closest('.modal-backdrop').remove()`
      }
    ]
  );
}

window.openCourse = openCourse;
