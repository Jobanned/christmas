export type PhotoCategory = 'digicam' | 'dates' | 'foods' | 'wish';

export interface MemoryPhoto {
  id: string;
  slotLabel: string;
  category: PhotoCategory;
  /**
   * Drop your real images into `public/images/...` and set the path here,
   * e.g. '/images/digicam-01.jpg'. Leave empty ('') to show the cute placeholder.
   */
  src: string;
  title: string;
  caption: string;
  date: string;
  meta?: string; // e.g. location for dates, camera note for digicam, spot for foods
  rating?: number; // 1-5 hearts for foods
  rotation: number; // polaroid tilt in degrees
  placeholderTone: 'rose' | 'pine' | 'cream' | 'cocoa' | 'berry' | 'gold';
}

export interface WishNote {
  id: string;
  text: string;
  color: 'burgundy' | 'forest';
  rotation: number;
}

/**
 * 1) DIGICAM — Christmas Tree Ornaments (10 photos around the tree)
 * When clicked, each ornament expands into a clean Polaroid photo frame (no captions).
 */
export const DIGICAM_PHOTOS: MemoryPhoto[] = [
  {
    id: 'digi-1',
    slotLabel: 'Photo 01',
    category: 'digicam',
    src: '/images/akwe.jpg',
    title: 'Akwe',
    caption: '',
    date: '',
    rotation: -3,
    placeholderTone: 'gold',
  },
  {
    id: 'digi-2',
    slotLabel: 'Photo 02',
    category: 'digicam',
    src: '/images/annual.jpg',
    title: 'Annual',
    caption: '',
    date: '',
    rotation: 2.5,
    placeholderTone: 'rose',
  },
  {
    id: 'digi-3',
    slotLabel: 'Photo 03',
    category: 'digicam',
    src: '/images/dahunog.jpg',
    title: 'Dahunog',
    caption: '',
    date: '',
    rotation: -2.5,
    placeholderTone: 'pine',
  },
  {
    id: 'digi-4',
    slotLabel: 'Photo 04',
    category: 'digicam',
    src: '/images/dumag.jpg',
    title: 'Dumag',
    caption: '',
    date: '',
    rotation: 3.5,
    placeholderTone: 'berry',
  },
  {
    id: 'digi-5',
    slotLabel: 'Photo 05',
    category: 'digicam',
    src: '/images/going-home.jpg',
    title: 'Going Home',
    caption: '',
    date: '',
    rotation: -2,
    placeholderTone: 'cream',
  },
  {
    id: 'digi-6',
    slotLabel: 'Photo 06',
    category: 'digicam',
    src: '/images/no-sleep.jpg',
    title: 'No Sleep',
    caption: '',
    date: '',
    rotation: 2,
    placeholderTone: 'cocoa',
  },
  {
    id: 'digi-7',
    slotLabel: 'Photo 07',
    category: 'digicam',
    src: '/images/random-night.jpg',
    title: 'Random Night',
    caption: '',
    date: '',
    rotation: -3.5,
    placeholderTone: 'rose',
  },
  {
    id: 'digi-8',
    slotLabel: 'Photo 08',
    category: 'digicam',
    src: '/images/simala.jpg',
    title: 'Simala',
    caption: '',
    date: '',
    rotation: 3,
    placeholderTone: 'pine',
  },
  {
    id: 'digi-9',
    slotLabel: 'Photo 09',
    category: 'digicam',
    src: '/images/sinulog.jpg',
    title: 'Sinulog',
    caption: '',
    date: '',
    rotation: -2.5,
    placeholderTone: 'gold',
  },
  {
    id: 'digi-10',
    slotLabel: 'Photo 10',
    category: 'digicam',
    src: '/images/thesis-defense.jpg',
    title: 'Thesis Defense',
    caption: '',
    date: '',
    rotation: 2.5,
    placeholderTone: 'berry',
  },
];

/**
 * 2) DATES — Picnic Theme Adventures (4 photos)
 */
export const DATE_PHOTOS: MemoryPhoto[] = [
  {
    id: 'date-1',
    slotLabel: 'Date 01',
    category: 'dates',
    src: '/images/aniv.jpg',
    title: 'Anniversary',
    caption: '',
    date: '',
    rotation: -3,
    placeholderTone: 'rose',
  },
  {
    id: 'date-2',
    slotLabel: 'Date 02',
    category: 'dates',
    src: '/images/birthday.jpg',
    title: 'Birthday',
    caption: '',
    date: '',
    rotation: 2.5,
    placeholderTone: 'gold',
  },
  {
    id: 'date-3',
    slotLabel: 'Date 03',
    category: 'dates',
    src: '/images/padagat.jpg',
    title: 'Padagat',
    caption: '',
    date: '',
    rotation: -2.2,
    placeholderTone: 'pine',
  },
  {
    id: 'date-4',
    slotLabel: 'Date 04',
    category: 'dates',
    src: '/images/vivace.jpg',
    title: 'Vivace',
    caption: '',
    date: '',
    rotation: 3.2,
    placeholderTone: 'berry',
  },
];

