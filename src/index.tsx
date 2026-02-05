import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Enable CORS for API routes
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic({ root: './public' }))

// Mock data for demonstration
const mockData = {
  schoolStructure: [
    {
      form: 'Form 1',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'Kiswahili', 'Religious Education', 'Physical Education'],
      streams: ['A', 'B', 'C'],
      focus: 'Foundation building and basic skills'
    },
    {
      form: 'Form 2',
      subjects: ['Mathematics', 'English', 'Science', 'Geography', 'History', 'Kiswahili', 'Computer Studies'],
      streams: ['A', 'B', 'C'],
      focus: 'Intermediate skills and exploration'
    },
    {
      form: 'Form 3',
      subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'Geography', 'History', 'Business Studies'],
      streams: ['A', 'B'],
      focus: 'Specialization preparation'
    },
    {
      form: 'Form 4',
      subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'Geography', 'History', 'Business Studies'],
      streams: ['A', 'B'],
      focus: 'National exam preparation (KCSE)'
    },
    {
      form: 'Form 5',
      subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Computer Science', 'Economics', 'Business Studies'],
      streams: ['Science', 'Arts'],
      focus: 'Advanced level foundation'
    },
    {
      form: 'Form 6',
      subjects: ['Mathematics', 'English', 'Physics', 'Chemistry', 'Computer Science', 'Economics', 'Business Studies'],
      streams: ['Science', 'Arts'],
      focus: 'University preparation and certification'
    }
  ],
  circulars: [
    {
      id: 1,
      title: 'Term 1 Opening - Academic Year 2026',
      date: '2026-01-05',
      category: 'Academic',
      content: 'All students are expected to report by 8:00 AM on January 6th, 2026. Please ensure all fees are cleared.',
      priority: 'high'
    },
    {
      id: 2,
      title: 'Uniform Requirements Update',
      date: '2026-01-10',
      category: 'Administration',
      content: 'New uniform specifications for Form 1 & 2 students. Visit the school office for details.',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'STEM Week Activities',
      date: '2026-02-01',
      category: 'Events',
      content: 'Science, Technology, Engineering & Mathematics week scheduled for February 15-20. All students to participate.',
      priority: 'high'
    },
    {
      id: 4,
      title: 'Parent-Teacher Conference',
      date: '2026-02-15',
      category: 'Events',
      content: 'Mandatory parent-teacher meeting on February 28th to discuss student progress and upcoming exams.',
      priority: 'high'
    }
  ],
  courses: [
    {
      id: 1,
      title: 'Advanced Mathematics',
      teacher: 'Mr. John Kamau',
      form: 'Form 4',
      progress: 65,
      students: 45,
      description: 'Comprehensive mathematics covering algebra, calculus, and statistics',
      image: 'math.jpg'
    },
    {
      id: 2,
      title: 'Physics Laboratory',
      teacher: 'Dr. Sarah Mwangi',
      form: 'Form 5',
      progress: 42,
      students: 38,
      description: 'Hands-on physics experiments and theoretical concepts',
      image: 'physics.jpg'
    },
    {
      id: 3,
      title: 'English Literature',
      teacher: 'Ms. Grace Achieng',
      form: 'Form 3',
      progress: 78,
      students: 52,
      description: 'Exploring classic and contemporary literature',
      image: 'english.jpg'
    },
    {
      id: 4,
      title: 'Computer Science',
      teacher: 'Mr. David Ochieng',
      form: 'Form 6',
      progress: 55,
      students: 30,
      description: 'Programming, algorithms, and software development',
      image: 'computer.jpg'
    },
    {
      id: 5,
      title: 'Chemistry Lab',
      teacher: 'Dr. Mary Wanjiru',
      form: 'Form 4',
      progress: 60,
      students: 40,
      description: 'Practical chemistry and molecular science',
      image: 'chemistry.jpg'
    },
    {
      id: 6,
      title: 'Business Studies',
      teacher: 'Mr. Peter Mutua',
      form: 'Form 5',
      progress: 70,
      students: 35,
      description: 'Entrepreneurship, accounting, and business management',
      image: 'business.jpg'
    }
  ],
  students: [
    { id: 1, name: 'Alice Wambui', form: 'Form 4', stream: 'A', status: 'online' },
    { id: 2, name: 'Brian Otieno', form: 'Form 5', stream: 'Science', status: 'offline' },
    { id: 3, name: 'Catherine Njeri', form: 'Form 3', stream: 'B', status: 'online' },
    { id: 4, name: 'Daniel Kipchoge', form: 'Form 6', stream: 'Arts', status: 'online' }
  ],
  stats: {
    totalStudents: 850,
    totalTeachers: 45,
    totalCourses: 32,
    activeClasses: 18
  }
}

