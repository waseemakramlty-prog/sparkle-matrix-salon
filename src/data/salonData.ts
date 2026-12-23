export type ServiceCategory = 'hair' | 'makeup' | 'skin' | 'nail';
export type GalleryCategory = 'all' | 'bridal' | 'hair' | 'skin' | 'grooming' | 'interior';

export interface ServiceItem {
  id: string;
  index: string;
  category: ServiceCategory;
  categoryLabel: string;
  title: string;
  shortDesc: string;
  duration: string;
  image: string;
  highlights: string[];
  idealFor: string;
  preparation: string;
}

export interface ServiceChapter {
  id: ServiceCategory;
  index: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  span?: 'wide' | 'tall' | 'standard';
}

export interface DirectoryReview {
  id: string;
  author: string;
  initial: string;
  source: string;
  ratingLabel: string;
  stars: number;
  quote: string;
  note: string;
}

export interface GoogleSlotPlaceholder {
  id: string;
  slotLabel: string;
  summary: string;
}

export const SALON_IMAGES = {
  hero: '/src/assets/images/hero_salon_interior_1798044251735.jpg',
  about: '/src/assets/images/about_editorial_consultation_1798044255469.jpg',
  hair: '/src/assets/images/service_hair_gloss_1798044252993.jpg',
  bridal: '/src/assets/images/service_bridal_makeup_1798044256472.jpg',
  skin: '/src/assets/images/service_skin_ritual_1798044253722.jpg',
  grooming: '/src/assets/images/service_grooming_nails_1798044256457.jpg',
} as const;

export const SALON_INFO = {
  name: 'Sparkle Matrix Salon',
  shortName: 'Sparkle Matrix',
  city: 'Saharanpur',
  established: '2014',
  addressLine1: 'DSO Compound, Court Road, Haqikatnagar, Dara Shivpuri',
  addressLine2: 'Saharanpur, Uttar Pradesh 247001, India',
  fullAddress:
    'DSO Compound, Court Road, Haqikatnagar, Dara Shivpuri, Saharanpur, Uttar Pradesh 247001, India',
  phonePrimary: '+91 94562 96100',
  phonePrimaryHref: 'tel:+919456296100',
  phoneSecondary: '+91 93593 44233',
  phoneSecondaryHref: 'tel:+919359344233',
  whatsappDigits: '919456296100',
  email: 'info@sparklesalon.in',
  hoursDays: 'Monday – Sunday',
  hoursTime: '10:00 AM – 8:00 PM',
  googleRating: '4.9',
  googleReviewCountApprox: '1,500+',
  googleReviewCountExact: '1,505',
  googleMapsUrl: 'https://maps.app.goo.gl/uoqJZS3GbuGe1iWg6',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Sparkle+Matrix+Salon,+DSO+Compound,+Court+Road,+Haqikatnagar,+Dara+Shivpuri,+Saharanpur,+Uttar+Pradesh+247001&output=embed',
  youtubeUrl: 'https://www.youtube.com/@sparklematrixsalon696',
} as const;

export const SERVICE_CHAPTERS: ServiceChapter[] = [
  {
    id: 'hair',
    index: '01',
    title: 'Hair Services',
    subtitle:
      'Precision cutting, luminous colouring, keratin smoothing, rebonding, and restorative scalp spas tailored to texture and climate.',
    image: SALON_IMAGES.hair,
    imageAlt: 'Silky caramel-balayage hair waves under warm studio rim lighting',
  },
  {
    id: 'makeup',
    index: '02',
    title: 'Makeup Services',
    subtitle:
      'Timeless Indian bridal, groom, engagement, and party artistry paired with structured draping and long-hold occasion hairstyling.',
    image: SALON_IMAGES.bridal,
    imageAlt: 'Luxury Indian bridal makeup editorial portrait with gold jewellery and jasmine updo',
  },
  {
    id: 'skin',
    index: '03',
    title: 'Skin & Beauty',
    subtitle:
      'Quiet treatment rituals for barrier hydration, full-body polishing, tan refinement, precision brow threading, and hygienic waxing.',
    image: SALON_IMAGES.skin,
    imageAlt: 'Calm spa skincare ritual table with amber serum bottles and rolled ivory linen towels',
  },
  {
    id: 'nail',
    index: '04',
    title: 'Nail & Grooming',
    subtitle:
      'Immaculate manicures, restorative pedicures, architectural beard sculpting, and modern unisex grooming essentials.',
    image: SALON_IMAGES.grooming,
    imageAlt: 'Champagne-gold barber shears, leather case, and sheer nude nail lacquer on walnut and travertine',
  },
];

