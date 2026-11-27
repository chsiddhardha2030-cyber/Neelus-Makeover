import birthdayThumb from '../assets/optimized/thumbs/birthday.webp';
import brideMaidsThumb from '../assets/optimized/thumbs/bride-maids.webp';
import christianBrideThumb from '../assets/optimized/thumbs/christian-bride.webp';
import duskySkinToneThumb from '../assets/optimized/thumbs/dusky-skin-tone.webp';
import engagementThumb from '../assets/optimized/thumbs/engagement.webp';
import guestThumb from '../assets/optimized/thumbs/guest.webp';
import haldiThumb from '../assets/optimized/thumbs/haldi.webp';
import halfSareeThumb from '../assets/optimized/thumbs/half-saree.webp';
import mehendiThumb from '../assets/optimized/thumbs/mehendi.webp';
import muslimWeddingThumb from '../assets/optimized/thumbs/muslim-wedding.webp';
import pellikuthuruThumb from '../assets/optimized/thumbs/pellikuthuru.webp';
import preWeddingThumb from '../assets/optimized/thumbs/pre-wedding.webp';
import receptionThumb from '../assets/optimized/thumbs/reception.webp';
import sangeethThumb from '../assets/optimized/thumbs/sangeeth.webp';
import sareeDrapingStyleThumb from '../assets/optimized/thumbs/saree-draping-style.webp';
import sreemanthamThumb from '../assets/optimized/thumbs/sreemantham.webp';
import weddingThumb from '../assets/optimized/thumbs/wedding.webp';
import womenHairstylesThumb from '../assets/optimized/thumbs/women-different-hairstyles.webp';

