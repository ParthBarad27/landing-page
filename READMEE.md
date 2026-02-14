I'll help you create a step-by-step guide with prompts for building this project efficiently using GitHub Copilot in VS Code. Let me break this down into focused prompts for each phase.

## **Phase 1: Project Setup**

### Prompt 1: Initialize Project
```
Create a new React project using Vite with the following setup:
- React + Vite
- Tailwind CSS configured
- React Router DOM installed
- Project structure with folders: components, pages, layouts, utils
- Clean up default Vite files
```

### Prompt 2: Base Configuration
```
Configure Tailwind CSS with:
- Dark mode class strategy
- Custom colors: pink (#FF9DB5 to #FFA5D8), purple (#A78BFA to #8B5CF6)
- Custom gradient utilities matching the design
- Font family: Inter or similar sans-serif
```

---

## **Phase 2: Landing Page Components**

### Prompt 3: Layout & Navigation
```
Create a Navigation component with:
- Logo "Squid" with icon on left
- "Home" link
- "Download Template" button with pink-to-purple gradient
- Dark background (#000000 to #1a1a1a)
- Responsive mobile menu
```

### Prompt 4: Hero Section
```
Create Hero section component:
- Title: "Beautiful Landing Page Design for You"
- Subtitle: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem"
- "Download Template" gradient button
- Dashboard preview image with 3 cards (use placeholder with dark background)
- Pink and purple gradient blobs in background
- Responsive layout
```

### Prompt 5: Feature Boxes Section
```
Create FeatureBoxes section with:
- Title: "Feature Boxes"
- Subtitle text
- 6 cards in grid (3x2)
- Each card: icon, "Fully Customizable" title, description text
- Dark cards (#1a1a1a) with rounded corners
- Icons from lucide-react
- Responsive grid
```

### Prompt 6: CTA Box Section
```
Create two side-by-side CTA boxes:
- Title: "We're here to guide and help you at all times"
- Description text
- "Download" button
- Left box: pink-purple gradient background
- Right box: dark background with gradient border/accent
- Responsive stack on mobile
```

### Prompt 7: Companies Section
```
Create "Companies we Worked With in Since 2015" section:
- Title centered
- Logo placeholders in grid (Smile, Urban, natural, WAVE, INXH, Alba)
- Dark background cards
- Responsive grid
```

### Prompt 8: CTA Banner
```
Create full-width CTA banner:
- Pink-purple gradient background
- World map pattern overlay (subtle)
- "Feel Free to Join our 15 Days Free Trial" text
- "Download Template" button
- Responsive padding
```

### Prompt 9: Contact Form
```
Create "Get In Touch" section:
- Title and description
- Form inputs: Name, Email, Phone, Message
- Dark input fields with subtle borders
- "Submit" gradient button
- Grid wireframe background overlay
- Responsive layout
```

### Prompt 10: Footer
```
Create footer with:
- Squid logo and description
- 3 columns: Sections, Links (Home, About, Pricing), Another Links (Medium, Medium Sale, Products Sale)
- Social icons (Twitter, LinkedIn, YouTube)
- Copyright text "All Right (c) Reserved Right 2023"
- Dark background
- Responsive columns
```

### Prompt 11: Pricing Section
```
Create Pricing section:
- Title "Pricing"
- Monthly/Yearly toggle (gradient style)
- 3 pricing cards: Silver ($40), Golden ($70), Premium ($120)
- Each with icon, features list with checkmarks
- "Signup Now" gradient buttons
- Dark cards, responsive grid
```

### Prompt 12: FAQ Section
```
Create "Frequently Asked Questions" accordion:
- 10 questions in 2 columns
- Expandable items with + icon
- Dark background items
- Sample questions from the design
- Smooth open/close animation
- Responsive stack
```

### Prompt 13: Testimonials Section
```
Create testimonials carousel:
- Title "Testimonials"
- Carousel cards with quote, name "Jane Doe", title "CEO of Inkyy.com", 5 stars
- Avatar placeholder
- Dark cards
- Dot indicators (pink active)
- Responsive
```

---

## **Phase 3: Authentication Pages**

