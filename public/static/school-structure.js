// School Structure Page Script
document.addEventListener('DOMContentLoaded', async () => {
  const structureContainer = document.getElementById('structureContainer');
  const loading = document.getElementById('loading');
  
  try {
    const response = await API.get('/api/school-structure');
    const structures = response.data;
    
    // Hide loading
    loading.style.display = 'none';
    
    // Render structure cards
    structures.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'bg-white rounded-lg shadow-lg p-6 animate-fade-in-up';
      card.style.animationDelay = `${index * 0.1}s`;
      
      card.innerHTML = `
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-2xl font-bold text-gray-800">${item.form}</h3>
          <div class="flex space-x-2">
            ${item.streams.map(stream => 
              `<span class="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold">Stream ${stream}</span>`
            ).join('')}
          </div>
        </div>
        
        <div class="mb-4">
          <h4 class="text-sm font-semibold text-gray-600 mb-2">SUBJECTS OFFERED:</h4>
          <div class="flex flex-wrap gap-2">
            ${item.subjects.map(subject => 
              `<span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">${subject}</span>`
            ).join('')}
          </div>
        </div>
        
        <div class="pt-4 border-t">
          <div class="flex items-start space-x-2">
            <i class="fas fa-bullseye text-blue-600 mt-1"></i>
            <div>
              <h4 class="text-sm font-semibold text-gray-600">KEY FOCUS:</h4>
              <p class="text-gray-700">${item.focus}</p>
            </div>
          </div>
        </div>
      `;
      
      structureContainer.appendChild(card);
    });
    
  } catch (error) {
    loading.innerHTML = '<p class="text-red-600">Failed to load school structure</p>';
  }
});
