import { Product, Athlete } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'original',
    name: 'Monster Energy Original',
    flavor: 'Original',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1622543925917-763c34d15384?auto=format&fit=crop&q=80&w=400',
    description: 'Tear into a can of the meanest energy drink on the planet, Monster Energy. It\'s the ideal combo of the right ingredients in the right proportion to deliver the big bad buzz that only Monster can.',
    category: 'original',
    isBestseller: true,
    bundlePrice: 29.99
  },
  {
    id: 'ultra-white',
    name: 'Monster Ultra White',
    flavor: 'Zero Ultra',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1543258103-a62bdc069871?auto=format&fit=crop&q=80&w=400',
    description: 'Some people are impossible to please. As soon as they get what they thought they wanted they always want more. Our team riders and Monster Girls are no different... they\'ve been dropping some hints lately.',
    category: 'ultra',
    isNew: true,
    bundlePrice: 29.99
  },
  {
    id: 'mango-loco',
    name: 'Monster Mango Loco',
    flavor: 'Mango Loco',
    price: 3.49,
    image: 'https://images.unsplash.com/photo-1622543925917-763c34d15384?auto=format&fit=crop&q=80&w=400',
    description: 'On the eve of October 31st each year friends and family gather to celebrate "Dia de Los Muertos." Marigolds, mysticism, and memories combined with food and drink entice the souls of the departed to join the party.',
    category: 'juice',
    bundlePrice: 34.99
  },
  {
    id: 'reign-razzle',
    name: 'Reign Razzle Berry',
    flavor: 'Razzle Berry',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1543258103-a62bdc069871?auto=format&fit=crop&q=80&w=400',
    description: 'Fuel your high-performance lifestyle with Reign Total Body Fuel. Blended with BCAAs, 300mg of Natural Caffeine, CoQ10 & Electrolytes, Reign is designed for your active lifestyle.',
    category: 'reign',
    bundlePrice: 39.99
  }
];

export const ATHLETES: Athlete[] = [
  {
    id: 'lewis-hamilton',
    name: 'Lewis Hamilton',
    sport: 'Formula 1',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400',
    bio: '7-time World Champion. A legend of the track and a global icon of speed and precision.'
  },
  {
    id: 'nyjah-huston',
    name: 'Nyjah Huston',
    sport: 'Skateboarding',
    image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?auto=format&fit=crop&q=80&w=400',
    bio: 'The most decorated street skater in history. Pushing the limits of what\'s possible on four wheels.'
  },
  {
    id: 'conor-mcgregor',
    name: 'Conor McGregor',
    sport: 'MMA',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=400',
    bio: 'The Notorious. A two-division UFC champion who redefined the sport of mixed martial arts.'
  }
];
