import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  DEFAULT_MENU_ITEMS,
  DEFAULT_RESTAURANT_GALLERY,
  DEFAULT_RESTAURANT_SETTINGS,
} from '../data/restaurantDefaults';
import {
  ContactInquiry,
  GalleryItem,
  MenuItem,
  ReservationStatus,
  RestaurantSettings,
  SeatingArea,
  TableReservation,
} from '../types/restaurant';
import { BOOTSTRAPPED_ADMIN_EMAIL, db, handleFirestoreError, OperationType } from './firebase';

const DEFAULT_USD_PRICE_BY_ID: Record<string, number> = Object.fromEntries(
  DEFAULT_MENU_ITEMS.map((item) => [item.id, item.price])
);

export function subscribeRestaurantSettings(
  onData: (settings: RestaurantSettings) => void
): () => void {
  const ref = doc(db, 'settings', 'restaurant');
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        const raw = snap.data() as Partial<RestaurantSettings>;
        const merged = { ...DEFAULT_RESTAURANT_SETTINGS, ...raw };

        if (
          raw.restaurantName === 'مطعم دار الزعفران' ||
          raw.restaurantName === 'فيلا ميرال — Villa Miral'
        ) {
          merged.restaurantName = DEFAULT_RESTAURANT_SETTINGS.restaurantName;
        }
        if (!raw.reservationPhone || raw.reservationPhone.includes('+213')) {
          merged.reservationPhone = DEFAULT_RESTAURANT_SETTINGS.reservationPhone;
        }
        if (!raw.whatsapp || raw.whatsapp.includes('+213')) {
          merged.whatsapp = DEFAULT_RESTAURANT_SETTINGS.whatsapp;
        }
        if (!raw.email || raw.email.endsWith('.dz')) {
          merged.email = DEFAULT_RESTAURANT_SETTINGS.email;
        }
        if (
          !raw.address ||
          raw.address.includes('عنوان المطعم') ||
          raw.address.includes('Oran') ||
          raw.address.includes('Algeria') ||
          raw.address.startsWith('[')
        ) {
          merged.address = DEFAULT_RESTAURANT_SETTINGS.address;
        }
        if (!raw.openingHours || raw.openingHours.includes('يومياً') || raw.openingHours === 'Daily: 12:00 PM – 12:00 AM') {
          merged.openingHours = DEFAULT_RESTAURANT_SETTINGS.openingHours;
        }
        if (
          !raw.seatingCapacity ||
          raw.seatingCapacity.includes('صالة داخلية') ||
          raw.seatingCapacity.includes('Emerald Salon')
        ) {
          merged.seatingCapacity = DEFAULT_RESTAURANT_SETTINGS.seatingCapacity;
        }
        if (!raw.cuisineType || raw.cuisineType.includes('أطباق متوسطية')) {
          merged.cuisineType = DEFAULT_RESTAURANT_SETTINGS.cuisineType;
        }
        if (
          typeof raw.lat !== 'number' ||
          typeof raw.lng !== 'number' ||
          (raw.lat > 34 && raw.lat < 37 && raw.lng > -2 && raw.lng < 2)
        ) {
          merged.lat = DEFAULT_RESTAURANT_SETTINGS.lat;
          merged.lng = DEFAULT_RESTAURANT_SETTINGS.lng;
        }

        onData(merged);
      } else {
        onData(DEFAULT_RESTAURANT_SETTINGS);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/restaurant');
    }
  );
}

export function subscribeMenuItems(onData: (items: MenuItem[]) => void): () => void {
  const q = query(collection(db, 'menuItems'), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(DEFAULT_MENU_ITEMS);
      } else {
        onData(
          snap.docs.map((d) => {
            const data = d.data() as Omit<MenuItem, 'id'>;
            const cleanedDietary = (data.dietary || []).map((tag) =>
              tag.includes(' / ') ? tag.split(' / ').pop()!.trim() : tag
            );
            const shouldUpgradeDzd = data.currency === 'DZD' && DEFAULT_USD_PRICE_BY_ID[d.id];
            return {
              id: d.id,
              ...data,
              price: shouldUpgradeDzd ? DEFAULT_USD_PRICE_BY_ID[d.id] : data.price,
              currency: shouldUpgradeDzd ? 'USD' : data.currency,
              dietary: cleanedDietary,
            };
          })
        );
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'menuItems');
    }
  );
}

export function subscribeRestaurantGallery(onData: (items: GalleryItem[]) => void): () => void {
  const q = query(collection(db, 'gallery'), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(DEFAULT_RESTAURANT_GALLERY);
      } else {
        onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) })));
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'gallery');
    }
  );
}

