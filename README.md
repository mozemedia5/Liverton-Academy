# Liverton Academy - Complete eLearning Platform

## Project Overview
**Liverton Academy** is a modern, comprehensive eLearning and School Management web application built with a focus on stunning UI/UX design. This platform combines traditional school management with cutting-edge digital learning capabilities.

### Key Features
- 🎓 **Modern School Website** - Professional landing page with hero section and feature highlights
- 📚 **School Structure Management** - Complete curriculum from Form 1 to Form 6
- 📢 **Circulars & Announcements** - Dynamic announcement system with filtering
- 💻 **eLearning Dashboard** - Student-friendly learning environment with course tracking
- 💬 **Real-time Chat UI** - Teacher-Student and Student-Student communication interface
- 👨‍💼 **Admin Dashboard** - Comprehensive management panel with analytics
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 📱 **Fully Responsive** - Mobile-first design for all devices
- ✨ **Rich Animations** - Smooth transitions and engaging interactions

## Live URLs

### Development Server
- **Main URL**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai
- **Landing Page**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/
- **School Structure**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/school-structure
- **Curriculum**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/curriculum
- **eLearning**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/elearning
- **Chat**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/chat
- **Admin**: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai/admin

### API Endpoints
- `GET /api/school-structure` - School forms and subjects
- `GET /api/circulars` - Announcements and circulars
- `GET /api/courses` - eLearning courses
- `GET /api/students` - Student data
- `GET /api/stats` - Dashboard statistics

## Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first styling (CDN)
- **JavaScript (ES6+)** - Modern vanilla JavaScript
- **Font Awesome** - Icon library
- **Chart.js** - Data visualization

### Backend
- **Hono** - Lightweight web framework
- **TypeScript** - Type-safe development
- **Cloudflare Workers** - Edge runtime

### Build Tools
- **Vite** - Fast build tool
- **Wrangler** - Cloudflare CLI
- **PM2** - Process manager

## Project Structure

```
liverton-academy/
├── src/
│   ├── index.tsx              # Main application with all routes
│   └── renderer.tsx           # Hono renderer
├── public/
│   └── static/
│       ├── styles.css         # Custom CSS and animations
│       ├── app.js             # Core utilities (Toast, Modal, API)
│       ├── school-structure.js # School structure page logic
│       ├── curriculum.js      # Curriculum page logic
│       ├── elearning.js       # eLearning dashboard logic
│       ├── chat.js            # Chat system logic
│       └── admin.js           # Admin dashboard logic
├── dist/                      # Build output
├── ecosystem.config.cjs       # PM2 configuration
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
└── wrangler.jsonc            # Cloudflare configuration
```

## Features Breakdown

### 1. Landing Page
- Animated hero section with gradient background
- Feature cards with hover effects
- Animated statistics counters
- Responsive navigation with mobile menu
- Call-to-action buttons
- Professional footer

### 2. School Structure
- Form 1 to Form 6 curriculum display
- Subject listings per form
- Academic calendar table
- Term requirements section
- Animated cards with loading skeletons

### 3. Curriculum & Circulars
- Filterable announcement cards
- Priority indicators (high/medium/low)
- Category-based organization
- Download simulation buttons
- Modal previews

### 4. eLearning Dashboard
- Collapsible sidebar navigation
- Course cards with progress bars
- Statistics overview
- Recent activity feed
- Student-friendly interface
- Search functionality

### 5. Chat System
- Contact list (Teachers/Students)
- Real-time message simulation
- Online/offline status indicators
- Message bubbles (sent/received)
- Search contacts
- Typing simulation

### 6. Admin Dashboard
- Comprehensive statistics
- Interactive charts (enrollment, performance)
- Student management table
- Quick action buttons
- CRUD modals (Create, Read, Update, Delete)
- Recent activity feed

### 7. UI Enhancements
- **Toast Notifications** - Success, error, warning, info
- **Modals** - Dynamic content and actions
- **Loading Skeletons** - Smooth loading states
- **Dark Mode** - System-wide theme toggle
- **Smooth Animations** - Fade, slide, and hover effects
- **Counter Animations** - Animated number increments
- **Custom Scrollbar** - Styled scrollbars

## Data Architecture

### Mock Data Structure
Currently using in-memory mock data for demonstration:

**School Structure:**
- Forms 1-6 with subjects, streams, and focus areas

**Circulars:**
- Academic announcements
- Administrative updates
- Event notifications

**Courses:**
- Course ID, title, teacher, form, progress, students, description

**Students:**
- Student ID, name, form, stream, online status

**Statistics:**
- Total students, teachers, courses, active classes

### Future Backend Integration
Ready for integration with:
- **Cloudflare D1** - Relational database
- **KV Storage** - Key-value store
- **R2 Storage** - File storage
- **Third-party APIs** - Authentication, payments, email

