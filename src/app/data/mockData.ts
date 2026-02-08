export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  pricePerDay: number;
  imageUrl: string;
  condition: 'Like New' | 'Good' | 'Fair';
  availability: string;
  owner: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
  };
  rating: number;
  totalRatings: number;
}

export const mockItems: Item[] = [
  {
    id: '1',
    title: 'MacBook Pro 14" 2021',
    description: 'Perfect for coding and design work. M1 Pro chip, 16GB RAM.',
    category: 'Electronics',
    pricePerDay: 15,
    imageUrl: 'https://images.unsplash.com/photo-1625297672303-64bf96394e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtYWNib29rJTIwZGVza3xlbnwxfHx8fDE3NzA0OTA5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Like New',
    availability: 'Available now',
    owner: {
      id: 'user1',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      rating: 4.9,
      verified: true
    },
    rating: 4.9,
    totalRatings: 23
  },
  {
    id: '2',
    title: 'Calculus Textbook Bundle',
    description: 'Calculus I & II textbooks. Stewart Edition. Includes solution manual.',
    category: 'Textbooks',
    pricePerDay: 3,
    imageUrl: 'https://images.unsplash.com/photo-1755620500895-b693799658ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMHN0YWNrJTIwYm9va3N8ZW58MXx8fHwxNzcwNTUyMjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Good',
    availability: 'Available Feb 15',
    owner: {
      id: 'user2',
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      rating: 4.7,
      verified: true
    },
    rating: 4.8,
    totalRatings: 15
  },
  {
    id: '3',
    title: 'NutriBullet Blender',
    description: 'High-speed blender for smoothies and meal prep. Barely used.',
    category: 'Kitchen',
    pricePerDay: 4,
    imageUrl: 'https://images.unsplash.com/photo-1762186540963-efa1702b3379?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYmxlbmRlciUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NzA1NTIyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Like New',
    availability: 'Available now',
    owner: {
      id: 'user3',
      name: 'Emma Williams',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      rating: 5.0,
      verified: true
    },
    rating: 5.0,
    totalRatings: 8
  },
  {
    id: '4',
    title: 'Mountain Bike - Trek',
    description: '21-speed mountain bike. Great for campus and trail riding.',
    category: 'Sports',
    pricePerDay: 8,
    imageUrl: 'https://images.unsplash.com/photo-1760588774804-7e048f01f50c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwYmlrZSUyMG1vZGVybnxlbnwxfHx8fDE3NzA1NTIyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Good',
    availability: 'Available now',
    owner: {
      id: 'user4',
      name: 'James Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      rating: 4.6,
      verified: true
    },
    rating: 4.7,
    totalRatings: 12
  },
  {
    id: '5',
    title: 'Canon EOS Rebel T7 Camera',
    description: 'DSLR camera with 18-55mm lens. Perfect for photography class.',
    category: 'Electronics',
    pricePerDay: 12,
    imageUrl: 'https://images.unsplash.com/photo-1735980968208-1b85bdcd857b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBkc2xyJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzcwNTM2NzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Like New',
    availability: 'Available Feb 20',
    owner: {
      id: 'user5',
      name: 'Olivia Martinez',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      rating: 4.9,
      verified: true
    },
    rating: 4.9,
    totalRatings: 18
  },
  {
    id: '6',
    title: 'Modern Desk Lamp',
    description: 'LED desk lamp with adjustable brightness. Great for studying.',
    category: 'Furniture',
    pricePerDay: 2,
    imageUrl: 'https://images.unsplash.com/photo-1766411503488-f90eef1124bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNrJTIwbGFtcCUyMG1vZGVybnxlbnwxfHx8fDE3NzA0MzA0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Good',
    availability: 'Available now',
    owner: {
      id: 'user6',
      name: 'David Kim',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
      rating: 4.8,
      verified: true
    },
    rating: 4.6,
    totalRatings: 9
  },
  {
    id: '7',
    title: 'Organic Chemistry Study Set',
    description: 'Textbook + molecular model kit. McMurry 9th edition.',
    category: 'Textbooks',
    pricePerDay: 4,
    imageUrl: 'https://images.unsplash.com/photo-1755620500895-b693799658ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMHN0YWNrJTIwYm9va3N8ZW58MXx8fHwxNzcwNTUyMjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Good',
    availability: 'Available now',
    owner: {
      id: 'user7',
      name: 'Sophia Lee',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      rating: 4.7,
      verified: true
    },
    rating: 4.7,
    totalRatings: 11
  },
  {
    id: '8',
    title: 'iPad Pro 11" with Apple Pencil',
    description: 'Perfect for note-taking and digital art. 256GB storage.',
    category: 'Electronics',
    pricePerDay: 10,
    imageUrl: 'https://images.unsplash.com/photo-1625297672303-64bf96394e10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtYWNib29rJTIwZGVza3xlbnwxfHx8fDE3NzA0OTA5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    condition: 'Like New',
    availability: 'Available Feb 12',
    owner: {
      id: 'user8',
      name: 'Lucas Anderson',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150',
      rating: 4.9,
      verified: true
    },
    rating: 5.0,
    totalRatings: 20
  }
];
