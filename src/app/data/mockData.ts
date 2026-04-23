export interface Product {
  id: string;
  name: string;
  type: 'premade' | 'curated';
  description: string;
  baseRtd: string;
  image: string;
  price: number;
  caffeineLevel: 'Low' | 'Medium' | 'High';
  flavorTags: string[];
  ingredients: string[];
  isDairyFree?: boolean;
  isSugarFree?: boolean;
  specialOffer?: string;
}

export interface Mood {
  id: string;
  label: string;
  description: string;
  emoji: string;
  color: string;
  image: string;
}

export interface Testimonial {
  id: string;
  userId: string;
  userName: string;
  country: string;
  countryFlag: string;
  mixId: string;
  text: string;
  createdAt: string;
  avatar: string;
}

export const moods: Mood[] = [
  {
    id: 'chill',
    label: 'Chill',
    description: 'Relaxed and mellow vibes',
    emoji: '😌',
    color: '#7e57c2',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=400&fit=crop'
  },
  {
    id: 'focused',
    label: 'Focused',
    description: 'Sharp and productive energy',
    emoji: '🎯',
    color: '#26a69a',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=400&fit=crop'
  },
  {
    id: 'bold',
    label: 'Bold',
    description: 'Strong and confident',
    emoji: '⚡',
    color: '#d32f2f',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop'
  },
  {
    id: 'romantic',
    label: 'Romantic',
    description: 'Sweet and dreamy',
    emoji: '💕',
    color: '#ec407a',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'
  },
  {
    id: 'energized',
    label: 'Energized',
    description: 'Ready to conquer the day',
    emoji: '🔥',
    color: '#ff6f00',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop'
  },
  {
    id: 'sleepy',
    label: 'Sleepy',
    description: 'Need a gentle wake-up',
    emoji: '😴',
    color: '#5c6bc0',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'
  },
  {
    id: 'curious',
    label: 'Curious',
    description: 'Exploring new flavors',
    emoji: '🤔',
    color: '#ffa726',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&h=400&fit=crop'
  },
  {
    id: 'productive',
    label: 'Productive',
    description: 'Get things done mode',
    emoji: '💼',
    color: '#66bb6a',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&h=400&fit=crop'
  },
  {
    id: 'flirty',
    label: 'Flirty',
    description: 'Playful and fun',
    emoji: '😘',
    color: '#ff4081',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=400&fit=crop'
  },
  {
    id: 'drained',
    label: 'Drained',
    description: 'Need serious recharge',
    emoji: '😩',
    color: '#8d6e63',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=400&fit=crop'
  }
];