// API Routes
app.get('/api/school-structure', (c) => {
  return c.json({ success: true, data: mockData.schoolStructure })
})

app.get('/api/circulars', (c) => {
  return c.json({ success: true, data: mockData.circulars })
})

app.get('/api/courses', (c) => {
  return c.json({ success: true, data: mockData.courses })
})

app.get('/api/students', (c) => {
  return c.json({ success: true, data: mockData.students })
})

app.get('/api/stats', (c) => {
  return c.json({ success: true, data: mockData.stats })
})

// Main routes - serve HTML pages
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Liverton Academy - Quality Education, Digital Learning</title>
    <meta name="description" content="Liverton Academy - A modern school committed to excellence in education and digital learning">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Navigation -->
    <nav id="navbar" class="fixed w-full bg-white shadow-md z-50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-2xl font-bold text-blue-600">
                            <i class="fas fa-graduation-cap mr-2"></i>Liverton Academy
                        </h1>
                    </div>
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="/" class="text-gray-700 hover:text-blue-600 transition">Home</a>
                    <a href="/school-structure" class="text-gray-700 hover:text-blue-600 transition">School Structure</a>
                    <a href="/curriculum" class="text-gray-700 hover:text-blue-600 transition">Curriculum</a>
                    <a href="/elearning" class="text-gray-700 hover:text-blue-600 transition">eLearning</a>
                    <a href="/chat" class="text-gray-700 hover:text-blue-600 transition">Chat</a>
                    <a href="/admin" class="text-gray-700 hover:text-blue-600 transition">Admin</a>
                </div>
                <div class="flex items-center space-x-4">
                    <button id="darkModeToggle" class="p-2 rounded-lg hover:bg-gray-100 transition">
                        <i class="fas fa-moon text-gray-600"></i>
                    </button>
                    <button id="mobileMenuBtn" class="md:hidden p-2 rounded-lg hover:bg-gray-100">
                        <i class="fas fa-bars text-gray-600"></i>
                    </button>
                </div>
            </div>
        </div>
        <!-- Mobile menu -->
        <div id="mobileMenu" class="hidden md:hidden bg-white border-t">
            <div class="px-2 pt-2 pb-3 space-y-1">
                <a href="/" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">Home</a>
                <a href="/school-structure" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">School Structure</a>
                <a href="/curriculum" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">Curriculum</a>
                <a href="/elearning" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">eLearning</a>
                <a href="/chat" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">Chat</a>
                <a href="/admin" class="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-md">Admin</a>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-20 pb-32 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white overflow-hidden">
        <div class="absolute inset-0 bg-black opacity-20"></div>
        <div class="absolute inset-0 bg-pattern"></div>
        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <div class="text-center animate-fade-in-up">
                <h1 class="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                    Welcome to Liverton Academy
                </h1>
                <p class="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                    Where Excellence Meets Innovation in Education
                </p>
                <p class="text-lg mb-12 text-blue-50 max-w-2xl mx-auto">
                    Empowering students through quality education, digital learning, and experienced mentorship
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="/school-structure" class="btn-primary px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition transform hover:scale-105 shadow-lg">
                        <i class="fas fa-school mr-2"></i>Explore School
                    </a>
                    <a href="/elearning" class="btn-secondary px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold text-lg hover:bg-blue-400 transition transform hover:scale-105 shadow-lg border-2 border-white">
                        <i class="fas fa-book-reader mr-2"></i>Start Learning
                    </a>
                </div>
            </div>
        </div>
        <div class="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#F9FAFB"/>
            </svg>
        </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-800 mb-4">Why Choose Liverton Academy?</h2>
                <p class="text-xl text-gray-600">Excellence in education through modern learning approaches</p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div class="feature-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                    <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                        <i class="fas fa-award text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-3">Quality Education</h3>
                    <p class="text-gray-600">Comprehensive curriculum designed for academic excellence and real-world application</p>
                </div>
                <div class="feature-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                        <i class="fas fa-laptop-code text-3xl text-green-600"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-3">Digital Learning</h3>
                    <p class="text-gray-600">Modern eLearning platform with interactive content and 24/7 access to resources</p>
                </div>
                <div class="feature-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                    <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                        <i class="fas fa-chalkboard-teacher text-3xl text-purple-600"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-3">Experienced Teachers</h3>
                    <p class="text-gray-600">Highly qualified educators dedicated to nurturing each student's potential</p>
                </div>
                <div class="feature-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
                    <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                        <i class="fas fa-trophy text-3xl text-orange-600"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 mb-3">Student Success</h3>
                    <p class="text-gray-600">Track record of outstanding academic performance and university placements</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 bg-blue-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-4 gap-8 text-center">
                <div class="stat-item">
                    <div class="text-5xl font-bold mb-2 counter" data-target="850">0</div>
                    <div class="text-blue-100 text-lg">Students Enrolled</div>
                </div>
                <div class="stat-item">
                    <div class="text-5xl font-bold mb-2 counter" data-target="45">0</div>
                    <div class="text-blue-100 text-lg">Qualified Teachers</div>
                </div>
                <div class="stat-item">
                    <div class="text-5xl font-bold mb-2 counter" data-target="32">0</div>
                    <div class="text-blue-100 text-lg">Courses Offered</div>
                </div>
                <div class="stat-item">
                    <div class="text-5xl font-bold mb-2 counter" data-target="18">0</div>
                    <div class="text-blue-100 text-lg">Active Classes</div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl font-bold mb-6">Ready to Join Liverton Academy?</h2>
            <p class="text-xl mb-8 text-blue-100">Start your journey towards academic excellence today</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/school-structure" class="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-lg">
                    Learn More
                </a>
                <a href="/elearning" class="px-8 py-4 bg-blue-700 text-white rounded-lg font-semibold text-lg hover:bg-blue-800 transition shadow-lg border-2 border-white">
                    Access eLearning
                </a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-4 gap-8">
                <div>
                    <h3 class="text-xl font-bold mb-4">
                        <i class="fas fa-graduation-cap mr-2"></i>Liverton Academy
                    </h3>
                    <p class="text-gray-400">Excellence in education through innovation and dedication</p>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Quick Links</h4>
                    <ul class="space-y-2">
                        <li><a href="/school-structure" class="text-gray-400 hover:text-white transition">School Structure</a></li>
                        <li><a href="/curriculum" class="text-gray-400 hover:text-white transition">Curriculum</a></li>
                        <li><a href="/elearning" class="text-gray-400 hover:text-white transition">eLearning</a></li>
                        <li><a href="/admin" class="text-gray-400 hover:text-white transition">Admin Portal</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Contact</h4>
                    <ul class="space-y-2 text-gray-400">
                        <li><i class="fas fa-phone mr-2"></i>+254 712 345 678</li>
                        <li><i class="fas fa-envelope mr-2"></i>info@liverton.ac.ke</li>
                        <li><i class="fas fa-map-marker-alt mr-2"></i>Nairobi, Kenya</li>
                    </ul>
                </div>
                <div>
                    <h4 class="text-lg font-semibold mb-4">Follow Us</h4>
                    <div class="flex space-x-4">
                        <a href="#" class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-300 transition">
                            <i class="fab fa-twitter"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-500 transition">
                            <i class="fab fa-youtube"></i>
                        </a>
                        <a href="#" class="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition">
                            <i class="fab fa-instagram"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2026 Liverton Academy. All rights reserved. | Built with excellence</p>
            </div>
        </div>
    </footer>

    <!-- Toast Notification Container -->
    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>

    <script src="/static/app.js"></script>