### Prompt 14: Login Page
```
Create /login page:
- Centered card on dark background
- Logo at top
- Email and password inputs
- "Login" gradient button
- "Don't have an account? Sign up" link
- Minimal, clean design
```

### Prompt 15: Signup Page
```
Create /signup page:
- Similar layout to login
- Name, email, password, confirm password fields
- "Sign Up" gradient button
- "Already have account? Login" link
- Form validation
```

### Prompt 16: Auth Context & Protection
```
Create authentication system:
- AuthContext with login/logout functions
- Store fake JWT token in localStorage
- ProtectedRoute component for dashboard routes
- Redirect to login if not authenticated
```

---

## **Phase 4: Dashboard Layout**

### Prompt 17: Dashboard Layout
```
Create dashboard layout with:
- Sidebar with navigation (Dashboard, Users, Settings)
- Top header with user profile and logout button
- Dark theme (#0a0a0a background)
- Responsive - collapse sidebar on mobile
- Gradient accents
```

### Prompt 18: Dashboard Home
```
Create /dashboard page:
- 4 stat cards: Total Users, Active Users, Companies, Revenue
- Cards with icons and gradient accents
- Responsive grid
- Loading skeleton states
```

---

## **Phase 5: Users Page (Core API Integration)**

### Prompt 19: Fetch Users
```
Create users service:
- Fetch from https://jsonplaceholder.typicode.com/users
- Custom hook useUsers with loading/error states
- Error handling
```

### Prompt 20: Users List Table
```
Create /users page with table:
- Columns: Name, Email, Phone, Company, Actions
- Dark table design with borders
- View button per row
- Loading spinner
- Empty state
- Responsive - card view on mobile
```

### Prompt 21: Search & Sort
```
Add to Users page:
- Search input (filter by name or email)
- Sort dropdown (A-Z, Z-A by name)
- Real-time filtering
- Clear search button
```

### Prompt 22: Pagination
```
Add client-side pagination to Users:
- 10 users per page
- Previous/Next buttons
- Page numbers
- Total count display
- Gradient active page button
```

### Prompt 23: User Detail Modal
```
Create UserDetailModal component:
- Shows all user fields (name, email, phone, website, company, address)
- Dark modal with backdrop
- Close button
- Opens from table row click
- Responsive
```

---

## **Phase 6: Settings Page**

### Prompt 24: Settings Page
```
Create /settings page:
- Profile section: Name, Email inputs (pre-filled from localStorage)
- Save button
- Theme toggle (Light/Dark) with icons
- Persist to localStorage
- Success toast on save
```

### Prompt 25: Theme Implementation
```
Implement dark/light theme:
- ThemeContext
- Toggle updates Tailwind dark class
- Persist preference in localStorage
- Apply to entire dashboard
```

---

## **Phase 7: Reusable Components**

### Prompt 26: UI Components Library
```
Create reusable components folder with:
- Button component (variants: primary, secondary, ghost)
- Input component (with label, error state)
- Card component
- Modal component
- LoadingSpinner component
- All with TypeScript props and Tailwind styling
```

### Prompt 27: Error & Empty States
```
Create:
- ErrorMessage component (with retry button)
- EmptyState component (with icon and message)
- LoadingSkeleton component
- Use throughout dashboard
```

---

## **Phase 8: Polish & Responsiveness**

### Prompt 28: Mobile Optimization
```
Review and fix:
- All sections mobile responsive
- No horizontal scroll
- Touch-friendly buttons (min 44px)
- Collapsed navigation on mobile
- Test all breakpoints
```

### Prompt 29: Accessibility
```
Add accessibility features:
- Semantic HTML (header, nav, main, footer)
- ARIA labels on buttons/links
- Keyboard navigation support
- Focus visible styles (ring-2 ring-pink-500)
- Alt text on images
```

### Prompt 30: Final Review
```
Final checklist:
- Landing page matches Figma exactly
- All dashboard features working
- API integration complete with loading/error states
- Forms validate
- Auth flow works
- Theme persists
- No console errors
- Smooth transitions
- Clean code structure
```

---
