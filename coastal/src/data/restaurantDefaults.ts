import { GalleryItem, MenuItem, RestaurantSettings } from '../types/restaurant';

const assetUrl = (filename: string) => `${import.meta.env.BASE_URL}src/assets/images/${filename}`;

export const RESTAURANT_IMAGES = {
  hero: assetUrl('restaurant_hero_dining_1796124791126.jpg'),
  lamb: assetUrl('dish_lamb_gourmet_1796124791833.jpg'),
  seabass: assetUrl('dish_grilled_seabass_1796124792144.jpg'),
  starters: assetUrl('dish_artisanal_starters_1796124792875.jpg'),
  dessert: assetUrl('dish_pistachio_dessert_1796124792549.jpg'),
  terrace: assetUrl('restaurant_terrace_courtyard_1796124793222.jpg'),
} as const;

export const DEFAULT_RESTAURANT_SETTINGS: RestaurantSettings = {
  restaurantName: 'Villa Miral',
  taglineAr: 'Villa Miral',
  taglineFr: 'Contemporary Mediterranean Kitchen & Wood-Fired Grill',
  taglineEn: 'Contemporary Mediterranean Kitchen & Wood-Fired Grill',
  reservationPhone: '+1 (212) 555-0194',
  whatsapp: '+1 (212) 555-0194',
  email: 'reservations@villamiral.com',
  address: '248 Bleecker St, West Village, New York, NY 10014',
  openingHours: 'Daily: 12:00 PM – 12:00 AM EST',
  seatingCapacity: 'Main Dining Room · Courtyard Terrace · Private Salon',
  cuisineType: 'Contemporary Mediterranean & Wood-Fired Grill',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  lat: 40.73061,
  lng: -74.00338,
  storyAr: 'Villa Miral',
  storyFr: 'Villa Miral',
  storyEn:
    'At Villa Miral in New York’s West Village, every dish celebrates daily market harvests and coastal traditions. Prepared over seasoned oak embers and served beneath warm limestone arches, our dining room is tailored for unforgettable evenings.',
};

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: 'starter-mezze-royal',
    category: 'starters',
    nameAr: 'Artisanal Mezze & Wood-Fired Flatbread',
    nameFr: 'Artisanal Mezze & Wood-Fired Flatbread',
    nameEn: 'Artisanal Mezze & Wood-Fired Flatbread',
    descriptionAr:
      'Char-smoked eggplant mutabbal, walnut & pomegranate muhammara, cold-pressed olive oil, and blistered flatbread.',
    descriptionFr:
      'Char-smoked eggplant mutabbal, walnut & pomegranate muhammara, cold-pressed olive oil, and blistered flatbread.',
    descriptionEn:
      'Char-smoked eggplant mutabbal, walnut & pomegranate muhammara, cold-pressed olive oil, and blistered flatbread.',
    price: 22,
    currency: 'USD',
    dietary: ['Vegetarian'],
    available: true,
    featured: true,
    imageUrl: RESTAURANT_IMAGES.starters,
    sortOrder: 1,
  },
  {
    id: 'main-saffron-lamb',
    category: 'mains',
    nameAr: 'Saffron-Braised Lamb Shank & Caramelized Figs',
    nameFr: 'Saffron-Braised Lamb Shank & Caramelized Figs',
    nameEn: 'Saffron-Braised Lamb Shank & Caramelized Figs',
    descriptionAr:
      'Six-hour slow-braised lamb shank infused with saffron, roasted figs, toasted almonds, and herb risotto.',
    descriptionFr:
      'Six-hour slow-braised lamb shank infused with saffron, roasted figs, toasted almonds, and herb risotto.',
    descriptionEn:
      'Six-hour slow-braised lamb shank infused with saffron, roasted figs, toasted almonds, and herb risotto.',
    price: 44,
    currency: 'USD',
    dietary: ['Chef’s Signature'],
    available: true,
    featured: true,
    imageUrl: RESTAURANT_IMAGES.lamb,
    sortOrder: 2,
  },
  {
    id: 'grill-mediterranean-seabass',
    category: 'grill',
    nameAr: 'Seared Mediterranean Sea Bass',
    nameFr: 'Seared Mediterranean Sea Bass',
    nameEn: 'Seared Mediterranean Sea Bass',
    descriptionAr:
      'Crispy-skin wild sea bass served over silky fennel purée with charred lemon and garden herb oil.',
    descriptionFr:
      'Crispy-skin wild sea bass served over silky fennel purée with charred lemon and garden herb oil.',
    descriptionEn:
      'Crispy-skin wild sea bass served over silky fennel purée with charred lemon and garden herb oil.',
    price: 39,
    currency: 'USD',
    dietary: ['Gluten-Free'],
    available: true,
    featured: true,
    imageUrl: RESTAURANT_IMAGES.seabass,
    sortOrder: 3,
  },
  {
    id: 'grill-ribeye-ember',
    category: 'grill',
    nameAr: 'Oak-Ember Grilled Ribeye',
    nameFr: 'Oak-Ember Grilled Ribeye',
    nameEn: 'Oak-Ember Grilled Ribeye',
    descriptionAr:
      'Prime ribeye seared over oak embers, finished with herb butter and black truffle potato mousseline.',
    descriptionFr:
      'Prime ribeye seared over oak embers, finished with herb butter and black truffle potato mousseline.',
    descriptionEn:
      'Prime ribeye seared over oak embers, finished with herb butter and black truffle potato mousseline.',
    price: 48,
    currency: 'USD',
    dietary: ['Wood-Fired'],
    available: true,
    featured: false,
    imageUrl: RESTAURANT_IMAGES.lamb,
    sortOrder: 4,
  },
  {
    id: 'dessert-pistachio-millefeuille',
    category: 'desserts',
    nameAr: 'Pistachio & Orange Blossom Mille-Feuille',
    nameFr: 'Pistachio & Orange Blossom Mille-Feuille',
    nameEn: 'Pistachio & Orange Blossom Mille-Feuille',
    descriptionAr:
      'Crisp caramelized puff pastry layered with saffron & orange-blossom diplomat cream and roasted pistachios.',
    descriptionFr:
      'Crisp caramelized puff pastry layered with saffron & orange-blossom diplomat cream and roasted pistachios.',
    descriptionEn:
      'Crisp caramelized puff pastry layered with saffron & orange-blossom diplomat cream and roasted pistachios.',
    price: 18,
    currency: 'USD',
    dietary: ['House Patisserie'],
    available: true,
    featured: true,
    imageUrl: RESTAURANT_IMAGES.dessert,
    sortOrder: 5,
  },
  {
    id: 'bev-citrus-saffron-elixir',
    category: 'beverages',
    nameAr: 'Chilled Citrus, Mint & Saffron Infusion',
    nameFr: 'Chilled Citrus, Mint & Saffron Infusion',
    nameEn: 'Chilled Citrus, Mint & Saffron Infusion',
    descriptionAr:
      'Freshly pressed blood orange, wild mint, subtle saffron nectar, and crushed ice.',
    descriptionFr:
      'Freshly pressed blood orange, wild mint, subtle saffron nectar, and crushed ice.',
    descriptionEn:
      'Freshly pressed blood orange, wild mint, subtle saffron nectar, and crushed ice.',
    price: 14,
    currency: 'USD',
    dietary: ['Zero-Proof'],
    available: true,
    featured: false,
    imageUrl: RESTAURANT_IMAGES.starters,
    sortOrder: 6,
  },
];

