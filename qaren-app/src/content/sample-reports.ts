/** Placeholder feed for the M0 shell. M1 replaces this with the content packs and generators. */
export interface SampleReport {
  id: string;
  category: string;
  title: string;
  body: string;
  street: string;
  age: string;
  status: string;
  hot?: boolean;
}

export const sampleReports: SampleReport[] = [
  { id: '1', category: 'Lawn', title: 'Lawn height', body: 'Grass at the corner lot is visibly taller on the left side.', street: 'Larkspur Ln', age: '8 min', status: '31 photos · Filed' },
  { id: '2', category: 'Bins', title: 'Bin at curb', body: 'Pickup was at 7:10. It is now 9:41.', street: 'Marigold Ct', age: '22 min', status: 'Escalated', hot: true },
  { id: '3', category: 'Vehicle', title: 'Unfamiliar sedan', body: 'Driver waved at me. Unclear why.', street: 'Fox Run', age: '1 hr', status: '12 photos · Under review' },
  { id: '4', category: 'Noise', title: 'Wind chimes', body: 'Audible from the sidewalk if you stand very still.', street: 'Quail Hollow', age: '2 hr', status: 'Filed' },
  { id: '5', category: 'Unfamiliar', title: 'Lights on house. It is October', body: 'They were very friendly about it and gave me a box of sweets. Citation stands.', street: 'Birchview Dr', age: '3 hr', status: 'Resolved: sweets were excellent' },
];