export async function submitTableReservation(input: {
  date: string;
  timeSlot: string;
  guests: number;
  seatingArea: SeatingArea;
  customerName: string;
  phone: string;
  email: string;
  notes: string;
}): Promise<{ id: string; referenceCode: string }> {
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const referenceCode = `RES-${datePart}-${suffix}`;
  const docId = `tbl_${Date.now()}_${suffix.toLowerCase()}`;

  const payload = {
    referenceCode,
    date: input.date.trim(),
    timeSlot: input.timeSlot.trim().slice(0, 10),
    guests: Math.max(1, Math.min(30, Math.round(input.guests))),
    seatingArea: input.seatingArea,
    customerName: input.customerName.trim().slice(0, 120),
    phone: input.phone.trim().slice(0, 40),
    email: input.email.trim().slice(0, 160),
    notes: input.notes.trim().slice(0, 1000),
    status: 'pending_confirmation',
    staffNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'reservations', docId), payload);
    return { id: docId, referenceCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `reservations/${docId}`);
  }
}

export async function submitRestaurantInquiry(input: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}): Promise<string> {
  const docId = `inq_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  try {
    await setDoc(doc(db, 'inquiries', docId), {
      name: input.name.trim().slice(0, 120),
      email: input.email.trim().slice(0, 160),
      phone: input.phone.trim().slice(0, 40),
      subject: input.subject.trim().slice(0, 160),
      message: input.message.trim().slice(0, 2000),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${docId}`);
  }
}

export async function checkIsRestaurantAdmin(
  uid: string,
  email: string | null,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  if (email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function seedRestaurantDefaultsIfNeeded(): Promise<void> {
  try {
    const batch = writeBatch(db);
    let hasWrites = false;

    const settingsSnap = await getDoc(doc(db, 'settings', 'restaurant'));
    const existing = settingsSnap.exists() ? settingsSnap.data() : null;
    const oldAddress = String(existing?.address || '');
    const needsUsUpgrade =
      !settingsSnap.exists() ||
      existing?.restaurantName === 'مطعم دار الزعفران' ||
      existing?.restaurantName === 'فيلا ميرال — Villa Miral' ||
      String(existing?.reservationPhone || '').includes('+213') ||
      oldAddress.includes('عنوان المطعم') ||
      oldAddress.includes('Oran') ||
      oldAddress.startsWith('[') ||
      Number(existing?.lat) < 37;

    if (needsUsUpgrade) {
      batch.set(doc(db, 'settings', 'restaurant'), {
        ...DEFAULT_RESTAURANT_SETTINGS,
        ...(existing ?? {}),
        restaurantName: DEFAULT_RESTAURANT_SETTINGS.restaurantName,
        reservationPhone: String(existing?.reservationPhone || '').includes('+213') || !existing?.reservationPhone
          ? DEFAULT_RESTAURANT_SETTINGS.reservationPhone
          : existing.reservationPhone,
        whatsapp: String(existing?.whatsapp || '').includes('+213') || !existing?.whatsapp
          ? DEFAULT_RESTAURANT_SETTINGS.whatsapp
          : existing.whatsapp,
        email: String(existing?.email || '').endsWith('.dz') || !existing?.email
          ? DEFAULT_RESTAURANT_SETTINGS.email
          : existing.email,
        address:
          !oldAddress || oldAddress.includes('عنوان المطعم') || oldAddress.includes('Oran') || oldAddress.startsWith('[')
            ? DEFAULT_RESTAURANT_SETTINGS.address
            : oldAddress,
        openingHours:
          !existing?.openingHours || String(existing.openingHours).includes('يومياً')
            ? DEFAULT_RESTAURANT_SETTINGS.openingHours
            : existing.openingHours,
        seatingCapacity: DEFAULT_RESTAURANT_SETTINGS.seatingCapacity,
        cuisineType: DEFAULT_RESTAURANT_SETTINGS.cuisineType,
        lat: Number(existing?.lat) < 37 ? DEFAULT_RESTAURANT_SETTINGS.lat : (existing?.lat ?? DEFAULT_RESTAURANT_SETTINGS.lat),
        lng: Number(existing?.lat) < 37 ? DEFAULT_RESTAURANT_SETTINGS.lng : (existing?.lng ?? DEFAULT_RESTAURANT_SETTINGS.lng),
        updatedAt: serverTimestamp(),
      });
      hasWrites = true;
    }

    const menuSnap = await getDocs(collection(db, 'menuItems'));
    if (menuSnap.empty) {
      for (const item of DEFAULT_MENU_ITEMS) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'menuItems', id), { ...rest, updatedAt: serverTimestamp() });
      }
      hasWrites = true;
    }

    const galSnap = await getDocs(collection(db, 'gallery'));
    const existingGalIds = new Set(galSnap.docs.map((d) => d.id));
    if (galSnap.empty || !existingGalIds.has('gal-dining-hall')) {
      for (const item of DEFAULT_RESTAURANT_GALLERY) {
        const { id, ...rest } = item;
        batch.set(doc(db, 'gallery', id), { ...rest, updatedAt: serverTimestamp() });
      }
      hasWrites = true;
    }

    if (hasWrites) {
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seed');
  }
}

export function subscribeAdminReservations(
  onData: (rows: TableReservation[]) => void
): () => void {
  const q = query(collection(db, 'reservations'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TableReservation, 'id'>) })));
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'reservations')
  );
}

export function subscribeAdminInquiries(
  onData: (rows: ContactInquiry[]) => void
): () => void {
  const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactInquiry, 'id'>) })));
    },
    (error) => handleFirestoreError(error, OperationType.LIST, 'inquiries')
  );
}