export const DEFAULT_RESTAURANT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-dining-hall',
    category: 'dining_room',
    titleAr: 'The Grand Dining Salon',
    titleFr: 'The Grand Dining Salon',
    titleEn: 'The Grand Dining Salon',
    captionAr: 'Plush velvet banquettes framed by warm limestone arches and brass sconces.',
    captionFr: 'Plush velvet banquettes framed by warm limestone arches and brass sconces.',
    captionEn: 'Plush velvet banquettes framed by warm limestone arches and brass sconces.',
    imageUrl: RESTAURANT_IMAGES.hero,
    sortOrder: 1,
  },
  {
    id: 'gal-terrace',
    category: 'terrace',
    titleAr: 'Olive Courtyard Terrace',
    titleFr: 'Olive Courtyard Terrace',
    titleEn: 'Olive Courtyard Terrace',
    captionAr: 'Alfresco evening dining beneath lantern-lit olive trees.',
    captionFr: 'Alfresco evening dining beneath lantern-lit olive trees.',
    captionEn: 'Alfresco evening dining beneath lantern-lit olive trees.',
    imageUrl: RESTAURANT_IMAGES.terrace,
    sortOrder: 2,
  },
  {
    id: 'gal-lamb',
    category: 'dishes',
    titleAr: 'Signature Saffron Lamb Shank',
    titleFr: 'Signature Saffron Lamb Shank',
    titleEn: 'Signature Saffron Lamb Shank',
    captionAr: 'Slow-braised tenderness paired with caramelized orchard figs.',
    captionFr: 'Slow-braised tenderness paired with caramelized orchard figs.',
    captionEn: 'Slow-braised tenderness paired with caramelized orchard figs.',
    imageUrl: RESTAURANT_IMAGES.lamb,
    sortOrder: 3,
  },
  {
    id: 'gal-seabass',
    category: 'dishes',
    titleAr: 'Wild Mediterranean Sea Bass',
    titleFr: 'Wild Mediterranean Sea Bass',
    titleEn: 'Wild Mediterranean Sea Bass',
    captionAr: 'Daily coastal catch plated with fennel purée and herb oil.',
    captionFr: 'Daily coastal catch plated with fennel purée and herb oil.',
    captionEn: 'Daily coastal catch plated with fennel purée and herb oil.',
    imageUrl: RESTAURANT_IMAGES.seabass,
    sortOrder: 4,
  },
  {
    id: 'gal-starters',
    category: 'kitchen',
    titleAr: 'Artisanal Mezze & Hearth Bread',
    titleFr: 'Artisanal Mezze & Hearth Bread',
    titleEn: 'Artisanal Mezze & Hearth Bread',
    captionAr: 'Prepared daily with stone-baked flatbread and pomegranate.',
    captionFr: 'Prepared daily with stone-baked flatbread and pomegranate.',
    captionEn: 'Prepared daily with stone-baked flatbread and pomegranate.',
    imageUrl: RESTAURANT_IMAGES.starters,
    sortOrder: 5,
  },
  {
    id: 'gal-dessert',
    category: 'desserts',
    titleAr: 'House Saffron & Pistachio Patisserie',
    titleFr: 'House Saffron & Pistachio Patisserie',
    titleEn: 'House Saffron & Pistachio Patisserie',
    captionAr: 'Delicate pastry layered with pistachio and orange blossom cream.',
    captionFr: 'Delicate pastry layered with pistachio and orange blossom cream.',
    captionEn: 'Delicate pastry layered with pistachio and orange blossom cream.',
    imageUrl: RESTAURANT_IMAGES.dessert,
    sortOrder: 6,
  },
];
