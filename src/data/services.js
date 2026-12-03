export const services = [
  {
    id: 'flutter-apps',
    title: 'Flutter Android & iOS Development',
    description:
      'Production-ready cross-platform mobile apps from a single codebase with native performance, smooth animations, and platform-adaptive UI.',
    deliverables: ['Clean Architecture & BLoC/Provider', 'Reusable design systems', 'Android & iOS parity'],
  },
  {
    id: 'mvp-development',
    title: 'Startup MVP Development',
    description:
      'Fast, pragmatic mobile MVPs designed to validate product-market fit without sacrificing code quality for future scaling.',
    deliverables: ['Rapid milestone delivery', 'Core user flows first', 'Scalable foundation'],
  },
  {
    id: 'backend-rest',
    title: 'Backend & REST API Integration',
    description:
      'Reliable API clients, pagination, offline-aware caching, authentication flows, and custom Node.js backend endpoints when needed.',
    deliverables: ['Type-safe API models', 'Pagination & error handling', 'Secure auth tokens'],
  },
  {
    id: 'firebase-supabase',
    title: 'Firebase & Supabase Integration',
    description:
      'Real-time databases, Cloud Firestore data modeling, push notifications, cloud functions, and authentication.',
    deliverables: ['Optimized NoSQL queries', 'FCM push notifications', 'Auth & storage rules'],
  },
  {
    id: 'ai-integrations',
    title: 'AI API Integration',
    description:
      'Integrating LLM and AI APIs into mobile workflows—from smart itinerary assistance and summarization to conversational interfaces.',
    deliverables: ['Streaming AI responses', 'Prompt & context handling', 'Graceful fallbacks'],
  },
  {
    id: 'debugging-maintenance',
    title: 'Mobile App Debugging & Maintenance',
    description:
      'Diagnosing performance bottlenecks, fixing production crashes, upgrading Flutter SDK versions, and refactoring legacy codebases.',
    deliverables: ['Memory & frame profiling', 'SDK & dependency upgrades', 'Bug resolution'],
  },
  {
    id: 'play-deployment',
    title: 'Google Play Deployment & Release Automation',
    description:
      'End-to-end store submission, signing, Fastlane automation, and CI/CD pipelines for predictable, repeatable releases.',
    deliverables: ['Fastlane & CI/CD setup', 'Play Console compliance', 'Staged rollouts'],
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    description:
      'Clarify business goals, core user flows, backend requirements, and technical constraints to define a realistic milestone plan.',
  },
  {
    step: '02',
    title: 'Architecture & UI',
    description:
      'Structure the app with Clean Architecture and modular state management, translating designs into reusable, responsive Flutter widgets.',
  },
  {
    step: '03',
    title: 'Iterative Build & Integration',
    description:
      'Ship working builds regularly with integrated REST APIs, Firebase/Supabase, payments, and real-device testing throughout.',
  },
  {
    step: '04',
    title: 'QA, Optimization & Launch',
    description:
      'Profile performance, harden edge cases, automate builds via CI/CD, and guide the app through Google Play Console release.',
  },
];