</body>
</html>
  `)
})

// School Structure Page
app.get('/school-structure', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>School Structure - Liverton Academy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Navigation (same as home) -->
    <nav id="navbar" class="fixed w-full bg-white shadow-md z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <h1 class="text-2xl font-bold text-blue-600">
                        <i class="fas fa-graduation-cap mr-2"></i>Liverton Academy
                    </h1>
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="/" class="text-gray-700 hover:text-blue-600">Home</a>
                    <a href="/school-structure" class="text-blue-600 font-semibold">School Structure</a>
                    <a href="/curriculum" class="text-gray-700 hover:text-blue-600">Curriculum</a>
                    <a href="/elearning" class="text-gray-700 hover:text-blue-600">eLearning</a>
                    <a href="/chat" class="text-gray-700 hover:text-blue-600">Chat</a>
                    <a href="/admin" class="text-gray-700 hover:text-blue-600">Admin</a>
                </div>
                <button id="darkModeToggle" class="p-2 rounded-lg hover:bg-gray-100">
                    <i class="fas fa-moon text-gray-600"></i>
                </button>
            </div>
        </div>
    </nav>

    <!-- Page Header -->
    <section class="pt-24 pb-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">School Structure</h1>
            <p class="text-xl text-blue-100">Comprehensive curriculum from Form 1 to Form 6</p>
        </div>
    </section>

    <!-- Main Content -->
    <section class="py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Loading skeleton -->
            <div id="loading" class="space-y-4">
                <div class="animate-pulse">
                    <div class="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div class="h-32 bg-gray-200 rounded mb-4"></div>
                </div>
            </div>

            <!-- Structure Cards -->
            <div id="structureContainer" class="grid gap-8"></div>

            <!-- Academic Calendar -->
            <div class="mt-16">
                <h2 class="text-3xl font-bold text-gray-800 mb-8">Academic Calendar 2026</h2>
                <div class="bg-white rounded-lg shadow-lg overflow-hidden">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-blue-600 text-white">
                            <tr>
                                <th class="px-6 py-4 text-left text-sm font-semibold">Term</th>
                                <th class="px-6 py-4 text-left text-sm font-semibold">Opening Date</th>
                                <th class="px-6 py-4 text-left text-sm font-semibold">Closing Date</th>
                                <th class="px-6 py-4 text-left text-sm font-semibold">Duration</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 text-gray-800 font-medium">Term 1</td>
                                <td class="px-6 py-4 text-gray-600">January 6, 2026</td>
                                <td class="px-6 py-4 text-gray-600">April 3, 2026</td>
                                <td class="px-6 py-4 text-gray-600">13 weeks</td>
                            </tr>
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 text-gray-800 font-medium">Term 2</td>
                                <td class="px-6 py-4 text-gray-600">May 5, 2026</td>
                                <td class="px-6 py-4 text-gray-600">August 7, 2026</td>
                                <td class="px-6 py-4 text-gray-600">14 weeks</td>
                            </tr>
                            <tr class="hover:bg-gray-50">
                                <td class="px-6 py-4 text-gray-800 font-medium">Term 3</td>
                                <td class="px-6 py-4 text-gray-600">September 8, 2026</td>
                                <td class="px-6 py-4 text-gray-600">November 20, 2026</td>
                                <td class="px-6 py-4 text-gray-600">11 weeks</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Requirements -->
            <div class="mt-16">
                <h2 class="text-3xl font-bold text-gray-800 mb-8">Term Requirements</h2>
                <div class="grid md:grid-cols-3 gap-6">
                    <div class="bg-white p-6 rounded-lg shadow-lg">
                        <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                            <i class="fas fa-tshirt text-2xl text-blue-600"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">Uniform</h3>
                        <ul class="text-gray-600 space-y-2">
                            <li>• Complete school uniform</li>
                            <li>• Sports kit</li>
                            <li>• School tie and badge</li>
                            <li>• Black leather shoes</li>
                        </ul>
                    </div>
                    <div class="bg-white p-6 rounded-lg shadow-lg">
                        <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                            <i class="fas fa-book text-2xl text-green-600"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">Books & Materials</h3>
                        <ul class="text-gray-600 space-y-2">
                            <li>• Subject textbooks</li>
                            <li>• Exercise books</li>
                            <li>• Writing materials</li>
                            <li>• Scientific calculator</li>
                        </ul>
                    </div>
                    <div class="bg-white p-6 rounded-lg shadow-lg">
                        <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                            <i class="fas fa-clipboard-list text-2xl text-purple-600"></i>
                        </div>
                        <h3 class="text-xl font-bold text-gray-800 mb-3">Documents</h3>
                        <ul class="text-gray-600 space-y-2">
                            <li>• Birth certificate copy</li>
                            <li>• Previous report forms</li>
                            <li>• Medical records</li>
                            <li>• Parent ID copies</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12 mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2026 Liverton Academy. All rights reserved.</p>
        </div>
    </footer>

    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>
    <script src="/static/app.js"></script>
    <script src="/static/school-structure.js"></script>
</body>
</html>
  `)
})

