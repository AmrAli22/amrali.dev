export interface AppLink {
  name: string;
  tagline: string;
  url: string;
  cta: string;
  screenshots: string[];
  note?: string;
}

export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  role: string;
  year: string;
  tagline: string;
  impact: string[];
  tech: string[];
  apps?: AppLink[];
}

export const projects: Project[] = [
  {
    slug: 'sadan',
    name: 'SADAN',
    subtitle: 'Saudi PropTech Group',
    role: 'Senior iOS Engineer',
    year: '2023 — Present',
    tagline:
      'Leading iOS across three production apps for a Saudi PropTech group — real-time auctions, government-regulated property documentation, and commercial leasing — through an incremental UIKit → SwiftUI migration with zero downtime.',
    impact: [
      'Architected an incremental UIKit → SwiftUI migration across multiple production apps, starting from the auth and auctions modules.',
      'Built a real-time auction system on SignalR with JWT-scoped user groups, MapKit map search, and Arabic countdown timers under the Saudi General Real Estate Authority (REGA) auction rules.',
      'Shipped a property-documentation flow integrated with Ejar, the Saudi national rental platform, turning multi-step paperwork into an in-app journey auditors can follow end-to-end.',
      'Ran code review and the test-coverage plan across the three apps, keeping post-release incident rates low across a product used in a Finance-category App Store listing.',
    ],
    tech: ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'SignalR', 'Alamofire', 'MapKit', 'Arabic / RTL', 'MVVM'],
    apps: [
      {
        name: 'Zayid',
        tagline: 'Real-time real estate auctions for the Saudi market — REGA-compliant, Finance category, bilingual AR/EN.',
        url: 'https://apps.apple.com/sa/app/zayid-%D8%B2%D8%A7%D8%A6%D8%AF/id6480176033',
        cta: 'View on App Store',
        screenshots: [
          '/projects/sadan/zayid-1.jpg',
          '/projects/sadan/zayid-2.jpg',
          '/projects/sadan/zayid-3.jpg',
          '/projects/sadan/zayid-4.jpg',
          '/projects/sadan/zayid-5.jpg',
          '/projects/sadan/zayid-6.jpg',
        ],
      },
      {
        name: 'Damin',
        tagline: 'Property documentation for Saudi Arabia — residential and commercial contracts, integrated with Ejar.',
        url: 'https://apps.apple.com/sa/app/damin-%D8%B6%D8%A7%D9%85%D9%86/id6523430369',
        cta: 'View on App Store',
        screenshots: [
          '/projects/sadan/damin-1.png',
          '/projects/sadan/damin-2.png',
          '/projects/sadan/damin-3.jpg',
          '/projects/sadan/damin-4.png',
        ],
      },
      {
        name: 'RealTech',
        tagline: 'AI-assisted platform for commercial real estate operations.',
        url: 'https://therealtech.ai/',
        cta: 'Visit Website',
        screenshots: [
          '/projects/sadan/realtech-preview.png',
        ],
        note: 'iOS app in development',
      },
    ],
  },
  {
    slug: 'asseco',
    name: 'Asseco — CEC Bank',
    subtitle: 'Mobile Banking, Romania',
    role: 'iOS Engineer',
    year: '2022 — 2023',
    tagline:
      'Hardened security and modernized legacy Objective-C code for CEC Bank, a national Romanian bank, as part of Asseco’s multi-region banking portfolio.',
    impact: [
      'Strengthened encryption and secure-storage patterns across the retail banking app, aligning the codebase with Asseco’s banking-compliance baseline.',
      'Refactored critical Objective-C modules to modern Swift, cutting back legacy complexity in the parts of the app most touched by every release.',
      'Owned the App Store submission process for the Romanian release train and supported shared code paths across other Asseco regional bank apps.',
    ],
    tech: ['Swift', 'Objective-C', 'UIKit', 'Encryption', 'Banking Compliance', 'Multi-region deployment'],
    apps: [
      {
        name: 'CEC Bank Mobile Banking',
        tagline: 'Retail mobile banking for Romania’s CEC Bank — balances, payments, transfers.',
        url: 'https://apps.apple.com/ro/app/cec-bank-mobile-banking/id1071729654',
        cta: 'View on App Store',
        screenshots: [
          '/projects/asseco/cec-1.png',
          '/projects/asseco/cec-2.png',
          '/projects/asseco/cec-3.png',
          '/projects/asseco/cec-4.png',
          '/projects/asseco/cec-5.png',
          '/projects/asseco/cec-6.png',
          '/projects/asseco/cec-7.png',
          '/projects/asseco/cec-8.png',
        ],
      },
    ],
  },
  {
    slug: 'kyan',
    name: 'Kyan Quality',
    subtitle: 'Enterprise Quality & Compliance',
    role: 'iOS Developer',
    year: '2020 — 2021',
    tagline:
      'An enterprise quality-management platform for Kyan Coffee, giving operations teams a consistent way to monitor branches, configure roles, standardize violations, review compliance, and export actionable reports across 400+ locations.',
    impact: [
      'Built role-based workflows for auditors and operations leads across a 400+ branch network.',
      'Shipped structured violation capture, review, and approval flows with reliable offline-friendly sync.',
      'Delivered Arabic-first list, detail, and reporting screens for operations teams in the field.',
    ],
    tech: ['Swift', 'UIKit', 'MVVM', 'REST APIs', 'Role-Based Access', 'Quality Audits', 'Arabic / RTL'],
    apps: [
      {
        name: 'Kyan Quality',
        tagline: 'Enterprise quality audits for Kyan Coffee — branches, roles, violations, and compliance reports.',
        url: 'https://apps.apple.com/sa/app/kyan-quality/id1551518151',
        cta: 'View on App Store',
        screenshots: [
          '/projects/kyan/kyan-1.png',
          '/projects/kyan/kyan-2.png',
          '/projects/kyan/kyan-3.png',
          '/projects/kyan/kyan-4.png',
          '/projects/kyan/kyan-5.png',
          '/projects/kyan/kyan-6.png',
          '/projects/kyan/kyan-7.png',
          '/projects/kyan/kyan-8.png',
          '/projects/kyan/kyan-9.png',
          '/projects/kyan/kyan-10.png',
        ],
      },
    ],
  },
  {
    slug: 'medica',
    name: 'Medica',
    subtitle: 'Healthcare Platform',
    role: 'iOS Developer',
    year: '2020 — 2021',
    tagline:
      'Patient healthcare app with video consultations, booking, payments, and live tracking across doctors, clinics, labs, and pharmacies.',
    impact: [
      'Shipped video consultation, appointment booking, and payment flows on a healthcare-grade stack.',
      'Set up a CI/CD pipeline on Jenkins and Bitrise, cutting the manual release work needed each sprint.',
      'Added unit testing across critical flows and tightened crash reporting to stabilise the release train.',
    ],
    tech: ['Swift', 'UIKit', 'HealthKit', 'Jenkins', 'Bitrise', 'Fastlane', 'AVFoundation'],
    apps: [
      {
        name: 'El Shefaa',
        tagline: 'Patient app connecting users to nearby doctors, clinics, labs, and pharmacies.',
        url: 'https://apps.apple.com/us/app/el-shefaa-%D8%A7%D9%84%D8%B4%D9%81%D8%A7%D8%A1/id1455729523',
        cta: 'View on App Store',
        screenshots: [
          '/projects/medica/shefaa-1.jpg',
          '/projects/medica/shefaa-2.jpg',
          '/projects/medica/shefaa-3.jpg',
        ],
      },
    ],
  },
];
