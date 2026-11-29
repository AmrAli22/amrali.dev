export interface Principle {
  number: string;
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Work where others don’t',
    body: 'Real-time auctions in a regulated Saudi real-estate market. Government-integrated property documentation. Enterprise banking releases across regions. The kind of production where shortcuts show up fast — and don’t pass review.',
  },
  {
    number: '02',
    title: 'Architect for change',
    body: 'Live codebases get refactored, not rewritten. I lead incremental UIKit → SwiftUI migrations, pick architectures that fit the team (MVVM, VIPER, Clean Architecture), and set review and testing standards that hold up as the product grows.',
  },
  {
    number: '03',
    title: 'Ship, then own it',
    body: 'A release is the start of the work, not the end. I track crashes, load times, and post-release bugs, respond to App Store reviews, and keep shipping improvements once the launch screenshots are old news.',
  },
];
