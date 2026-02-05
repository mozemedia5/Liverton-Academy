// Curriculum & Circulars Page Script
document.addEventListener('DOMContentLoaded', async () => {
  const circularsContainer = document.getElementById('circularsContainer');
  let allCirculars = [];
  
  try {
    const response = await API.get('/api/circulars');
    allCirculars = response.data;
    
    renderCirculars(allCirculars);
    
    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => {
          b.classList.remove('active', 'bg-blue-600', 'text-white');
          b.classList.add('bg-white', 'text-gray-700');
        });
        btn.classList.add('active', 'bg-blue-600', 'text-white');
        btn.classList.remove('bg-white', 'text-gray-700');
        
        // Filter circulars
        const filter = btn.getAttribute('data-filter');
        const filtered = filter === 'all' 
          ? allCirculars 
          : allCirculars.filter(c => c.category === filter);
        
        renderCirculars(filtered);
      });
    });
    
  } catch (error) {
    circularsContainer.innerHTML = '<p class="text-red-600 col-span-2">Failed to load circulars</p>';
  }
});

function renderCirculars(circulars) {
  const container = document.getElementById('circularsContainer');
  
  if (circulars.length === 0) {
    container.innerHTML = '<p class="text-gray-600 col-span-2 text-center py-8">No circulars found</p>';
    return;
  }
  
  container.innerHTML = circulars.map((circular, index) => {
    const priorityColors = {
      high: 'bg-red-100 text-red-600',
      medium: 'bg-yellow-100 text-yellow-600',
      low: 'bg-green-100 text-green-600'
    };
    
    const categoryIcons = {
      Academic: 'fa-graduation-cap',
      Administration: 'fa-building',
      Events: 'fa-calendar-alt'
    };
    
    return `
      <div class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition animate-fade-in-up" 
           style="animation-delay: ${index * 0.1}s">
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center space-x-2">
            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <i class="fas ${categoryIcons[circular.category]} text-blue-600"></i>
            </div>
            <div>
              <span class="text-xs font-semibold text-gray-500">${circular.category}</span>
              <p class="text-sm text-gray-400">${formatDate(circular.date)}</p>
            </div>
          </div>
          <span class="px-3 py-1 ${priorityColors[circular.priority]} rounded-full text-xs font-semibold uppercase">
            ${circular.priority}
          </span>
        </div>
        
        <h3 class="text-xl font-bold text-gray-800 mb-2">${circular.title}</h3>
        <p class="text-gray-600 mb-4">${circular.content}</p>
        
        <div class="flex space-x-2">
          <button class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <i class="fas fa-download mr-2"></i>Download PDF
          </button>
          <button onclick="viewCircular(${circular.id})" 
                  class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function viewCircular(id) {
  Modal.create(
    'Circular Details',
    `
      <p class="mb-4">Full circular details would be displayed here.</p>
      <p class="text-sm text-gray-500">Circular ID: ${id}</p>
    `,
    [
      {
        label: 'Close',
        className: 'px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300',
        onclick: 'this.closest(".modal-backdrop").remove()'
      },
      {
        label: 'Download',
        className: 'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700',
        onclick: `Toast.success('Download started'); this.closest('.modal-backdrop').remove()`
      }
    ]
  );
}

window.viewCircular = viewCircular;