export const SERVICES: ServiceItem[] = [
  // HAIR SERVICES (7)
  {
    id: 'haircuts-styling',
    index: '01',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Haircuts & Hair Styling',
    shortDesc:
      'Precision cuts, signature layers, and sleek blowouts designed around face geometry, hair density, and everyday ease.',
    duration: '45 – 75 min',
    image: SALON_IMAGES.about,
    highlights: [
      'One-on-one face-shape and texture consultation prior to cutting',
      'Cleanse, conditioning care, precision cut, and luxury blow-dry finish',
      'Everyday polish or event-ready styling options for women and men',
    ],
    idealFor: 'Guests seeking a refined shape refresh or a full silhouette update.',
    preparation: 'Arrive with natural texture where possible so stylists can read your fall pattern.',
  },
  {
    id: 'hair-colouring',
    index: '02',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Hair Colouring',
    shortDesc:
      'Dimensional balayage, global shades, root touch-ups, and mirror-gloss finishes formulated for skin harmony and softness.',
    duration: '90 – 180 min',
    image: SALON_IMAGES.hair,
    highlights: [
      'Undertone shade matching and custom pigment formulation',
      'Global colour, soft highlights, balayage, or seamless grey blending',
      'Post-colour sealing masque to protect cuticle smoothness and vibrancy',
    ],
    idealFor: 'Luminous dimensional tones with nourished, supple strands.',
    preparation: 'A brief strand and sensitivity consultation is recommended for dramatic shade shifts.',
  },
  {
    id: 'hair-straightening',
    index: '03',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Hair Straightening',
    shortDesc:
      'Sleek, controlled alignment with measured thermal care and protective finishing serums for lasting smoothness.',
    duration: '150 – 240 min',
    image: SALON_IMAGES.hair,
    highlights: [
      'Pre-service porosity and elasticity strand check',
      'Controlled thermal alignment designed for even, glossy finish',
      'Personalized sulfate-free aftercare guidance for home maintenance',
    ],
    idealFor: 'Those wanting frizz-controlled, effortlessly straight hair.',
    preparation: 'Share any prior colour, henna, or chemical treatments during consultation.',
  },
  {
    id: 'rebonding',
    index: '04',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Rebonding',
    shortDesc:
      'Structured bond-smoothing transformation to calm coarse curls and dense waves into sleek, manageable lengths.',
    duration: '180 – 240 min',
    image: SALON_IMAGES.hair,
    highlights: [
      'Careful section-by-section restructuring and neutralization',
      'Clean, pin-straight silhouette that cuts daily styling time',
      'Nourishing finishing serum and follow-up care schedule',
    ],
    idealFor: 'Thick, wavy, or unruly hair seeking lasting straight alignment.',
    preparation: 'Avoid heavy oils or tight tying immediately before your studio session.',
  },
  {
    id: 'keratin-treatments',
    index: '05',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Keratin Treatments',
    shortDesc:
      'Restorative protein infusion that softens frizz, resists humidity, and leaves dull hair glossy and fluid.',
    duration: '120 – 180 min',
    image: SALON_IMAGES.hair,
    highlights: [
      'Targeted protein replenishment for dry, frizzy, or colour-treated hair',
      'Reliable humidity defence for smooth, touchable movement',
      'Preserves natural body while dramatically reducing blow-dry effort',
    ],
    idealFor: 'Frizz control, high-shine restoration, and climate resilience.',
    preparation: 'Plan a wash-free buffer after the treatment per stylist instructions.',
  },
  {
    id: 'hair-smoothening',
    index: '06',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Hair Smoothening',
    shortDesc:
      'Natural silkiness that relaxes harsh frizz and puffiness while preserving soft, fluid ends and movement.',
    duration: '150 – 210 min',
    image: SALON_IMAGES.about,
    highlights: [
      'Tames coarse texture without overly rigid or flat ends',
      'Balanced hydration and protein smoothing finish',
      'Easy morning manageability with natural bounce',
    ],
    idealFor: 'Clients preferring soft, natural straightness over pin-straight structure.',
    preparation: 'Consult on pairing timing if scheduling both colour and smoothening.',
  },
  {
    id: 'hair-spa',
    index: '07',
    category: 'hair',
    categoryLabel: 'Hair Services',
    title: 'Hair Spa',
    shortDesc:
      'Deep scalp purification, tailored repair masque, gentle steam infusion, and unhurried pressure-point massage.',
    duration: '45 – 60 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Relaxing scalp massage designed to ease tension and refresh circulation',
      'Hydration, repair, or dandruff-calming masque with warm steam therapy',
      'Leaves dry, stressed hair noticeably softer and brighter',
    ],
    idealFor: 'Routine scalp wellness, dryness recovery, and quiet relaxation.',
    preparation: 'No special prep required—simply arrive ready to unwind.',
  },

  // MAKEUP SERVICES (5)
  {
    id: 'bridal-makeup',
    index: '01',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    title: 'Bridal Makeup',
    shortDesc:
      'Timeless, camera-ready Indian bridal artistry — luminous skin prep, sculpted eyes, and traditional dupatta draping.',
    duration: '150 – 210 min',
    image: SALON_IMAGES.bridal,
    highlights: [
      'Dedicated bridal look consultation aligned with outfit and jewellery',
      'Long-wear HD and luxury base crafted for both daylight and flash photography',
      'Dupatta pinning, floral updo finishing, and final jewellery setting',
    ],
    idealFor: 'Brides seeking graceful, timeless beauty that lasts through every ceremony.',
    preparation: 'Bring outfit photos and jewellery references; arrive in a button-front top.',
  },
  {
    id: 'groom-makeup',
    index: '02',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    title: 'Groom Makeup',
    shortDesc:
      'Undetectable skin evening, shine control, under-eye brightening, razor-crisp beard line-up, and camera-ready hair.',
    duration: '45 – 75 min',
    image: SALON_IMAGES.grooming,
    highlights: [
      'Natural matte complexion evening built specifically for wedding photography',
      'Precision beard shaping, neck-line refinement, and hair styling',
      'Lightweight, comfortable finish with zero heavy appearance',
    ],
    idealFor: 'Grooms wanting poised, natural confidence across photos and rituals.',
    preparation: 'Schedule haircut and facial grooming 2–3 days ahead for peak finish.',
  },
  {
    id: 'engagement-makeup',
    index: '03',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    title: 'Engagement Makeup',
    shortDesc:
      'Radiant ring-ceremony glamour balancing luminous glass skin, soft-sculpted eyes, and coordinated styling.',
    duration: '90 – 120 min',
    image: SALON_IMAGES.bridal,
    highlights: [
      'Custom rose-gold, bronze, or soft-smokey eye palettes',
      'Dewy lit-from-within complexion finish with subtle lash definition',
      'Coordinated waves, half-up elegance, or sleek occasion bun',
    ],
    idealFor: 'Engagement, sangeet, and reception celebrations.',
    preparation: 'Hydrate skin well the night before and avoid trying new active serums.',
  },
  {
    id: 'party-makeup',
    index: '04',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    title: 'Party Makeup',
    shortDesc:
      'Tailored daytime chic or evening glamour for wedding guests, festive gatherings, and milestone dinners.',
    duration: '60 – 90 min',
    image: SALON_IMAGES.bridal,
    highlights: [
      'Adjustable intensity matched to your outfit and venue lighting',
      'Breathable, skin-prepped base for comfortable multi-hour wear',
      'Optional pairing with quick blowout or pinned occasion hairstyle',
    ],
    idealFor: 'Wedding guests, festive evenings, and family celebrations.',
    preparation: 'Clean, lightly moisturized skin ensures the smoothest application.',
  },
  {
    id: 'professional-hairstyling',
    index: '05',
    category: 'makeup',
    categoryLabel: 'Makeup Services',
    title: 'Professional Hairstyling',
    shortDesc:
      'Sculpted bridal updos, fresh floral braids, glossy Hollywood waves, and secure ornament placement.',
    duration: '45 – 90 min',
    image: SALON_IMAGES.about,
    highlights: [
      'Textured buns, classic braids, voluminous waves, or sleek ponytails',
      'Secure placement for maang-tikka, matha-patti, flowers, and dupatta',
      'Humidity-balanced hold designed to stay intact through dancing',
    ],
    idealFor: 'Brides, bridesmaids, and special occasion styling.',
    preparation: 'Clean, completely dry hair gives the strongest hold for pins and curls.',
  },

  // SKIN & BEAUTY (6)
  {
    id: 'facials',
    index: '01',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Facials',
    shortDesc:
      'Restorative brightening, hydration, and purifying facial rituals performed in calm, spotless treatment suites.',
    duration: '60 – 75 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Skin type and concern review before selecting your ritual',
      'Gentle cleanse, exfoliation, soothing facial massage, and calming masque',
      'Balanced hydration, softened dullness, and relaxed radiance',
    ],
    idealFor: 'Monthly skin maintenance and pre-wedding radiance prep.',
    preparation: 'Pause strong exfoliating acids for 48 hours prior to your facial.',
  },
  {
    id: 'skin-polishing',
    index: '02',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Skin Polishing',
    shortDesc:
      'Full-body gentle exfoliation and replenishing polish to smooth texture, soften tan, and restore lustre.',
    duration: '60 – 90 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Uniform surface buffing to lift dull buildup and dryness',
      'Nourishing hydrating pack with soothing massage finish',
      'Leaves arms, back, and shoulders soft and even-toned',
    ],
    idealFor: 'Pre-bridal, festive, and warm-weather skin renewal.',
    preparation: 'Schedule waxing at least 24 hours apart for maximum skin comfort.',
  },
  {
    id: 'bleaching',
    index: '03',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Bleaching',
    shortDesc:
      'Controlled brightening and subtle tan-lightening care finished with soothing protective balm.',
    duration: '25 – 40 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Sensitivity check and gentle barrier prep prior to application',
      'Even-toned brightness tailored to face, neck, and back',
      'Calming post-treatment cream for comfortable freshness',
    ],
    idealFor: 'Quick pre-event brightness and softened tan contrast.',
    preparation: 'Let your specialist know of any sensitive patches or recent sunburn.',
  },
  {
    id: 'skincare',
    index: '04',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Skincare',
    shortDesc:
      'Targeted cleanups, de-tan rituals, and barrier-repair care tailored for balanced, healthy unisex skin.',
    duration: '40 – 60 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Focused cleanups, de-tan masks, and gentle pore refinement',
      'Hygienic extraction where needed followed by soothing serum',
      'Simple, practical home-care advice suited to local climate',
    ],
    idealFor: 'Both women and men seeking clear, refreshed everyday skin.',
    preparation: 'Always wear broad-spectrum sunscreen following de-tan treatments.',
  },
  {
    id: 'threading',
    index: '05',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Threading',
    shortDesc:
      'Symmetrical brow mapping and swift facial threading crafted to frame your natural eye and bone structure.',
    duration: '10 – 25 min',
    image: SALON_IMAGES.about,
    highlights: [
      'Balanced arch shaping respecting natural brow fullness',
      'Swift, hygienic cotton-thread technique with cooling gel finish',
      'Available for eyebrows, upper lip, chin, and full face',
    ],
    idealFor: 'Crisp facial framing and refined natural brows.',
    preparation: 'Avoid applying thick oils or heavy balms directly on brows before your visit.',
  },
  {
    id: 'waxing',
    index: '06',
    category: 'skin',
    categoryLabel: 'Skin & Beauty',
    title: 'Waxing',
    shortDesc:
      'Strict hygiene standards with gentle temperature-monitored waxing and calming aloe aftercare.',
    duration: '20 – 60 min',
    image: SALON_IMAGES.skin,
    highlights: [
      'Fresh single-use applicators and thoroughly sanitized stations',
      'Pre-cleanse preparation and soothing post-wax lotion finish',
      'Available for arms, legs, underarms, and full-body options',
    ],
    idealFor: 'Clean, smooth, long-lasting finish with gentle comfort.',
    preparation: 'Avoid direct sun or steam for 24 hours after waxing.',
  },

  // NAIL & GROOMING (4)
  {
    id: 'manicure',
    index: '01',
    category: 'nail',
    categoryLabel: 'Nail & Grooming',
    title: 'Manicure',
    shortDesc:
      'Refined nail shaping, gentle cuticle care, exfoliation, hand massage, and sheer champagne or glossy polish.',
    duration: '35 – 50 min',
    image: SALON_IMAGES.grooming,
    highlights: [
      'Immaculate shaping, careful cuticle refinement, and gentle scrub',
      'Relaxing hand massage with warm towel wrap',
      'Classic natural buff, solid colour, or French tip elegance',
    ],
    idealFor: 'Bridal hands, polished everyday wear, and restorative care.',
    preparation: 'Mention if you need existing gel polish safely soaked off first.',
  },
  {
    id: 'pedicure',
    index: '02',
    category: 'nail',
    categoryLabel: 'Nail & Grooming',
    title: 'Pedicure',
    shortDesc:
      'Warm aromatic foot soak, heel smoothing, hygienic nail care, and tension-melting lower-leg massage.',
    duration: '45 – 60 min',
    image: SALON_IMAGES.grooming,
    highlights: [
      'Soothing soak, careful callus softening, and nail shaping',
      'Hydrating mask with restorative foot and calf massage',
      'Crisp natural shine or long-wear shade finish',
    ],
    idealFor: 'Tired feet, sandal-ready polish, and quiet recovery.',
    preparation: 'Open-toe footwear helps polish set cleanly on your way home.',
  },
  {
    id: 'beard-styling',
    index: '03',
    category: 'nail',
    categoryLabel: 'Nail & Grooming',
    title: 'Beard Styling',
    shortDesc:
      'Architectural beard sculpting, crisp cheek and neck lines, warm towel prep, and nourishing oil finish.',
    duration: '25 – 40 min',
    image: SALON_IMAGES.grooming,
    highlights: [
      'Face-shape tapering and jawline contour for balanced structure',
      'Warm towel softening, precision trim, and razor-crisp edges',
      'Conditioning beard balm and skin-calming aftershave finish',
    ],
    idealFor: 'Executive polish and sharp groom wedding preparation.',
    preparation: 'Share photos of your preferred length or density balance.',
  },
  {
    id: 'mens-grooming',
    index: '04',
    category: 'nail',
    categoryLabel: 'Nail & Grooming',
    title: "Men's Grooming",
    shortDesc:
      'Comprehensive men’s care combining precision fades, scissor cuts, skin cleanups, de-tan, and scalp spa.',
    duration: '45 – 90 min',
    image: SALON_IMAGES.grooming,
    highlights: [
      'Tailored fades, classic scissor silhouettes, and textured styling',
      'Refreshing facial cleanup, de-tan care, and relaxing scalp spa',
      'Custom groom and festive grooming sessions available',
    ],
    idealFor: 'Modern gentlemen seeking clean, effortless everyday grooming.',
    preparation: 'Combine haircut, beard styling, and cleanup in one seamless visit.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    num: '01',
    title: 'Customer-Focused Service',
    desc: 'Warm, attentive hospitality where every guest feels heard, relaxed, and genuinely cared for from arrival to farewell.',
  },
  {
    num: '02',
    title: 'Professional Styling',
    desc: 'Precision hair artistry, bridal makeup mastery, and contemporary cuts executed with calm technical discipline.',
  },
  {
    num: '03',
    title: 'Wide Range of Services',
    desc: 'Complete hair treatments, keratin & rebonding, bridal & party makeup, facials, nails, and grooming under one roof.',
  },
  {
    num: '04',
    title: 'Personalized Consultations',
    desc: 'Thoughtful assessment of face geometry, hair texture, skin tone, and occasion before recommending any treatment.',
  },
  {
    num: '05',
    title: 'Unisex Salon Experience',
    desc: 'Refined expertise for both women and men — from bridal dressing suites to sharp fades and beard sculpting.',
  },
  {
    num: '06',
    title: 'Prime Saharanpur Location',
    desc: 'Conveniently located at DSO Compound, Court Road, Haqikatnagar — open Monday through Sunday, 10:00 AM to 8:00 PM.',
  },
] as const;