export const SERVICES_LIST = [
  {
    id: 'bride-maids',
    title: 'Bride Maids',
    description: 'Coordinated, radiant looks for the bridal party.',
    detailDescription:
      'Cohesive, camera-ready makeup and hair styling designed so bridesmaids complement the bride effortlessly while staying comfortable and fresh throughout every ceremony.',
    highlights: [
      'Harmonized tones matched to bridesmaid outfits',
      'Lightweight, sweat-resistant base for long celebrations',
      'Coordinated hair styling and saree or lehenga draping support',
    ],
    thumbnailPosition: '50% 22%',
    thumbnail: {
      src: brideMaidsThumb,
      alt: 'Bride Maids makeup look featuring glowing skin and soft festive styling',
    },
    images: [
      {
        alt: 'Bride Maids makeup look featuring glowing skin and soft festive styling',
        load: () => import('../assets/optimized/detail/bride-maids.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'dusky-skin-tone',
    title: 'Dusky Skin Tone',
    description: 'True-to-tone artistry that celebrates rich complexions.',
    detailDescription:
      'Thoughtfully color-matched, ash-free base artistry tailored specifically for deep and dusky skin tones, highlighting natural warmth, sculpted luminosity, and rich lip and eye shades.',
    highlights: [
      'True-to-undertone foundation blending with zero grey cast',
      'Luminous cheek and eye accents suited for deep complexions',
      'Smooth, skin-like finish in both daylight and flash photography',
    ],
    thumbnailPosition: '50% 22%',
    thumbnail: {
      src: duskySkinToneThumb,
      alt: 'Dusky Skin Tone makeup look showcasing luminous foundation match and rich berry lip',
    },
    images: [
      {
        alt: 'Dusky Skin Tone makeup look showcasing luminous foundation match and rich berry lip',
        load: () => import('../assets/optimized/detail/dusky-skin-tone.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'engagement',
    title: 'Engagement',
    description: 'Refined, luminous glamour for your ring ceremony.',
    detailDescription:
      'Soft-glam bridal artistry crafted for engagement ceremonies, balancing delicate eye definition, seamless skin radiance, and elegant hairstyling for close-up portraits and family celebrations.',
    highlights: [
      'Soft-glam complexion tailored to daytime or evening lighting',
      'Balanced eye and lip palette matched to your silk saree or gown',
      'On-location dressing, jewelry setting, and floral hair finish',
    ],
    thumbnailPosition: '50% 22%',
    thumbnail: {
      src: engagementThumb,
      alt: 'Engagement makeup look with refined bridal glow and traditional jewelry',
    },
    images: [
      {
        alt: 'Engagement makeup look with refined bridal glow and traditional jewelry',
        load: () => import('../assets/optimized/detail/engagement.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'guest',
    title: 'Guest',
    description: 'Polished, effortless beauty for wedding guests.',
    detailDescription:
      'Graceful, timeless makeup and hair styling for mothers, sisters, and wedding guests who want an elevated, natural finish that lasts comfortably from morning rituals to evening receptions.',
    highlights: [
      'Skin-first finish customized for every age group',
      'Quick, organized on-location getting-ready experience',
      'Softly defined eyes and long-wear lip color',
    ],
    thumbnailPosition: '58% 26%',
    thumbnail: {
      src: guestThumb,
      alt: 'Guest makeup look in traditional silk saree with soft eye definition',
    },
    images: [
      {
        alt: 'Guest makeup look in traditional silk saree with soft eye definition',
        load: () => import('../assets/optimized/detail/guest.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'pellikuthuru',
    title: 'Pellikuthuru',
    description: 'Auspicious, traditional glow for pre-bridal rituals.',
    detailDescription:
      'Warm, glowing traditional styling created for the Pellikuthuru ceremony, honoring cultural customs with luminous skin prep, soft kohl-lined eyes, and fresh floral hair adornment.',
    highlights: [
      'Dewy, vibrant base that complements turmeric and traditional hues',
      'Classic South Indian eye definition and bindis',
      'Secure floral braid styling and traditional saree draping',
    ],
    thumbnailPosition: '58% 32%',
    thumbnail: {
      src: pellikuthuruThumb,
      alt: 'Pellikuthuru ceremony makeup look with jasmine flowers and temple jewelry',
    },
    images: [
      {
        alt: 'Pellikuthuru ceremony makeup look with jasmine flowers and temple jewelry',
        load: () => import('../assets/optimized/detail/pellikuthuru.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'pre-wedding',
    title: 'Pre Wedding',
    description: 'Photogenic, natural finishes built for outdoor shoots.',
    detailDescription:
      'Effortless, high-definition looks tailored for pre-wedding photoshoots across golden hour, studio, and outdoor venues—crafted to look natural in motion and flawless on camera.',
    highlights: [
      'Humidity-resistant formulas suited for outdoor shoots',
      'Soft, romantic styling that transitions cleanly between outfits',
      'Natural skin texture with subtle dimension for portraits',
    ],
    thumbnailPosition: '46% 22%',
    thumbnail: {
      src: preWeddingThumb,
      alt: 'Pre Wedding photoshoot makeup with soft matte lip and luminous cheeks',
    },
    images: [
      {
        alt: 'Pre Wedding photoshoot makeup with soft matte lip and luminous cheeks',
        load: () => import('../assets/optimized/detail/pre-wedding.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'reception',
    title: 'Reception',
    description: 'Polished evening glamour made for grand spotlights.',
    detailDescription:
      'Elevated evening reception styling featuring sculpted radiance, multidimensional shimmer eyes, and statement hairdos engineered to shine under warm stage lights and flash photography.',
    highlights: [
      'Long-wear evening glamour tailored to lehengas, gowns, or sarees',
      'Flash-friendly finish with zero white flashback',
      'Modern waves, textured buns, or sleek bridal hairstyling',
    ],
    thumbnailPosition: '50% 18%',
    thumbnail: {
      src: receptionThumb,
      alt: 'Reception makeup look in pastel lehenga with sculpted evening glow',
    },
    images: [
      {
        alt: 'Reception makeup look in pastel lehenga with sculpted evening glow',
        load: () => import('../assets/optimized/detail/reception.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'sangeeth',
    title: 'Sangeeth',
    description: 'Vibrant, dance-proof glamour for musical nights.',
    detailDescription:
      'Playful, high-impact Sangeeth makeup paired with secure hairstyling that stays luminous and transfer-resistant through hours of music, dancing, and celebration.',
    highlights: [
      'Sweat-proof, long-stay base built for energetic celebrations',
      'Luminous shimmer lids and defined lashes for night lighting',
      'Secure hair styling that moves gracefully on the dance floor',
    ],
    thumbnailPosition: '50% 42%',
    thumbnail: {
      src: sangeethThumb,
      alt: 'Sangeeth celebration look in midnight blue gown with festive glamour',
    },
    images: [
      {
        alt: 'Sangeeth celebration look in midnight blue gown with festive glamour',
        load: () => import('../assets/optimized/detail/sangeeth.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'sreemantham',
    title: 'Sreemantham',
    description: 'Serene, radiant styling for baby shower blessings.',
    detailDescription:
      'Gentle, breathable makeup and comfortable traditional styling for expecting mothers celebrating Sreemantham, highlighting natural radiance with soft warmth and unhurried home care.',
    highlights: [
      'Skin-comforting, lightweight prep and breathable coverage',
      'Calm, unhurried getting-ready service right at home',
      'Traditional saree pleating and floral hair accents',
    ],
    thumbnailPosition: '50% 22%',
    thumbnail: {
      src: sreemanthamThumb,
      alt: 'Sreemantham celebration makeup with gentle radiance and traditional grace',
    },
    images: [
      {
        alt: 'Sreemantham celebration makeup with gentle radiance and traditional grace',
        load: () => import('../assets/optimized/detail/sreemantham.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'wedding',
    title: 'Wedding',
    description: 'Complete signature bridal artistry for your big day.',
    detailDescription:
      'Bespoke South and North Indian wedding day makeup crafted directly at your venue or home—combining flawless long-wear skin prep, expressive bridal eyes, traditional hairstyling, and crisp saree draping.',
    highlights: [
      'End-to-end bridal makeup, hairstyling, and jewelry setting',
      'Custom-blended base that lasts from muhurtham through reception',
      'Unhurried on-location artistry tailored to your wedding traditions',
    ],
    thumbnailPosition: '68% 42%',
    thumbnail: {
      src: weddingThumb,
      alt: 'Wedding bridal makeup in crimson and gold Kanjeevaram silk saree',
    },
    images: [
      {
        alt: 'Wedding bridal makeup in crimson and gold Kanjeevaram silk saree',
        load: () => import('../assets/optimized/detail/wedding.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'haldi',
    title: 'Haldi',
    description: 'Sunlit, dewy freshness for daytime ceremonies.',
    detailDescription:
      'Fresh, sunlit Haldi beauty featuring a dewy water-resistant base, soft rose cheeks, and effortless floral hair styling that radiates joy in natural outdoor daylight.',
    highlights: [
      'Water-resistant, lightweight finish for daytime rituals',
      'Sunlit glow tailored for yellow and pastel Haldi attire',
      'Fresh floral accessories and soft braided styling',
    ],
    thumbnailPosition: '48% 45%',
    thumbnail: {
      src: haldiThumb,
      alt: 'Haldi ceremony look in bright yellow saree with dewy daytime glow',
    },
    images: [
      {
        alt: 'Haldi ceremony look in bright yellow saree with dewy daytime glow',
        load: () => import('../assets/optimized/detail/haldi.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'half-saree',
    title: 'Half Saree',
    description: 'Graceful traditional styling for milestone functions.',
    detailDescription:
      'Youthful yet classic styling for Half Saree ceremonies, pairing glowing skin, softly defined eyes, neatly pleated silk draping, and richly adorned jasmine braids.',
    highlights: [
      'Traditional jasmine jadai and temple jewelry placement',
      'Fresh, age-appropriate radiance with soft rose tones',
      'Neat, secure half saree pleating and pinning',
    ],
    thumbnailPosition: '48% 25%',
    thumbnail: {
      src: halfSareeThumb,
      alt: 'Half Saree ceremony hair and makeup with traditional jasmine braid',
    },
    images: [
      {
        alt: 'Half Saree ceremony hair and makeup with traditional jasmine braid',
        load: () => import('../assets/optimized/detail/half-saree.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'birthday',
    title: 'Birthday',
    description: 'Celebration-ready glow for unforgettable milestones.',
    detailDescription:
      'Chic, celebratory makeup and hair styling tailored to birthday parties and milestone dinners—ranging from soft natural radiance to glamorous evening accents.',
    highlights: [
      'Tailored look matching your party theme and outfit',
      'Clean, luminous finish that photographs beautifully',
      'Convenient on-location touch-ups before guests arrive',
    ],
    thumbnailPosition: '40% 24%',
    thumbnail: {
      src: birthdayThumb,
      alt: 'Birthday celebration makeup with festive jasmine braid and glowing complexion',
    },
    images: [
      {
        alt: 'Birthday celebration makeup with festive jasmine braid and glowing complexion',
        load: () => import('../assets/optimized/detail/birthday.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'muslim-wedding',
    title: 'Muslim Wedding',
    description: 'Regal bridal artistry with poised dupatta setting.',
    detailDescription:
      'Timeless, regal bridal makeup crafted for Muslim wedding celebrations—featuring sculpted cheekbones, striking kohl and winged liner, rich jewel-toned lips, and graceful passa and dupatta pinning.',
    highlights: [
      'Defined eye artistry with balanced shimmer and wing precision',
      'Secure jhoomar, tikka, and bridal dupatta pinning',
      'Rich, long-wearing matte or satin lip finishes',
    ],
    thumbnailPosition: '48% 25%',
    thumbnail: {
      src: muslimWeddingThumb,
      alt: 'Muslim Wedding bridal makeup with detailed eye definition and burgundy veil',
    },
    images: [
      {
        alt: 'Muslim Wedding bridal makeup with detailed eye definition and burgundy veil',
        load: () => import('../assets/optimized/detail/muslim-wedding.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'christian-bride',
    title: 'Christian Bride',
    description: 'Soft, ethereal beauty with delicate veil styling.',
    detailDescription:
      'Romantic, luminous bridal artistry designed for church ceremonies and white-gown receptions, pairing airbrushed skin clarity with soft romantic updos and seamless veil placement.',
    highlights: [
      'Ethereal, natural-light skin finish for ivory and white gowns',
      'Romantic textured chignons and delicate hairpiece placement',
      'Secure, balanced bridal veil pinning for ceremony comfort',
    ],
    thumbnailPosition: '58% 28%',
    thumbnail: {
      src: christianBrideThumb,
      alt: 'Christian Bride hairstyling and veil placement in white lace wedding gown',
    },
    images: [
      {
        alt: 'Christian Bride hairstyling and veil placement in white lace wedding gown',
        load: () => import('../assets/optimized/detail/christian-bride.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'women-different-hairstyles',
    title: 'Women Different Hairstyles',
    description: 'Bespoke braids, updos, and floral bridal hairstyling.',
    detailDescription:
      'Versatile hair artistry covering traditional South Indian poola jadai, textured low buns, romantic messy braids, and contemporary floral or crystal-accented updos for every ceremony.',
    highlights: [
      'Traditional jasmine braids, messy plaits, and sculpted buns',
      'Fresh flower, pearl, and metallic hair accessory styling',
      'Long-hold pinning designed for full-day comfort',
    ],
    thumbnailPosition: '25% 25%',
    thumbnail: {
      src: womenHairstylesThumb,
      alt: 'Four signature bridal and festive hairstyles featuring jasmine buns, floral braids, and crystal updos',
    },
    images: [
      {
        alt: 'Four signature bridal and festive hairstyles featuring jasmine buns, floral braids, and crystal updos',
        load: () =>
          import('../assets/optimized/detail/women-different-hairstyles.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'saree-draping-style',
    title: 'Saree Draping Style',
    description: 'Crisp, sculpted pleating for effortless elegance.',
    detailDescription:
      'Precision saree draping and pre-pleating services tailored to Kanjeevaram, Banarasi, organza, and designer drapes—creating a poised silhouette that stays neat and comfortable all day.',
    highlights: [
      'Clean, body-flattering pleats and pinned pallu falls',
      'Customized traditional, floating, or bridal drape styles',
      'Seamless coordination with blouse fit and waist belts',
    ],
    thumbnailPosition: '55% 22%',
    thumbnail: {
      src: sareeDrapingStyleThumb,
      alt: 'Saree Draping Style showcasing crisp maroon and gold silk saree pleats and updo',
    },
    images: [
      {
        alt: 'Saree Draping Style showcasing crisp maroon and gold silk saree pleats and updo',
        load: () =>
          import('../assets/optimized/detail/saree-draping-style.webp').then((m) => m.default),
      },
    ],
  },
  {
    id: 'mehendi',
    title: 'Mehendi',
    description: 'Breezy, vibrant looks for joyful henna celebrations.',
    detailDescription:
      'Fresh, colorful styling created for daytime Mehendi gatherings—featuring breathable luminous skin, playful floral hair accents, and smudge-resistant makeup that stays comfortable while henna sets.',
    highlights: [
      'Transfer-resistant, breathable skin prep for daytime warmth',
      'Soft floral buns and breezy styling away from the face',
      'Vibrant, cheerful tones tailored to festive Mehendi outfits',
    ],
    thumbnailPosition: '32% 24%',
    thumbnail: {
      src: mehendiThumb,
      alt: 'Mehendi celebration makeup with jasmine floral bun and radiant smile',
    },
    images: [
      {
        alt: 'Mehendi celebration makeup with jasmine floral bun and radiant smile',
        load: () => import('../assets/optimized/detail/mehendi.webp').then((m) => m.default),
      },
    ],
  },
];