// Curriculum Page
app.get('/curriculum', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Curriculum & Circulars - Liverton Academy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Navigation -->
    <nav id="navbar" class="fixed w-full bg-white shadow-md z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <h1 class="text-2xl font-bold text-blue-600">
                        <i class="fas fa-graduation-cap mr-2"></i>Liverton Academy
                    </h1>
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="/" class="text-gray-700 hover:text-blue-600">Home</a>
                    <a href="/school-structure" class="text-gray-700 hover:text-blue-600">School Structure</a>
                    <a href="/curriculum" class="text-blue-600 font-semibold">Curriculum</a>
                    <a href="/elearning" class="text-gray-700 hover:text-blue-600">eLearning</a>
                    <a href="/chat" class="text-gray-700 hover:text-blue-600">Chat</a>
                    <a href="/admin" class="text-gray-700 hover:text-blue-600">Admin</a>
                </div>
                <button id="darkModeToggle" class="p-2 rounded-lg hover:bg-gray-100">
                    <i class="fas fa-moon text-gray-600"></i>
                </button>
            </div>
        </div>
    </nav>

    <!-- Page Header -->
    <section class="pt-24 pb-12 bg-gradient-to-r from-green-600 to-teal-600 text-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Curriculum & Circulars</h1>
            <p class="text-xl text-green-100">Stay updated with academic announcements and requirements</p>
        </div>
    </section>

    <!-- Main Content -->
    <section class="py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Filter -->
            <div class="mb-8 flex flex-wrap gap-4">
                <button class="filter-btn active px-4 py-2 rounded-lg bg-blue-600 text-white" data-filter="all">
                    All Circulars
                </button>
                <button class="filter-btn px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100" data-filter="Academic">
                    Academic
                </button>
                <button class="filter-btn px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100" data-filter="Administration">
                    Administration
                </button>
                <button class="filter-btn px-4 py-2 rounded-lg bg-white text-gray-700 hover:bg-gray-100" data-filter="Events">
                    Events
                </button>
            </div>

            <!-- Circulars Grid -->
            <div id="circularsContainer" class="grid md:grid-cols-2 gap-6"></div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-800 text-white py-12 mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p>&copy; 2026 Liverton Academy. All rights reserved.</p>
        </div>
    </footer>

    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>
    <script src="/static/app.js"></script>
    <script src="/static/curriculum.js"></script>
</body>
</html>
  `)
})

// eLearning Dashboard
app.get('/elearning', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>eLearning Dashboard - Liverton Academy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Top Navigation -->
    <nav class="fixed w-full bg-white shadow-md z-50">
        <div class="max-w-full px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <button id="sidebarToggle" class="mr-4 p-2 rounded-lg hover:bg-gray-100">
                        <i class="fas fa-bars text-gray-600"></i>
                    </button>
                    <h1 class="text-2xl font-bold text-blue-600">
                        <i class="fas fa-graduation-cap mr-2"></i>eLearning
                    </h1>
                </div>
                <div class="flex items-center space-x-4">
                    <div class="relative">
                        <input type="text" placeholder="Search courses..." class="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
                    </div>
                    <button class="p-2 rounded-lg hover:bg-gray-100 relative">
                        <i class="fas fa-bell text-gray-600"></i>
                        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        JD
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <div class="flex pt-16">
        <!-- Sidebar -->
        <aside id="sidebar" class="fixed left-0 top-16 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-40">
            <nav class="p-4">
                <ul class="space-y-2">
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 font-semibold">
                            <i class="fas fa-home"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-book"></i>
                            <span>My Courses</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-file-alt"></i>
                            <span>Notes</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-tasks"></i>
                            <span>Assignments</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Schedule</span>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-chart-line"></i>
                            <span>Progress</span>
                        </a>
                    </li>
                    <li>
                        <a href="/" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-arrow-left"></i>
                            <span>Back to Home</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </aside>

        <!-- Main Content -->
        <main id="mainContent" class="flex-1 ml-64 p-8 transition-all duration-300">
            <!-- Welcome Section -->
            <div class="mb-8">
                <h2 class="text-3xl font-bold text-gray-800 mb-2">Welcome back, Student!</h2>
                <p class="text-gray-600">Continue your learning journey</p>
            </div>

            <!-- Stats Cards -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-2">
                        <div class="text-2xl font-bold text-gray-800">6</div>
                        <i class="fas fa-book text-blue-600 text-2xl"></i>
                    </div>
                    <p class="text-gray-600">Active Courses</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-2">
                        <div class="text-2xl font-bold text-gray-800">12</div>
                        <i class="fas fa-tasks text-green-600 text-2xl"></i>
                    </div>
                    <p class="text-gray-600">Assignments</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-2">
                        <div class="text-2xl font-bold text-gray-800">85%</div>
                        <i class="fas fa-chart-line text-purple-600 text-2xl"></i>
                    </div>
                    <p class="text-gray-600">Avg. Progress</p>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-2">
                        <div class="text-2xl font-bold text-gray-800">24</div>
                        <i class="fas fa-clock text-orange-600 text-2xl"></i>
                    </div>
                    <p class="text-gray-600">Hours This Week</p>
                </div>
            </div>

            <!-- Course Cards -->
            <div class="mb-8">
                <h3 class="text-2xl font-bold text-gray-800 mb-4">My Courses</h3>
                <div id="coursesContainer" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
            </div>

            <!-- Recent Activity -->
            <div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <div class="space-y-4">
                        <div class="flex items-start space-x-4 pb-4 border-b">
                            <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-check text-green-600"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-semibold">Completed Assignment</p>
                                <p class="text-gray-600 text-sm">Mathematics - Calculus Problem Set</p>
                                <p class="text-gray-400 text-xs mt-1">2 hours ago</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4 pb-4 border-b">
                            <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-book-open text-blue-600"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-semibold">Started New Lesson</p>
                                <p class="text-gray-600 text-sm">Physics - Thermodynamics Chapter 3</p>
                                <p class="text-gray-400 text-xs mt-1">5 hours ago</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4">
                            <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-trophy text-purple-600"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-semibold">Achievement Unlocked</p>
                                <p class="text-gray-600 text-sm">Completed 10 lessons in Computer Science</p>
                                <p class="text-gray-400 text-xs mt-1">1 day ago</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>
    <script src="/static/app.js"></script>
    <script src="/static/elearning.js"></script>
</body>
</html>
  `)
})