export const GOOGLE_REVIEW_PLACEHOLDERS: GoogleSlotPlaceholder[] = [
  {
    id: 'slot-1',
    slotLabel: 'Google Feed · Slot 01',
    summary:
      'Reserved for live Google Business Profile reviews synced via Places API or verified widget. No customer names, ratings, or text are fabricated.',
  },
  {
    id: 'slot-2',
    slotLabel: 'Google Feed · Slot 02',
    summary:
      'Verified reviewer name, permitted profile photo, star rating, and date from maps.app.goo.gl/uoqJZS3GbuGe1iWg6 will populate automatically when connected.',
  },
  {
    id: 'slot-3',
    slotLabel: 'Google Feed · Slot 03',
    summary:
      'Ready to showcase authentic bridal makeup, keratin smoothing, and hair colouring testimonials published by Saharanpur clients on Google.',
  },
  {
    id: 'slot-4',
    slotLabel: 'Google Feed · Slot 04',
    summary:
      'Supports 6–9 live Google reviews with direct attribution. Select "Read All Google Reviews" above to browse all ~1,500+ public reviews.',
  },
  {
    id: 'slot-5',
    slotLabel: 'Google Feed · Slot 05',
    summary:
      'Designed strictly for authentic public Google reviews without placeholders disguised as real clients or invented dates.',
  },
  {
    id: 'slot-6',
    slotLabel: 'Google Feed · Slot 06',
    summary:
      'Live Google Business Profile slot ready for owner API handover. Switch to Public Directory Highlights to read indexed reviews from Justdial and ThreeBestRated.',
  },
];