export const products: Product[] = [
  {
    id: 'latte-classic',
    name: 'Riyse & Brew Co. Creamy Latte',
    type: 'premade',
    description: 'Smooth and creamy classic latte for everyday enjoyment',
    baseRtd: 'Latte',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=600&fit=crop',
    price: 120,
    caffeineLevel: 'Medium',
    flavorTags: ['Creamy', 'Smooth', 'Classic'],
    ingredients: ['Coffee Extract', 'Milk', 'Sugar', 'Natural Flavors'],
    specialOffer: 'Buy 2, Get 10% Off'
  },
  {
    id: 'mocha-intense',
    name: 'Riyse & Brew Co. Rich Mocha',
    type: 'premade',
    description: 'Indulgent chocolate mocha with a rich coffee kick',
    baseRtd: 'Mocha',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop',
    price: 140,
    caffeineLevel: 'High',
    flavorTags: ['Chocolatey', 'Rich', 'Indulgent'],
    ingredients: ['Coffee Extract', 'Milk', 'Cocoa', 'Sugar', 'Natural Flavors'],
    specialOffer: 'Free shipping above ₹499'
  },
  {
    id: 'protein-power',
    name: 'Riyse & Brew Co. Protein Plus',
    type: 'premade',
    description: 'Energy boost with added protein for your active lifestyle',
    baseRtd: 'Protein',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop',
    price: 180,
    caffeineLevel: 'High',
    flavorTags: ['Energizing', 'Protein-Packed', 'Strong'],
    ingredients: ['Coffee Extract', 'Whey Protein', 'Milk', 'Sugar'],
    specialOffer: 'Buy 3, Get 15% Off'
  },
  {
    id: 'vanilla-smooth',
    name: 'Riyse & Brew Co. Vanilla Dream',
    type: 'premade',
    description: 'Sweet vanilla notes with smooth coffee blend',
    baseRtd: 'Vanilla Latte',
    image: 'https://images.unsplash.com/photo-1542297284-3e37f0a084d9?w=600&h=600&fit=crop',
    price: 130,
    caffeineLevel: 'Low',
    flavorTags: ['Sweet', 'Vanilla', 'Smooth'],
    ingredients: ['Coffee Extract', 'Milk', 'Vanilla', 'Sugar'],
    specialOffer: 'Buy 2, Get 10% Off'
  },
  {
    id: 'caramel-delight',
    name: 'Riyse & Brew Co. Caramel Bliss',
    type: 'premade',
    description: 'Buttery caramel sweetness meets bold coffee',
    baseRtd: 'Caramel Latte',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop',
    price: 135,
    caffeineLevel: 'Medium',
    flavorTags: ['Caramel', 'Sweet', 'Buttery'],
    ingredients: ['Coffee Extract', 'Milk', 'Caramel Sauce', 'Sugar'],
    specialOffer: 'Free shipping above ₹499'
  },
  {
    id: 'cold-brew-black',
    name: 'Riyse & Brew Co. Cold Brew Black',
    type: 'premade',
    description: 'Pure and intense cold brew for coffee purists',
    baseRtd: 'Cold Brew',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&h=600&fit=crop',
    price: 150,
    caffeineLevel: 'High',
    flavorTags: ['Intense', 'Bold', 'Pure'],
    ingredients: ['Cold Brew Coffee Extract', 'Water'],
    isDairyFree: true,
    isSugarFree: true,
    specialOffer: 'Buy 2, Get 10% Off'
  },
  {
    id: 'hazelnut-heaven',
    name: 'Riyse & Brew Co. Hazelnut Heaven',
    type: 'premade',
    description: 'Nutty hazelnut flavor with creamy coffee',
    baseRtd: 'Hazelnut Latte',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&h=600&fit=crop',
    price: 140,
    caffeineLevel: 'Medium',
    flavorTags: ['Nutty', 'Creamy', 'Rich'],
    ingredients: ['Coffee Extract', 'Milk', 'Hazelnut Flavor', 'Sugar'],
    specialOffer: 'Buy 3, Get 15% Off'
  },
  {
    id: 'coconut-chill',
    name: 'Riyse & Brew Co. Coconut Chill',
    type: 'premade',
    description: 'Tropical coconut meets smooth coffee blend',
    baseRtd: 'Coconut Latte',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=600&fit=crop',
    price: 145,
    caffeineLevel: 'Low',
    flavorTags: ['Tropical', 'Smooth', 'Coconut'],
    ingredients: ['Coffee Extract', 'Coconut Milk', 'Sugar', 'Natural Flavors'],
    isDairyFree: true,
    specialOffer: 'Free shipping above ₹499'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    userId: 'u1',
    userName: 'Priya Sharma',
    country: 'India',
    countryFlag: '🇮🇳',
    mixId: 'latte-classic',
    text: 'Perfect for my morning commute! Smooth and not too strong.',
    createdAt: '2025-11-10',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 't2',
    userId: 'u2',
    userName: 'David Kim',
    country: 'South Korea',
    countryFlag: '🇰🇷',
    mixId: 'mocha-intense',
    text: 'The chocolate flavor is incredible! My go-to for late nights.',
    createdAt: '2025-11-11',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: 't3',
    userId: 'u3',
    userName: 'Sarah Johnson',
    country: 'USA',
    countryFlag: '🇺🇸',
    mixId: 'protein-power',
    text: 'Great post-workout drink! Love the protein boost.',
    createdAt: '2025-11-09',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
  {
    id: 't4',
    userId: 'u4',
    userName: 'Miguel Santos',
    country: 'Brazil',
    countryFlag: '🇧🇷',
    mixId: 'vanilla-smooth',
    text: 'Deliciously sweet without being overpowering. Perfect!',
    createdAt: '2025-11-12',
    avatar: 'https://i.pravatar.cc/150?img=4'
  },
  {
    id: 't5',
    userId: 'u5',
    userName: 'Emma Chen',
    country: 'Singapore',
    countryFlag: '🇸🇬',
    mixId: 'caramel-delight',
    text: 'My favorite! The caramel taste is authentic and rich.',
    createdAt: '2025-11-13',
    avatar: 'https://i.pravatar.cc/150?img=5'
  },
  {
    id: 't6',
    userId: 'u6',
    userName: 'Luca Rossi',
    country: 'Italy',
    countryFlag: '🇮🇹',
    mixId: 'cold-brew-black',
    text: 'Finally, a quality cold brew RTD. Strong and smooth!',
    createdAt: '2025-11-08',
    avatar: 'https://i.pravatar.cc/150?img=6'
  }
];

export const timeOfDay = [
  { id: 'morning', label: 'Morning', emoji: '🌅' },
  { id: 'afternoon', label: 'Afternoon', emoji: '☀️' },
  { id: 'evening', label: 'Evening', emoji: '🌆' },
  { id: 'night', label: 'Night', emoji: '🌙' },
  { id: 'anytime', label: 'Anytime', emoji: '⏰' }
];

export const activities = [
  { id: 'gym', label: 'Gym', emoji: '💪' },
  { id: 'study', label: 'Study', emoji: '📚' },
  { id: 'work', label: 'Work Meeting', emoji: '💼' },
  { id: 'relax', label: 'Relaxing', emoji: '🧘' },
  { id: 'commute', label: 'Commute', emoji: '🚗' },
  { id: 'social', label: 'Socializing', emoji: '👥' },
  { id: 'creative', label: 'Creative Work', emoji: '🎨' }
];

export const preferences = [
  { id: 'dairy-free', label: 'Dairy-Free', emoji: '🥥' },
  { id: 'sugar-free', label: 'No Sugar', emoji: '🚫' },
  { id: 'high-caffeine', label: 'High Caffeine', emoji: '⚡' },
  { id: 'low-caffeine', label: 'Low Caffeine', emoji: '😌' }
];