/**
 * 3) FOODS — Everything We Ate This Year (5 photos, no captions)
 */
export const FOOD_PHOTOS: MemoryPhoto[] = [
  {
    id: 'food-1',
    slotLabel: 'Bite 01',
    category: 'foods',
    src: '/images/boyax.jpg',
    title: 'Boyax',
    caption: '',
    date: '',
    rotation: -2.8,
    placeholderTone: 'pine',
  },
  {
    id: 'food-2',
    slotLabel: 'Bite 02',
    category: 'foods',
    src: '/images/jonies.jpg',
    title: 'Jonies',
    caption: '',
    date: '',
    rotation: 2.6,
    placeholderTone: 'gold',
  },
  {
    id: 'food-3',
    slotLabel: 'Bite 03',
    category: 'foods',
    src: '/images/pizza.jpg',
    title: 'Pizza',
    caption: '',
    date: '',
    rotation: -2.2,
    placeholderTone: 'rose',
  },
  {
    id: 'food-4',
    slotLabel: 'Bite 04',
    category: 'foods',
    src: '/images/urbankitchen.jpg',
    title: 'Urban Kitchen',
    caption: '',
    date: '',
    rotation: 3,
    placeholderTone: 'cocoa',
  },
  {
    id: 'food-5',
    slotLabel: 'Bite 05',
    category: 'foods',
    src: '/images/ramen.jpg',
    title: 'Ramen',
    caption: '',
    date: '',
    rotation: -1.8,
    placeholderTone: 'berry',
  },
];

/**
 * 4) WISHES — Two heart photo cutouts next to the gingerbread on the Letter page
 */
export const WISH_PHOTOS: [MemoryPhoto, MemoryPhoto] = [
  {
    id: 'wish-1',
    slotLabel: 'Heart 01',
    category: 'wish',
    src: '',
    title: 'My Favorite Person',
    caption: 'Always cheering you on through every single chapter.',
    date: '2026',
    rotation: -3,
    placeholderTone: 'rose',
  },
  {
    id: 'wish-2',
    slotLabel: 'Heart 02',
    category: 'wish',
    src: '',
    title: 'Here’s to Us',
    caption: 'To many more Christmases side by side.',
    date: '2026',
    rotation: 3,
    placeholderTone: 'gold',
  },
];

/**
 * Sweet Letter Content — Customize anytime!
 */
export const LETTER_CONTENT = {
  heading: 'Merry Christmas, Love!',
  greeting: 'Merry Christmas, my love!',
  paragraphs: [
    'Having you by my side is truly the greatest gift I could ever ask for, and every moment we’ve shared this year has made the season feel even brighter. Whether we are laughing over the simplest things, taking photos, or arguing food spots to go to, your warmth, patience, and smile make everything better.',
    'Thank you for everything, every late-night snack run, and every quiet moment in between. You bring so much joy and comfort into my life, and I am endlessly grateful to call you mine.',
    'As we celebrate this holiday season and look ahead to a brand-new year, my biggest wish is to keep building more memories, adventures, and cozy nights with you. Thank you for always being my safe place, my biggest supporter, and my favorite person in the whole world.',
  ],
  signOff: 'Always yours,',
  signature: 'Karl Jovanne',
};

/**
 * Heart wish notes around the gingerbread (matching your reference screenshot!)
 */
export const WISH_NOTES: WishNote[] = [
  {
    id: 'w1',
    text: 'I wish you endless happiness and reasons to smile every single day this Christmas and beyond.',
    color: 'burgundy',
    rotation: -8,
  },
  {
    id: 'w2',
    text: 'I wish for us to create more unforgettable memories together.',
    color: 'forest',
    rotation: 7,
  },
  {
    id: 'w3',
    text: 'May all your hard work pay off in the coming year, bringing you joy and success.',
    color: 'forest',
    rotation: -6,
  },
  {
    id: 'w4',
    text: 'May our love continue to grow stronger, deeper, and sweeter with every season we share.',
    color: 'burgundy',
    rotation: 6,
  },
  {
    id: 'w5',
    text: 'I wish you good health, gentle days, and all the peace your heart deserves.',
    color: 'burgundy',
    rotation: -4,
  },
  {
    id: 'w6',
    text: 'Above all, I wish you always feel deeply loved, cherished, and appreciated.',
    color: 'forest',
    rotation: 5,
  },
];
