import { HeadshotStyle } from './types';

export const HEADSHOT_STYLES: HeadshotStyle[] = [
  {
    id: 'corporate-grey',
    name: 'Corporate Grey',
    description: 'Classic professional look with a neutral grey backdrop.',
    prompt: 'A professional corporate headshot with a clean, solid grey studio background. The person is wearing professional business attire (suit or blazer). High-end studio lighting, sharp focus, professional photography.',
    previewUrl: 'https://picsum.photos/seed/corp/400/400'
  },
  {
    id: 'modern-tech',
    name: 'Modern Tech Office',
    description: 'Modern, approachable look in a bright tech office setting.',
    prompt: 'A professional headshot in a modern, bright tech office with a blurred background showing glass walls and plants. The person is wearing smart-casual business attire. Natural bright lighting, professional depth of field.',
    previewUrl: 'https://picsum.photos/seed/tech/400/400'
  },
  {
    id: 'outdoor-natural',
    name: 'Outdoor Natural',
    description: 'Warm and friendly look with natural outdoor lighting.',
    prompt: 'A professional headshot taken outdoors with a soft-focus natural background (park or urban greenery). Warm natural sunlight, soft shadows, professional portrait photography.',
    previewUrl: 'https://picsum.photos/seed/outdoor/400/400'
  },
  {
    id: 'minimalist-white',
    name: 'Minimalist White',
    description: 'Clean, high-key look with a pure white background.',
    prompt: 'A high-key professional headshot with a pure white background. Bright, even studio lighting, minimalist aesthetic, sharp details.',
    previewUrl: 'https://picsum.photos/seed/minimal/400/400'
  }
];