## UI/UX Design Principles

### Color Scheme
- **Primary**: Blue (#3b82f6) - Trust and education
- **Success**: Green (#10b981) - Positive actions
- **Warning**: Orange (#f59e0b) - Attention
- **Error**: Red (#ef4444) - Critical actions
- **Info**: Blue (#3b82f6) - Information

### Typography
- **Headings**: Bold, clear hierarchy
- **Body**: Readable, accessible font sizes
- **Icons**: Font Awesome for consistency

### Responsive Design
- **Mobile**: < 768px - Single column, hamburger menu
- **Tablet**: 768px - 1024px - Two columns, adapted layout
- **Desktop**: > 1024px - Full layout with sidebars

### Animations
- **Fade In Up**: Page elements
- **Slide In Right**: Toast notifications
- **Hover Effects**: Cards and buttons
- **Progress Bars**: Smooth transitions
- **Counter Animation**: Statistics

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (Vite)
npm run dev

# Start sandbox server (Wrangler)
npm run dev:sandbox

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Cloudflare Pages
npm run deploy

# Clean port 3000
npm run clean-port

# Test server
npm run test

# PM2 Management
pm2 start ecosystem.config.cjs
pm2 list
pm2 logs liverton-academy --nostream
pm2 restart liverton-academy
pm2 delete liverton-academy
```

## User Guide

### For Students
1. **Access eLearning** - Navigate to the eLearning section
2. **View Courses** - Browse available courses with progress tracking
3. **Chat with Teachers** - Use the chat system for communication
4. **Check Circulars** - Stay updated with school announcements

### For Teachers
1. **Manage Content** - Access admin panel for content management
2. **View Students** - Check student profiles and performance
3. **Post Announcements** - Create circulars and notices
4. **Communicate** - Chat with students and parents

### For Administrators
1. **Dashboard Overview** - Monitor key statistics and charts
2. **Manage Users** - Add, edit, delete students and teachers
3. **School Structure** - Update curriculum and subjects
4. **Analytics** - Track enrollment and performance trends

## Deployment Status

### Current Environment
- ✅ **Development Server**: Active on sandbox
- ✅ **All Pages**: Fully functional
- ✅ **API Endpoints**: Working with mock data
- ✅ **Responsive Design**: Mobile, tablet, desktop tested
- ✅ **UI Enhancements**: Toast, modals, dark mode active

### Production Deployment
To deploy to Cloudflare Pages:

```bash
# Build and deploy
npm run deploy:prod

# Or manual deployment
npm run build
wrangler pages deploy dist --project-name liverton-academy
```

## Features Not Yet Implemented

### Backend Integration
- ❌ User authentication and authorization
- ❌ Real-time chat backend
- ❌ Database persistence
- ❌ File upload functionality
- ❌ Payment integration
- ❌ Email notifications
- ❌ Real-time updates (WebSockets)

### Advanced Features
- ❌ Video lessons
- ❌ Assignment submission
- ❌ Grade tracking
- ❌ Parent portal
- ❌ Reports generation
- ❌ Calendar integration
- ❌ Mobile app

## Next Steps for Development

### Phase 1: Backend Setup
1. Set up Cloudflare D1 database
2. Create database migrations
3. Implement authentication (Auth0/Clerk)
4. Add API security

### Phase 2: Core Features
1. Real-time chat (Pusher/Ably)
2. File storage (Cloudflare R2)
3. User management
4. Course content management

### Phase 3: Advanced Features
1. Assignment system
2. Grade tracking
3. Parent portal
4. Email notifications (SendGrid)

### Phase 4: Enhancement
1. Video integration
2. Payment system (Stripe)
3. Mobile responsive optimization
4. Performance optimization

## Browser Support
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Performance
- Fast page loads with Tailwind CSS CDN
- Optimized animations with CSS transitions
- Lazy loading for images
- Efficient DOM manipulation
- Minimal JavaScript bundle size

## Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- High contrast color scheme

## Security Considerations
- Input validation ready
- XSS protection implemented
- CORS configured for API routes
- No sensitive data in frontend
- Ready for HTTPS deployment

## License
© 2026 Liverton Academy. All rights reserved.

## Credits
- **UI/UX Design**: Modern educational platform design
- **Icons**: Font Awesome
- **Styling**: Tailwind CSS
- **Charts**: Chart.js
- **Framework**: Hono + Cloudflare Workers

## Support
For questions or support, contact:
- 📧 Email: info@liverton.ac.ke
- 📱 Phone: +254 712 345 678
- 🌐 Website: https://3000-iolc0byexotf4gdurioel-8f57ffe2.sandbox.novita.ai

---

**Built with ❤️ for educational excellence**

*Last Updated: February 5, 2026*
