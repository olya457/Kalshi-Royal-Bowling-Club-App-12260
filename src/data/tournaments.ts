export const tournaments = [
  {
    name: 'Perfect Strike Strike Championship',
    date: '2026-12-12',
    time: '17:00',
    zone: 'Perfect Strike Tournament Arena',
    description:
      "The club's signature championship featuring skilled bowlers competing across qualifying rounds and an exciting final match.",
    participants: '24 Players',
    format: 'Individual Competition',
    image: 0,
  },
  {
    name: 'Neon Bowling Masters',
    date: '2026-12-15',
    time: '19:00',
    zone: 'Neon Bowling Zone',
    description:
      'An evening bowling competition featuring illuminated lanes, dynamic lighting effects, and fast-paced individual matches.',
    participants: '16 Players',
    format: 'Knockout Tournament',
    image: 1,
  },
  {
    name: 'Perfect Strike VIP Bowling Cup',
    date: '2026-12-18',
    time: '18:30',
    zone: 'Perfect Strike VIP Zone',
    description:
      'An exclusive bowling competition featuring experienced players competing for the highest total score.',
    participants: '12 Players',
    format: 'Individual Score Competition',
    image: 2,
  },
  {
    name: 'Cosmic Galaxy Bowling Open',
    date: '2026-12-20',
    time: '16:00',
    zone: 'Cosmic Galaxy Zone',
    description:
      'A space-themed bowling tournament combining competitive gameplay with spectacular cosmic lighting.',
    participants: '20 Players',
    format: 'Group Stage + Finals',
    image: 3,
  },
  {
    name: 'Golden Strike Challenge',
    date: '2026-12-22',
    time: '17:30',
    zone: 'Golden Strike Zone',
    description:
      'A competitive event focused on precision, strike consistency, and high-scoring performances.',
    participants: '18 Players',
    format: 'Highest Score Wins',
    image: 4,
  },
  {
    name: 'Family Bowling Festival Cup',
    date: '2026-12-24',
    time: '14:00',
    zone: 'Family Bowling Zone',
    description:
      'A friendly team bowling competition designed for families and groups looking to enjoy a relaxed tournament atmosphere.',
    participants: '8 Teams',
    format: 'Team Competition',
    image: 5,
  },
  {
    name: 'Thunder Strike Masters',
    date: '2026-12-27',
    time: '20:00',
    zone: 'Thunder Strike Zone',
    description:
      'A high-energy bowling championship featuring experienced competitors and challenging elimination rounds.',
    participants: '16 Players',
    format: 'Head-to-Head Elimination',
    image: 6,
  },
  {
    name: 'Perfect Strike Bowling Grand Final',
    date: '2026-12-30',
    time: '19:30',
    zone: 'Perfect Strike Tournament Arena',
    description:
      'The final championship event of the season, bringing together leading players for a prestigious bowling competition.',
    participants: '16 Players',
    format: 'Championship Finals',
    image: 0,
  },
].map((t, i) => ({ ...t, id: `tournament-${i + 1}` }));
