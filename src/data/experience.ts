export interface ExperienceEntry {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  summary: string;
}

export const experience: ExperienceEntry[] = [
  {
    company: 'SADAN PropTech',
    role: 'Senior iOS Engineer',
    start: 'Jul 2023',
    end: 'Present',
    location: 'Saudi Arabia · Remote',
    summary:
      'Leading iOS across three production apps — Zayid (auctions), Damin (property documentation), and RealTech (commercial leasing). Architected the incremental UIKit-to-SwiftUI migration, integrated SignalR for real-time bidding, and shipped the Ejar-integrated property documentation flow, all inside the Finance-category App Store listing under REGA rules.',
  },
  {
    company: 'Asseco South Eastern Europe',
    role: 'iOS Engineer',
    start: 'Apr 2022',
    end: 'Jul 2023',
    location: 'Europe · Remote',
    summary:
      'Hardened encryption and secure-storage patterns and modernized legacy Objective-C modules for CEC Bank in Romania, inside Asseco’s multi-region banking portfolio spanning Bosnia, Croatia, and Romania. Owned the Romanian release train and supported shared code paths across regional bank apps.',
  },
  {
    company: 'Alqemam qTech',
    role: 'iOS Developer',
    start: 'Dec 2021',
    end: 'Apr 2022',
    location: 'Remote',
    summary:
      'Shipped Kyan Quality, an enterprise quality-management iOS app for Kyan Coffee — role-based audits, standardized violations, and compliance reporting across 400+ branches.',
  },
  {
    company: 'Medica Healthy',
    role: 'iOS Developer',
    start: 'Aug 2020',
    end: 'Dec 2021',
    location: 'Cairo · On-site',
    summary:
      'Shipped a patient healthcare app with video consultations, booking, payments, and live tracking. Stood up a CI/CD pipeline on Jenkins and Bitrise, added unit tests across critical flows, and profiled with Xcode Instruments to stabilise the release train.',
  },
  {
    company: 'Chatomaps',
    role: 'iOS Developer',
    start: 'Feb 2020',
    end: 'Jul 2020',
    location: 'Cairo · On-site',
    summary:
      'Built offline-first functionality with CoreData for low-connectivity regions, and profiled the app with Xcode Instruments to drive memory and runtime optimizations.',
  },
  {
    company: 'Hamza Software House',
    role: 'iOS Developer',
    start: 'Sep 2018',
    end: 'Oct 2019',
    location: 'On-site',
    summary:
      'Established the studio’s iOS division and ported five Android apps to iOS. Set the early codebase patterns around OOP and SOLID, and shipped against fixed client milestones.',
  },
];