// Chat System
app.get('/chat', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Chat - Liverton Academy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-100 h-screen overflow-hidden">
    <!-- Top Navigation -->
    <nav class="fixed w-full bg-white shadow-md z-50">
        <div class="max-w-full px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <h1 class="text-2xl font-bold text-blue-600">
                        <i class="fas fa-comments mr-2"></i>Chat
                    </h1>
                </div>
                <div class="flex items-center space-x-4">
                    <a href="/" class="px-4 py-2 text-gray-700 hover:text-blue-600">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                    <a href="/elearning" class="px-4 py-2 text-gray-700 hover:text-blue-600">
                        <i class="fas fa-book mr-2"></i>eLearning
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <div class="flex h-screen pt-16">
        <!-- Contacts Sidebar -->
        <div class="w-80 bg-white border-r flex flex-col">
            <!-- Search -->
            <div class="p-4 border-b">
                <div class="relative">
                    <input type="text" id="searchContacts" placeholder="Search conversations..." 
                           class="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
                </div>
            </div>

            <!-- Contact Types -->
            <div class="flex border-b">
                <button class="flex-1 py-3 text-blue-600 border-b-2 border-blue-600 font-semibold" data-type="teachers">
                    Teachers
                </button>
                <button class="flex-1 py-3 text-gray-600 hover:text-blue-600" data-type="students">
                    Students
                </button>
            </div>

            <!-- Contacts List -->
            <div id="contactsList" class="flex-1 overflow-y-auto">
                <!-- Contacts will be loaded here -->
            </div>
        </div>

        <!-- Chat Area -->
        <div class="flex-1 flex flex-col">
            <!-- Chat Header -->
            <div id="chatHeader" class="bg-white p-4 border-b flex items-center justify-between">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-gray-600"></i>
                    </div>
                    <div>
                        <div class="font-semibold text-gray-800">Select a conversation</div>
                        <div class="text-sm text-gray-500">Click on a contact to start chatting</div>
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
            </div>

            <!-- Messages Container -->
            <div id="messagesContainer" class="flex-1 overflow-y-auto p-4 bg-gray-50">
                <div class="flex items-center justify-center h-full text-gray-400">
                    <div class="text-center">
                        <i class="fas fa-comments text-6xl mb-4"></i>
                        <p class="text-xl">Select a conversation to start messaging</p>
                    </div>
                </div>
            </div>

            <!-- Message Input -->
            <div class="bg-white p-4 border-t">
                <div class="flex items-center space-x-2">
                    <button class="p-2 rounded-lg hover:bg-gray-100">
                        <i class="fas fa-paperclip text-gray-600"></i>
                    </button>
                    <button class="p-2 rounded-lg hover:bg-gray-100">
                        <i class="fas fa-image text-gray-600"></i>
                    </button>
                    <input type="text" id="messageInput" placeholder="Type a message..." 
                           class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <button id="sendBtn" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>
    <script src="/static/app.js"></script>
    <script src="/static/chat.js"></script>
</body>
</html>
  `)
})

// Admin Panel
app.get('/admin', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - Liverton Academy</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <link href="/static/styles.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
    <!-- Top Navigation -->
    <nav class="fixed w-full bg-white shadow-md z-50">
        <div class="max-w-full px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <button id="sidebarToggle" class="mr-4 p-2 rounded-lg hover:bg-gray-100">
                        <i class="fas fa-bars text-gray-600"></i>
                    </button>
                    <h1 class="text-2xl font-bold text-blue-600">
                        <i class="fas fa-shield-alt mr-2"></i>Admin Dashboard
                    </h1>
                </div>
                <div class="flex items-center space-x-4">
                    <button class="p-2 rounded-lg hover:bg-gray-100 relative">
                        <i class="fas fa-bell text-gray-600"></i>
                        <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <div class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                        AD
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <div class="flex pt-16">
        <!-- Sidebar -->
        <aside id="sidebar" class="fixed left-0 top-16 h-full w-64 bg-white shadow-lg z-40">
            <nav class="p-4">
                <ul class="space-y-2">
                    <li>
                        <a href="#dashboard" class="flex items-center space-x-3 px-4 py-3 rounded-lg bg-blue-50 text-blue-600 font-semibold">
                            <i class="fas fa-chart-line"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>
                    <li>
                        <a href="#students" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-user-graduate"></i>
                            <span>Students</span>
                        </a>
                    </li>
                    <li>
                        <a href="#teachers" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-chalkboard-teacher"></i>
                            <span>Teachers</span>
                        </a>
                    </li>
                    <li>
                        <a href="#courses" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-book"></i>
                            <span>Courses</span>
                        </a>
                    </li>
                    <li>
                        <a href="#structure" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-sitemap"></i>
                            <span>School Structure</span>
                        </a>
                    </li>
                    <li>
                        <a href="#circulars" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-bullhorn"></i>
                            <span>Circulars</span>
                        </a>
                    </li>
                    <li>
                        <a href="#calendar" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Academic Calendar</span>
                        </a>
                    </li>
                    <li>
                        <a href="#settings" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-cog"></i>
                            <span>Settings</span>
                        </a>
                    </li>
                    <li>
                        <a href="/" class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50">
                            <i class="fas fa-home"></i>
                            <span>Back to Home</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </aside>

        <!-- Main Content -->
        <main id="mainContent" class="flex-1 ml-64 p-8">
            <!-- Stats Cards -->
            <div class="grid md:grid-cols-4 gap-6 mb-8">
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <p class="text-gray-600 text-sm">Total Students</p>
                            <p class="text-3xl font-bold text-gray-800 counter" data-target="850">0</p>
                        </div>
                        <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <i class="fas fa-user-graduate text-2xl text-blue-600"></i>
                        </div>
                    </div>
                    <div class="flex items-center text-sm">
                        <span class="text-green-600 font-semibold">↑ 12%</span>
                        <span class="text-gray-500 ml-2">vs last term</span>
                    </div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <p class="text-gray-600 text-sm">Total Teachers</p>
                            <p class="text-3xl font-bold text-gray-800 counter" data-target="45">0</p>
                        </div>
                        <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <i class="fas fa-chalkboard-teacher text-2xl text-green-600"></i>
                        </div>
                    </div>
                    <div class="flex items-center text-sm">
                        <span class="text-green-600 font-semibold">↑ 3</span>
                        <span class="text-gray-500 ml-2">new hires</span>
                    </div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <p class="text-gray-600 text-sm">Active Courses</p>
                            <p class="text-3xl font-bold text-gray-800 counter" data-target="32">0</p>
                        </div>
                        <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <i class="fas fa-book text-2xl text-purple-600"></i>
                        </div>
                    </div>
                    <div class="flex items-center text-sm">
                        <span class="text-blue-600 font-semibold">100%</span>
                        <span class="text-gray-500 ml-2">completion</span>
                    </div>
                </div>

                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <p class="text-gray-600 text-sm">Avg. Performance</p>
                            <p class="text-3xl font-bold text-gray-800">87%</p>
                        </div>
                        <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                            <i class="fas fa-chart-line text-2xl text-orange-600"></i>
                        </div>
                    </div>
                    <div class="flex items-center text-sm">
                        <span class="text-green-600 font-semibold">↑ 5%</span>
                        <span class="text-gray-500 ml-2">improvement</span>
                    </div>
                </div>
            </div>

            <!-- Charts -->
            <div class="grid md:grid-cols-2 gap-6 mb-8">
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Student Enrollment Trend</h3>
                    <canvas id="enrollmentChart"></canvas>
                </div>
                <div class="bg-white p-6 rounded-lg shadow-lg">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Performance by Subject</h3>
                    <canvas id="performanceChart"></canvas>
                </div>
            </div>

            <!-- Recent Activity & Quick Actions -->
            <div class="grid md:grid-cols-2 gap-6 mb-8">
                <!-- Recent Activity -->
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
                    <div class="space-y-4">
                        <div class="flex items-start space-x-3 pb-3 border-b">
                            <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-user-plus text-green-600 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-medium">New student enrolled</p>
                                <p class="text-gray-500 text-sm">Alice Wambui - Form 4A</p>
                                <p class="text-gray-400 text-xs">2 hours ago</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3 pb-3 border-b">
                            <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-bullhorn text-blue-600 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-medium">Circular published</p>
                                <p class="text-gray-500 text-sm">Term 1 Opening Notice</p>
                                <p class="text-gray-400 text-xs">5 hours ago</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                <i class="fas fa-calendar-check text-purple-600 text-sm"></i>
                            </div>
                            <div class="flex-1">
                                <p class="text-gray-800 font-medium">Event scheduled</p>
                                <p class="text-gray-500 text-sm">Parent-Teacher Conference</p>
                                <p class="text-gray-400 text-xs">1 day ago</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="bg-white rounded-lg shadow-lg p-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
                    <div class="grid grid-cols-2 gap-4">
                        <button class="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-center">
                            <i class="fas fa-user-plus text-2xl text-blue-600 mb-2"></i>
                            <p class="text-sm font-semibold text-gray-700">Add Student</p>
                        </button>
                        <button class="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition text-center">
                            <i class="fas fa-chalkboard-teacher text-2xl text-green-600 mb-2"></i>
                            <p class="text-sm font-semibold text-gray-700">Add Teacher</p>
                        </button>
                        <button class="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition text-center">
                            <i class="fas fa-bullhorn text-2xl text-purple-600 mb-2"></i>
                            <p class="text-sm font-semibold text-gray-700">Post Circular</p>
                        </button>
                        <button class="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition text-center">
                            <i class="fas fa-calendar-alt text-2xl text-orange-600 mb-2"></i>
                            <p class="text-sm font-semibold text-gray-700">Add Event</p>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Data Tables -->
            <div class="bg-white rounded-lg shadow-lg p-6">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-bold text-gray-800">Students Management</h3>
                    <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        <i class="fas fa-plus mr-2"></i>Add New
                    </button>
                </div>
                <div class="overflow-x-auto">
                    <table class="min-w-full divide-y divide-gray-200">
                        <thead class="bg-gray-50">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Form</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stream</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="studentsTable" class="bg-white divide-y divide-gray-200">
                            <!-- Students will be loaded here -->
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>

    <div id="toastContainer" class="fixed top-20 right-4 z-50 space-y-2"></div>
    <script src="/static/app.js"></script>
    <script src="/static/admin.js"></script>
</body>
</html>
  `)
})

export default app