export async function saveRestaurantSettings(settings: RestaurantSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'restaurant'), {
      restaurantName:
        settings.restaurantName.trim().slice(0, 120) || DEFAULT_RESTAURANT_SETTINGS.restaurantName,
      taglineAr: settings.taglineAr.trim().slice(0, 200),
      taglineFr: settings.taglineFr.trim().slice(0, 200),
      taglineEn: settings.taglineEn.trim().slice(0, 200),
      reservationPhone:
        settings.reservationPhone.trim().slice(0, 50) ||
        DEFAULT_RESTAURANT_SETTINGS.reservationPhone,
      whatsapp:
        settings.whatsapp.trim().slice(0, 50) || DEFAULT_RESTAURANT_SETTINGS.whatsapp,
      email: settings.email.trim().slice(0, 120),
      address: settings.address.trim().slice(0, 200),
      openingHours: settings.openingHours.trim().slice(0, 120),
      seatingCapacity: settings.seatingCapacity.trim().slice(0, 60),
      cuisineType: settings.cuisineType.trim().slice(0, 80),
      instagramUrl: settings.instagramUrl.trim().slice(0, 240),
      facebookUrl: settings.facebookUrl.trim().slice(0, 240),
      tiktokUrl: settings.tiktokUrl.trim().slice(0, 240),
      lat: Number(settings.lat) || DEFAULT_RESTAURANT_SETTINGS.lat,
      lng: Number(settings.lng) || DEFAULT_RESTAURANT_SETTINGS.lng,
      storyAr: settings.storyAr.trim().slice(0, 1000),
      storyFr: settings.storyFr.trim().slice(0, 1000),
      storyEn: settings.storyEn.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/restaurant');
  }
}

export async function saveMenuItem(item: MenuItem): Promise<void> {
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || `dish-${Date.now()}`;
  const baseName =
    item.nameEn.trim().slice(0, 100) || item.nameAr.trim().slice(0, 100) || 'Signature Dish';
  const baseDesc =
    item.descriptionEn.trim().slice(0, 800) ||
    item.descriptionAr.trim().slice(0, 800) ||
    'Prepared daily with fresh market ingredients.';
  try {
    await setDoc(doc(db, 'menuItems', safeId), {
      category: item.category,
      nameAr: item.nameAr.trim().slice(0, 100) || baseName,
      nameFr: item.nameFr.trim().slice(0, 100) || baseName,
      nameEn: baseName,
      descriptionAr: item.descriptionAr.trim().slice(0, 800) || baseDesc,
      descriptionFr: item.descriptionFr.trim().slice(0, 800) || baseDesc,
      descriptionEn: baseDesc,
      price: Math.max(0, Math.min(10000000, Number(item.price) || 0)),
      currency: item.currency,
      dietary: item.dietary.slice(0, 6).map((d) => d.trim().slice(0, 50)),
      available: Boolean(item.available),
      featured: Boolean(item.featured),
      imageUrl: item.imageUrl.slice(0, 450000),
      sortOrder: Math.max(0, Math.min(999, Number(item.sortOrder) || 0)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `menuItems/${safeId}`);
  }
}

export async function deleteMenuItem(itemId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'menuItems', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `menuItems/${itemId}`);
  }
}

export async function saveRestaurantGalleryItem(item: GalleryItem): Promise<void> {
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || `gal-${Date.now()}`;
  const baseTitle =
    item.titleEn.trim().slice(0, 100) || item.titleAr.trim().slice(0, 100) || 'Villa Miral';
  const baseCaption = item.captionEn.trim().slice(0, 300) || item.captionAr.trim().slice(0, 300);
  try {
    await setDoc(doc(db, 'gallery', safeId), {
      category: item.category,
      titleAr: item.titleAr.trim().slice(0, 100) || baseTitle,
      titleFr: item.titleFr.trim().slice(0, 100) || baseTitle,
      titleEn: baseTitle,
      captionAr: item.captionAr.trim().slice(0, 300) || baseCaption,
      captionFr: item.captionFr.trim().slice(0, 300) || baseCaption,
      captionEn: baseCaption,
      imageUrl: item.imageUrl.slice(0, 450000),
      sortOrder: Math.max(0, Math.min(999, Number(item.sortOrder) || 0)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `gallery/${safeId}`);
  }
}

export async function deleteRestaurantGalleryItem(itemId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'gallery', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `gallery/${itemId}`);
  }
}

export async function updateReservationStatus(
  reservationId: string,
  status: ReservationStatus,
  staffNotes: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'reservations', reservationId), {
      status,
      staffNotes: staffNotes.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `reservations/${reservationId}`);
  }
}

export async function deleteReservation(reservationId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reservations', reservationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `reservations/${reservationId}`);
  }
}

export async function markRestaurantInquiryReviewed(
  inquiryId: string,
  status: 'new' | 'reviewed'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `inquiries/${inquiryId}`);
  }
}

export async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const maxWidth = 1280;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let quality = 0.82;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > 380000 && quality > 0.35) {
          quality -= 0.12;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > 440000) {
          reject(new Error('Image too large after compression.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
