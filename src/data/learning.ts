export type LearningResource = {
  id: string;
  title: string;
  kind: 'Article' | 'Video';
  topic: string;
  publisher: string;
  url: string;
  description: string;
  image: number;
  highlights: string[];
};
export const learningResources: LearningResource[] = [
  {
    id: 'approach',
    title: 'Build a smooth four-step approach',
    kind: 'Article',
    topic: 'Technique',
    publisher: 'USBC · BOWL.com',
    url: 'https://bowl.com/the-approach',
    description:
      'Explore starting position, footwork and follow-through with the USBC approach guide.',
    image: 0,
    highlights: [
      'Find a comfortable starting distance.',
      'Coordinate your steps and arm swing.',
      'Finish balanced and follow through toward your target.',
    ],
  },
  {
    id: 'scoring',
    title: 'Understand bowling scores',
    kind: 'Article',
    topic: 'Scoring',
    publisher: 'USBC · BOWL.com',
    url: 'https://bowl.com/keeping-score',
    description:
      'A frame-by-frame guide to strikes, spares and bonus rolls, with practice examples.',
    image: 4,
    highlights: [
      'A game has ten frames.',
      'A strike adds the next two rolls; a spare adds the next roll.',
      'The tenth frame allows bonus rolls after a strike or spare.',
    ],
  },
  {
    id: 'etiquette',
    title: 'Feel at home on the lanes',
    kind: 'Article',
    topic: 'Club life',
    publisher: 'USBC · BOWL.com',
    url: 'https://bowl.com/bowling-etiquette',
    description:
      'Learn lane courtesy and considerate habits for your next club visit.',
    image: 2,
    highlights: [
      'Keep walkways clear of shoes and personal items.',
      'Respect players on neighboring lanes.',
      'Step off the approach after your turn.',
    ],
  },
  {
    id: 'fundamentals',
    title: 'Your bowling learning library',
    kind: 'Article',
    topic: 'Basics',
    publisher: 'USBC · BOWL.com',
    url: 'https://bowl.com/fundamentals',
    description:
      'Browse USBC lessons on equipment, spare shooting, aiming and the mental game.',
    image: 5,
    highlights: [
      'Explore one topic at a time.',
      'Choose a skill to practice during your next session.',
      'Use your challenge list to record personal progress.',
    ],
  },
  {
    id: 'ball-fit',
    title: 'Proper Bowling Ball Fit',
    kind: 'Video',
    topic: 'Equipment',
    publisher: 'National Bowling Academy',
    url: 'https://www.youtube.com/watch?v=NHjyzz1hrWg',
    description:
      'USBC coaches discuss the fit of your ball and what to consider at the pro shop.',
    image: 6,
    highlights: [
      'An English-language coaching video.',
      'Focus: hand fit and equipment comfort.',
      'Opens on YouTube; an internet connection is required.',
    ],
  },
  {
    id: 'coaching-videos',
    title: 'Coaching tips: watch and practice',
    kind: 'Video',
    topic: 'Technique',
    publisher: 'USBC · BOWL.com',
    url: 'https://bowl.com/welcome/coaching-tips',
    description:
      'An English-language video collection covering the approach, hook, spares and etiquette.',
    image: 1,
    highlights: [
      'Choose a lesson from the official USBC video collection.',
      'Watch the demonstration before your next practice session.',
      'Return to the app to track your challenges.',
    ],
  },
];
export function filterResources(
  query: string,
  kind: string,
  savedOnly: boolean,
  savedIds: string[],
) {
  const term = query.trim().toLowerCase();
  return learningResources.filter(
    r =>
      (kind === 'All' || r.kind === kind) &&
      (!savedOnly || savedIds.includes(r.id)) &&
      `${r.title} ${r.description} ${r.topic}`.toLowerCase().includes(term),
  );
}
