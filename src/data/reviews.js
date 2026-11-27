import engagementThumb from '../assets/optimized/thumbs/engagement.webp';
import pellikuthuruThumb from '../assets/optimized/thumbs/pellikuthuru.webp';
import receptionThumb from '../assets/optimized/thumbs/reception.webp';
import sreemanthamThumb from '../assets/optimized/thumbs/sreemantham.webp';
import weddingThumb from '../assets/optimized/thumbs/wedding.webp';

/**
 * Sample client reviews paired with real look photographs from `Services Images`.
 * Uses the same optimized thumbnail assets as Services so each image is fetched once.
 *
 * NOTE: These entries are sample placeholder testimonials for layout preview only
 * until verified client feedback is provided. Replace each entry with genuine
 * client feedback before treating them as verified testimonials.
 *
 * @property {string} id - Unique identifier for the sample review card
 * @property {string} clientName - Sample client name for layout preview
 * @property {string} occasion - Occasion matching the corresponding photograph
 * @property {string} reviewText - Sample occasion-specific review copy
 * @property {string} image - Optimized thumbnail asset matching `Services`
 * @property {string} imagePosition - CSS object-position for circular face framing
 * @property {number} [imageScale] - Optional subtle zoom for full-length portraits
 * @property {string} [imageOrigin] - Transform origin paired with imageScale
 * @property {boolean} isSample - Marks entry as sample placeholder content
 */
export const SAMPLE_REVIEWS = [
  {
    id: 'sample-engagement',
    clientName: 'Sahithi Rao',
    occasion: 'Engagement',
    reviewText:
      'The soft pink shimmer eyes and berry lip looked radiant with my pastel and emerald silk saree, and the base felt light in every close up portrait.',
    image: engagementThumb,
    imagePosition: '50% 22%',
    isSample: true,
  },
  {
    id: 'sample-pellikuthuru',
    clientName: 'Keerthana Varma',
    occasion: 'Pellikuthuru',
    reviewText:
      'Getting ready at home for my Pellikuthuru ritual felt so calm. The classic kohl eyes, jasmine floral hair, and warm glow matched my navy silk saree beautifully.',
    image: pellikuthuruThumb,
    imagePosition: '56% 30%',
    isSample: true,
  },
  {
    id: 'sample-wedding',
    clientName: 'Ananya Reddy',
    occasion: 'Wedding',
    reviewText:
      'My muhurtham makeup stayed fresh and luminous through every ritual in the crimson silk saree, and the bridal hair and jewelry setting felt completely effortless.',
    image: weddingThumb,
    imagePosition: '68% 42%',
    isSample: true,
  },
  {
    id: 'sample-reception',
    clientName: 'Meghana Nair',
    occasion: 'Reception',
    reviewText:
      'My dusty rose reception lehenga look held up beautifully under stage lights all evening, with soft rose lips and a smooth finish that needed zero touch ups.',
    image: receptionThumb,
    imagePosition: '49% 19%',
    imageScale: 1.55,
    imageOrigin: '49% 19%',
    isSample: true,
  },
  {
    id: 'sample-sreemantham',
    clientName: 'Divya Kulkarni',
    occasion: 'Sreemantham',
    reviewText:
      'For my Sreemantham ceremony at home, Neela kept the makeup breathable and gentle, pairing soft defined eyes with a rich lip shade for my lilac silk saree.',
    image: sreemanthamThumb,
    imagePosition: '50% 24%',
    isSample: true,
  },
];
