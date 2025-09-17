# ApplicaApp

> All-in-one assistant for your job search

ApplicaApp is a modern, user-friendly job search platform designed to streamline the entire job application process. Build a standout profile, generate tailored resumes, and apply faster with built-in tracking - all with a focus on exceptional UX.

## 🎯 App Concept

ApplicaApp addresses the pain points of job searching by providing a comprehensive solution that:

1. **Imports** your professional data from LinkedIn in seconds
2. **Refines** your profile with AI-powered enhancements for clarity and impact
3. **Applies** with tailored resumes and built-in application tracking

### Key Features

- **Profile Building**: Comprehensive personal and professional information management
- **Resume Generation**: AI-powered resume creation tailored to specific job applications
- **Application Tracking**: Built-in system to track job applications and their status
- **LinkedIn Integration**: Seamless import of professional experience
- **Real-time Preview**: Live resume preview as you build your profile
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🏗️ Technical Architecture

### Tech Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 with custom design system
- **State Management**: React Context + Custom Providers
- **Data Storage**: IndexedDB (client-side persistence)
- **Icons**: Lucide React
- **Theming**: next-themes for dark/light mode
- **Component Documentation**: Storybook
- **Testing**: Vitest + Playwright

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Landing page
│   └── profile/           # Profile management pages
│       ├── layout.tsx     # Profile layout with providers
│       ├── page.tsx       # Main profile page
│       ├── bio/           # Bio management
│       ├── experience/    # Work experience
│       ├── education/     # Education history
│       └── skills/        # Skills management
├── frontend/
│   ├── components/        # Main app components
│   │   ├── Profile/       # Profile-related components
│   │   ├── Resume/        # Resume preview components
│   │   ├── Header/        # Navigation components
│   │   └── ...
│   ├── providers/         # Context providers
│   │   ├── ProfileProvider.tsx
│   │   ├── BioProvider.tsx
│   │   ├── ExperienceProvider.tsx
│   │   ├── EducationProvider.tsx
│   │   └── theme/
│   ├── types/             # TypeScript definitions
│   ├── idb/               # IndexedDB utilities
│   └── Icons/             # Custom icon components
└── stories/               # Storybook component stories
    └── components/        # Component documentation
```

## 📊 Data Flow

### State Management

The application uses React Context for state management with the following providers:

1. **ProfileProvider**: Manages personal information (name, contact, job title, etc.)
2. **BioProvider**: Handles professional bio/summary
3. **ExperienceProvider**: Manages work experience entries
4. **EducationProvider**: Handles education history
5. **ThemeProvider**: Manages dark/light mode

### Data Persistence

- **Storage**: IndexedDB for client-side data persistence
- **Schema**: Separate object stores for each data type
- **Operations**: CRUD operations for all data types
- **Sync**: Real-time updates across components

### Data Flow Diagram

```
User Input → Context Provider → IndexedDB → Component Re-render
     ↓
Form Validation → State Update → UI Update → Resume Preview
```

## 🎨 Design System

### Typography Scale

Our custom typography system uses semantic naming for better maintainability:

| Class             | Size | Usage                                  |
| ----------------- | ---- | -------------------------------------- |
| `text-hero`       | 61px | Hero sections, landing page headlines  |
| `text-title`      | 49px | Page titles, main headings             |
| `text-heading`    | 39px | Section headings, important titles     |
| `text-subheading` | 31px | Subsection titles, card headers        |
| `text-section`    | 25px | Form section headers, component titles |
| `text-label`      | 20px | Form labels, button text, UI labels    |
| `text-body`       | 16px | Main content, paragraphs, descriptions |
| `text-meta`       | 13px | Helper text, metadata, secondary info  |
| `text-caption`    | 10px | Fine print, disclaimers, small details |

### Color Palette

#### Primary Colors

- **Primary 50-950**: Teal/cyan spectrum for main brand colors
- **Gray 50-950**: Comprehensive grayscale for text and backgrounds
- **Success 50-950**: Green variants for positive states
- **Danger 50-950**: Red variants for error states

#### Dark Mode

- Complete dark theme with inverted color values
- Automatic system preference detection
- Manual toggle available

### Component Library

#### Core Components

- **Button**: 4 variants (primary, secondary, outline, ghost), 3 sizes, loading states
- **Input**: Form inputs with icons, validation, helper text, ghost variant
- **TextArea**: Auto-resizing text areas with character limits
- **SkillBadge**: Removable skill tags with primary theming
- **StepCard**: Process step indicators with numbered badges

#### Layout Components

- **Header**: Clean navigation with logo and theme toggle
- **HeadingGroup**: Consistent section headers with titles and descriptions
- **Profile**: Personal information form with sections

#### Feature Components

- **Avatar**: Profile photo management with upload functionality
- **Resume**: Live resume preview and generation
- **Experience/Education**: Professional history management

### Design Principles

1. **Accessibility First**: ARIA labels, semantic HTML, keyboard navigation
2. **Consistent Spacing**: 8px grid system for consistent vertical rhythm
3. **Smooth Animations**: CSS transitions and keyframe animations
4. **Responsive Design**: Mobile-first approach with responsive breakpoints
5. **Visual Hierarchy**: Clear typography scale and color contrast

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd applicaapp
```

2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Additional Commands

```bash
# Build for production
npm run build

# Start production server
npm run start

# Run Storybook
npm run storybook

# Build Storybook
npm run build-storybook

# Run tests
npm run test

# Run linting
npm run lint
```

## 📱 User Experience Flow

1. **Landing Page**: Hero section with animated background and clear value proposition
2. **Profile Building**: Multi-step form for personal/professional information
3. **Data Management**: Experience, education, and skills management
4. **Resume Generation**: Live preview of generated resume
5. **Application Tracking**: Job application management (planned)

## 🔧 Development

### Code Structure

- **Components**: Reusable UI components with TypeScript
- **Providers**: Context-based state management
- **Types**: Centralized TypeScript definitions
- **Stories**: Component documentation with Storybook
- **Utils**: Helper functions and utilities

### Best Practices

- **Component Isolation**: Each component has its own story and tests
- **Type Safety**: Full TypeScript coverage
- **Accessibility**: WCAG 2.1 compliance
- **Performance**: Optimized with Next.js features
- **Maintainability**: Clear naming conventions and documentation

## 🚀 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please open an issue in the GitHub repository.
