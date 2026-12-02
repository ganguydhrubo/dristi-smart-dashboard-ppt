export type SlideLayoutType =
  | 'cover'
  | 'problem'
  | 'solution'
  | 'hardware'
  | 'live-demo'
  | 'why-now'
  | 'market'
  | 'competition'
  | 'customers'
  | 'business-model'
  | 'roadmap'
  | 'gtm'
  | 'financials'
  | 'vision';

export type EpistemicTag =
  | 'Thesis'
  | 'Verified Data'
  | 'Target Spec'
  | 'Proposed Pricing'
  | 'Illustrative Scenario'
  | 'Emerging Opportunity';

export interface SlideBullet {
  id: string;
  label: string;
  detail: string;
  tag?: string;
}

export interface PitchSlide {
  id: string;
  number: number;
  layout: SlideLayoutType;
  kicker: string;
  title: string;
  subtitle: string;
  epistemicNote: string;
  bullets: SlideBullet[];
  calloutTitle?: string;
  calloutText?: string;
  citation?: string;
  speakerNotes: string;
  imageUrl?: string;
  imageAlt?: string;
}
