/**
 * Content for the example dashboard and example application. Companies are
 * fictional on purpose: real names would suggest we applied there or partner
 * with them. Both demos are labeled "Example" on the page.
 */
export const DEMO_CLIENT = {
  specialist: 'Maya',
  dailyTarget: 10,
  /** Applications already shown when the page loads. */
  startCount: 6,
};

export interface DemoApplication {
  company: string;
  role: string;
  place: string;
  time: string;
  /** Monogram tile color, one of the brand tints. */
  tint: 'pine' | 'honey' | 'sky' | 'clay' | 'sage';
}

/** Oldest first. The first `startCount` are visible on load; the rest arrive one by one. */
export const DEMO_FEED: DemoApplication[] = [
  { company: 'Harbor & Pine', role: 'Marketing Manager', place: 'Remote', time: '9:12 AM', tint: 'pine' },
  { company: 'Kestrel Health', role: 'Lifecycle Marketing Manager', place: 'Chicago, IL', time: '9:31 AM', tint: 'sky' },
  { company: 'Fernway', role: 'Senior Marketing Manager', place: 'Remote', time: '9:58 AM', tint: 'sage' },
  { company: 'Quarry Labs', role: 'Growth Marketing Lead', place: 'Austin, TX', time: '10:20 AM', tint: 'clay' },
  { company: 'Northline Bank', role: 'Brand Marketing Manager', place: 'Charlotte, NC', time: '10:47 AM', tint: 'honey' },
  { company: 'Tidewater', role: 'Product Marketing Manager', place: 'Remote', time: '11:15 AM', tint: 'pine' },
  { company: 'Aldergrove', role: 'Marketing Manager, Retention', place: 'Denver, CO', time: '11:42 AM', tint: 'sky' },
  { company: 'Brightwell', role: 'Senior Lifecycle Manager', place: 'Remote', time: '12:09 PM', tint: 'sage' },
  { company: 'Cobalt & Co.', role: 'Demand Generation Manager', place: 'New York, NY', time: '12:36 PM', tint: 'clay' },
  { company: 'Meridian Foods', role: 'Marketing Manager', place: 'Remote', time: '1:04 PM', tint: 'honey' },
];

/** The example application in "See exactly what was sent". */
export const SAMPLE_APPLICATION = {
  role: 'Lifecycle Marketing Manager',
  company: 'Kestrel Health',
  place: 'Chicago, IL (hybrid)',
  salary: '$110k to $130k',
  posted: 'Posted 2 days ago',
  match: 92,
  reasons: [
    'Matches your target title and level',
    'Asks for email lifecycle programs and SQL, both on your resume',
    'Healthcare, one of the industries you chose',
  ],
  resumeChanges: [
    {
      before: 'Managed email campaigns for product launches.',
      after: 'Ran lifecycle email programs for four product launches, segmenting customers by usage with SQL.',
    },
    {
      before: 'Worked with the data team on reporting.',
      after: 'Built weekly retention reports with the data team to decide which campaigns to keep.',
    },
  ],
  proof: {
    submitted: 'Tue, Dec 8 at 10:42 AM',
    via: 'kestrelhealth.com, through Greenhouse',
    confirmation: 'Confirmation email received at 10:43 AM',
  },
};
