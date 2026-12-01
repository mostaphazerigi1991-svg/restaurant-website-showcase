export type Language = 'ar' | 'fr' | 'en';

export type MenuCategory = 'starters' | 'mains' | 'grill' | 'desserts' | 'beverages';
export type CurrencyCode = 'DZD' | 'EUR' | 'USD';
export type SeatingArea = 'indoor' | 'terrace' | 'vip';
export type ReservationStatus =
  | 'pending_confirmation'
  | 'confirmed'
  | 'seated'
  | 'completed'
  | 'cancelled';
export type GalleryCategory = 'dining_room' | 'dishes' | 'terrace' | 'desserts' | 'kitchen';

export interface RestaurantSettings {
  restaurantName: string;
  taglineAr: string;
  taglineFr: string;
  taglineEn: string;
  reservationPhone: string;
  whatsapp: string;
  email: string;
  address: string;
  openingHours: string;
  seatingCapacity: string;
  cuisineType: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  lat: number;
  lng: number;
  storyAr: string;
  storyFr: string;
  storyEn: string;
  updatedAt?: unknown;
}

export interface MenuItem {
  id: string;
  category: MenuCategory;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionFr: string;
  descriptionEn: string;
  price: number;
  currency: CurrencyCode;
  dietary: string[];
  available: boolean;
  featured: boolean;
  imageUrl: string;
  sortOrder: number;
  updatedAt?: unknown;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  captionAr: string;
  captionFr: string;
  captionEn: string;
  imageUrl: string;
  sortOrder: number;
  updatedAt?: unknown;
}

export interface TableReservation {
  id: string;
  referenceCode: string;
  date: string;
  timeSlot: string;
  guests: number;
  seatingArea: SeatingArea;
  customerName: string;
  phone: string;
  email: string;
  notes: string;
  status: ReservationStatus;
  staffNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAt?: unknown;
}