export const DIRECTORY_REVIEWS: DirectoryReview[] = [
  {
    id: 'jd-sana',
    author: 'sana khan',
    initial: 'S',
    source: 'Justdial',
    ratingLabel: '4.5 / 5',
    stars: 5,
    quote:
      'Hair coloring and keratin result was breathtaking, this magic was created by very good staff. My mother and everyone liked the hair color very much.',
    note: 'Public Justdial Review',
  },
  {
    id: 'jd-tiya',
    author: 'tiya Singh',
    initial: 'T',
    source: 'Justdial',
    ratingLabel: '5.0 / 5',
    stars: 5,
    quote: 'Fully satisfied with services and behavior of staff..',
    note: 'Public Justdial Review',
  },
  {
    id: 'jd-priyal',
    author: 'priyal Jain',
    initial: 'P',
    source: 'Justdial',
    ratingLabel: '4.5 / 5',
    stars: 5,
    quote: 'Services are very good and neat. They take care for hygiene and customer satisfaction.',
    note: 'Public Justdial Review',
  },
  {
    id: 'jd-sonu',
    author: 'sonu',
    initial: 'S',
    source: 'Justdial',
    ratingLabel: '5.0 / 5',
    stars: 5,
    quote: 'Best services ever, this salon is a paradise in Saharanpur.',
    note: 'Public Justdial Review',
  },
  {
    id: 'jd-rooma',
    author: 'rooma',
    initial: 'R',
    source: 'Justdial',
    ratingLabel: '5.0 / 5',
    stars: 5,
    quote: 'Awesome services in sparkle salon.',
    note: 'Public Justdial Review',
  },
  {
    id: 'tbr-1',
    author: 'Verified Directory Excerpt',
    initial: 'V',
    source: 'ThreeBestRated',
    ratingLabel: '5.0 / 5',
    stars: 5,
    quote:
      'Good experience at Sparkle salon, Shelly and Sanowar very warm, polite and professional stylists. They have provided good service. Recommended for both genders in Saharanpur area.',
    note: 'Public ThreeBestRated Review',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    category: 'interior',
    categoryLabel: 'Salon Interior',
    title: 'Warm Arched Mirrors & Dark Marble',
    caption: 'Editorial concept illustrating our twilight salon ambience and bespoke styling stations.',
    src: SALON_IMAGES.hero,
    alt: 'Luxury modern dark salon interior with backlit arched champagne-gold mirrors',
    span: 'wide',
  },
  {
    id: 'gal-bridal',
    category: 'bridal',
    categoryLabel: 'Bridal Artistry',
    title: 'Heritage Crimson & Gold Bride',
    caption: 'Editorial bridal look featuring luminous base skin, sculpted eyes, and fresh jasmine updo.',
    src: SALON_IMAGES.bridal,
    alt: 'Editorial Indian bridal makeup portrait with champagne-gold jewellery and crimson dupatta',
    span: 'standard',
  },
  {
    id: 'gal-consultation',
    category: 'hair',
    categoryLabel: 'Hair Consultation',
    title: 'Bespoke Styling & Layered Waves',
    caption: 'One-on-one chair styling in warm ivory plaster and soft champagne brass finishes.',
    src: SALON_IMAGES.about,
    alt: 'Hair stylist finishing layered glossy waves for an Indian woman seated at an arched mirror',
    span: 'tall',
  },
  {
    id: 'gal-colour',
    category: 'hair',
    categoryLabel: 'Colour & Keratin',
    title: 'Dimensional Caramel Gloss',
    caption: 'High-shine keratin-infused finish with warm hand-painted caramel ribbons.',
    src: SALON_IMAGES.hair,
    alt: 'Glossy dark brunette hair with subtle caramel balayage highlights against black velvet',
    span: 'standard',
  },
  {
    id: 'gal-skin',
    category: 'skin',
    categoryLabel: 'Skin & Spa',
    title: 'Calm Travertine Treatment Suite',
    caption: 'Serene botanical serums, rolled warm linen towels, and soft ambient light.',
    src: SALON_IMAGES.skin,
    alt: 'Minimalist luxury spa table with amber serum bottles, linen towels, and warm candlelight',
    span: 'standard',
  },
  {
    id: 'gal-grooming',
    category: 'grooming',
    categoryLabel: 'Nail & Grooming',
    title: 'Precision Craft & Quiet Polish',
    caption: 'Brushed champagne-gold shears paired with sheer nude lacquer on warm walnut and stone.',
    src: SALON_IMAGES.grooming,
    alt: 'Champagne-gold barber shears, leather case, and sheer nude nail polish on walnut and travertine',
    span: 'standard',
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '06:30 PM',
  '07:15 PM',
] as const;
