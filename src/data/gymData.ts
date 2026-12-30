import heroGymImg from '../assets/images/hero_gym_1798629940527.jpg';
import galleryDumbbellsImg from '../assets/images/gallery_dumbbells_1798629940268.jpg';
import galleryStrengthImg from '../assets/images/gallery_strength_1798629940453.jpg';
import galleryCardioImg from '../assets/images/gallery_cardio_1798629941687.jpg';
import galleryTurfImg from '../assets/images/gallery_turf_1798629942110.jpg';
import aboutGymImg from '../assets/images/about_gym_1798629942574.jpg';

export const EASE_ATHLETIC: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PHONE_TEL = 'tel:+918082042755';
export const PHONE_DISPLAY = '080820 42755';
export const WHATSAPP_BASE = 'https://wa.me/918082042755';
export const DEFAULT_WA_MSG = encodeURIComponent(
  'Hello FITNESS 1ST GYM! I am interested in joining your gym. Could you please share your membership plans and details?'
);
export const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=FITNESS+1ST+GYM+Yashodeep+Heights+Sector+29C+Airoli+Navi+Mumbai+400701';
export const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=FITNESS%201ST%20GYM%20Yashodeep%20Heights%20Sector%2029C%20Airoli%20Navi%20Mumbai%20400701&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const HERO_IMAGE_URL = heroGymImg;
export const ABOUT_IMAGE_URL = galleryStrengthImg;
export const WHY_CHOOSE_IMAGE_URL = aboutGymImg;

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Membership', href: '#membership' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export type FacilityIconName =
  | 'dumbbell'
  | 'user-check'
  | 'maximize-2'
  | 'flame'
  | 'sparkles'
  | 'car';

export interface FacilityItem {
  icon: FacilityIconName;
  title: string;
  description: string;
  tag: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    icon: 'dumbbell',
    title: 'MODERN EQUIPMENT',
    description: 'Modern workout equipment for different fitness goals.',
    tag: 'Strength & Conditioning',
  },
  {
    icon: 'user-check',
    title: 'PROFESSIONAL TRAINERS',
    description: 'Get guidance and support from professional trainers.',
    tag: 'Expert Coaching',
  },
  {
    icon: 'maximize-2',
    title: 'SPACIOUS WORKOUT AREA',
    description: 'A comfortable and spacious workout environment.',
    tag: 'Open Floor',
  },
  {
    icon: 'flame',
    title: 'WEIGHT LOSS SUPPORT',
    description: 'Work towards your weight-loss and fitness goals.',
    tag: 'Goal-Focused',
  },
  {
    icon: 'sparkles',
    title: 'HYGIENIC ENVIRONMENT',
    description: 'A clean and comfortable place to work out.',
    tag: 'Sanitized Daily',
  },
  {
    icon: 'car',
    title: 'FREE PARKING',
    description: 'Convenient parking facilities for gym members.',
    tag: 'Member Access',
  },
];

export interface GalleryItem {
  src: string;
  title: string;
  category: string;
  span: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: heroGymImg,
    title: 'Main Strength Floor',
    category: 'Gym Interior',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: galleryDumbbellsImg,
    title: 'Free Weights & Dumbbells',
    category: 'Dumbbells & Weights',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    src: galleryStrengthImg,
    title: 'Olympic Lifting Zone',
    category: 'Strength Training',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: galleryCardioImg,
    title: 'Cardio Conditioning Deck',
    category: 'Cardio Machines',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: galleryTurfImg,
    title: 'Functional Training Turf',
    category: 'Workout Areas',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: aboutGymImg,
    title: 'Training Environment',
    category: 'Fitness Studio',
    span: 'md:col-span-3 md:row-span-1',
  },
];

export const WHY_CHOOSE_POINTS: string[] = [
  'Modern workout equipment',
  'Professional and knowledgeable trainers',
  'Spacious workout environment',
  'Supportive fitness atmosphere',
  'Convenient location in Airoli',
  'Flexible monthly membership packages',
];

export interface MembershipPlan {
  title: string;
  tag: string;
  description: string;
  waText: string;
  featured: boolean;
}

export const MEMBERSHIPS: MembershipPlan[] = [
  {
    title: 'Monthly Membership',
    tag: 'Flexible Access',
    description:
      'Train on your schedule with full access to our modern strength machines, free weights, and cardio floor.',
    waText:
      'Hello FITNESS 1ST GYM! I would like to enquire about your Monthly Membership pricing and timings.',
    featured: false,
  },
  {
    title: 'Fitness Training',
    tag: 'Guided Coaching',
    description:
      'Structured workouts with professional trainer guidance to build strength, stamina, and proper lifting form.',
    waText:
      'Hello FITNESS 1ST GYM! I am interested in Fitness Training with trainer guidance. Please share details and pricing.',
    featured: true,
  },
  {
    title: 'Weight Loss Journey',
    tag: 'Transformation Focus',
    description:
      'Dedicated support for sustainable fat loss, conditioning, and consistent progress at your own pace.',
    waText:
      'Hello FITNESS 1ST GYM! I want to start a Weight Loss Journey at your gym. Could you share the package details?',
    featured: false,
  },
];

export interface ReviewItem {
  quote: string;
  label: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    quote:
      'The gym is so good. Must go for Airoli and Rabale residents. Sanjay sir has some exceptional knowledge about the fitness industry.',
    label: 'Airoli & Rabale Member',
  },
  {
    quote:
      'Environment is good and hygienic and good place to workout, machines and equipment are very good.',
    label: 'Verified Google Review',
  },
  {
    quote:
      "I have been working out here since a year and it's been a very great experience with professional trainers and updated equipment for all kinds of workout.",
    label: '1-Year Member',
  },
];
