import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  Calendar,
  Check,
  Image as ImageIcon,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ContactInquiry,
  CurrencyCode,
  GalleryCategory,
  GalleryItem,
  MenuCategory,
  MenuItem,
  ReservationStatus,
  RestaurantSettings,
  TableReservation,
} from '../types/restaurant';
import { RestaurantTranslation } from '../i18n/restaurantTranslations';
import { auth, googleProvider } from '../lib/firebase';
import {
  checkIsRestaurantAdmin,
  compressImageFile,
  deleteMenuItem,
  deleteReservation,
  deleteRestaurantGalleryItem,
  markRestaurantInquiryReviewed,
  saveMenuItem,
  saveRestaurantGalleryItem,
  saveRestaurantSettings,
  seedRestaurantDefaultsIfNeeded,
  subscribeAdminInquiries,
  subscribeAdminReservations,
  updateReservationStatus,
} from '../lib/restaurantService';
import { RESTAURANT_IMAGES } from '../data/restaurantDefaults';
import { SafeImage } from './SafeImage';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: RestaurantSettings;
  menuItems: MenuItem[];
  gallery: GalleryItem[];
  t: RestaurantTranslation;
}

type AdminTab = 'reservations' | 'menu' | 'gallery' | 'settings';

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  settings,
  menuItems,
  gallery,
  t,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState<AdminTab>('reservations');
  const [reservations, setReservations] = useState<TableReservation[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | ReservationStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [staffNotesDraft, setStaffNotesDraft] = useState<Record<string, string>>({});

  // Menu editor state
  const [editingDish, setEditingDish] = useState<MenuItem | null>(null);
  const [savingDish, setSavingDish] = useState(false);

  // Gallery add state
  const [newGallery, setNewGallery] = useState<GalleryItem>({
    id: '',
    category: 'dishes',
    titleAr: '',
    titleFr: '',
    titleEn: '',
    captionAr: '',
    captionFr: '',
    captionEn: '',
    imageUrl: RESTAURANT_IMAGES.starters,
    sortOrder: gallery.length + 1,
  });
  const [savingGallery, setSavingGallery] = useState(false);

  // Settings draft state
  const [settingsDraft, setSettingsDraft] = useState<RestaurantSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    setSettingsDraft(settings);
  }, [settings]);

  useEffect(() => {
    if (!isOpen) return;
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthError('');
      if (!currentUser) {
        setIsAdmin(false);
        setCheckingAuth(false);
        return;
      }
      setCheckingAuth(true);
      const allowed = await checkIsRestaurantAdmin(
        currentUser.uid,
        currentUser.email,
        currentUser.emailVerified
      );
      setIsAdmin(allowed);
      setCheckingAuth(false);
      if (allowed) {
        await seedRestaurantDefaultsIfNeeded();
      }
    });
    return () => unsub();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isAdmin) return;
    const unsubRes = subscribeAdminReservations(setReservations);
    const unsubInq = subscribeAdminInquiries(setInquiries);
    return () => {
      unsubRes();
      unsubInq();
    };
  }, [isOpen, isAdmin]);

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 3000);
  };

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign in failed.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await saveRestaurantSettings(settingsDraft);
      notify('Saved restaurant info & reservation phone.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleDishImageUpload = async (file: File | undefined) => {
    if (!file || !editingDish) return;
    const dataUrl = await compressImageFile(file);
    setEditingDish({ ...editingDish, imageUrl: dataUrl });
  };

  const handleGalleryImageUpload = async (file: File | undefined) => {
    if (!file) return;
    const dataUrl = await compressImageFile(file);
    setNewGallery((prev) => ({ ...prev, imageUrl: dataUrl }));
  };

  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDish) return;
    setSavingDish(true);
    try {
      await saveMenuItem(editingDish);
      setEditingDish(null);
      notify('Dish saved.');
    } finally {
      setSavingDish(false);
    }
  };

  const handleSaveGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGallery.imageUrl.trim()) return;
    setSavingGallery(true);
    try {
      const id = newGallery.id.trim() || `gal-${Date.now()}`;
      await saveRestaurantGalleryItem({ ...newGallery, id });
      setNewGallery({
        id: '',
        category: 'dishes',
        titleAr: '',
        titleFr: '',
        titleEn: '',
        captionAr: '',
        captionFr: '',
        captionEn: '',
        imageUrl: RESTAURANT_IMAGES.starters,
        sortOrder: gallery.length + 2,
      });
      notify('Gallery photo added.');
    } finally {
      setSavingGallery(false);
    }
  };

  const filteredReservations = reservations.filter((r) => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (!searchTerm.trim()) return true;
    const needle = searchTerm.toLowerCase();
    return (
      r.customerName.toLowerCase().includes(needle) ||
      r.phone.toLowerCase().includes(needle) ||
      r.referenceCode.toLowerCase().includes(needle)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B1114]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6F0] text-[#1B1114] w-full max-w-6xl max-h-[92vh] flex flex-col border border-[#D49B4B]/50 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="bg-[#2A1118] text-[#FAF6F0] px-6 py-4 flex items-center justify-between gap-4 border-b border-[#D49B4B]/30">
          <div>
            <h2 className="font-display text-xl sm:text-2xl">{t.admin.title}</h2>
            {user && (
              <p className="text-xs text-[#E8B86D] mt-0.5" dir="ltr">
                {user.email}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 text-xs hover:border-[#E8B86D] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t.admin.signOut}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-[#FAF6F0] hover:text-[#E8B86D] cursor-pointer"
              aria-label="Close Staff Portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate or Admin Workspace */}
        {checkingAuth ? (
          <div className="p-12 text-center text-sm text-[#524448]">Loading...</div>
        ) : !user ? (
          <div className="p-10 sm:p-14 text-center max-w-lg mx-auto space-y-6">
            <UtensilsCrossed className="w-10 h-10 text-[#D49B4B] mx-auto" />
            <p className="text-base text-[#2A1118] leading-relaxed">{t.admin.signInPrompt}</p>
            {authError && <p className="text-sm text-[#7A2438]">{authError}</p>}
            <button
              type="button"
              onClick={handleSignIn}
              className="px-7 py-3 bg-[#2A1118] hover:bg-[#3B1822] text-[#FAF6F0] text-sm font-semibold cursor-pointer"
            >
              {t.admin.signInBtn}
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="p-10 sm:p-14 text-center max-w-lg mx-auto space-y-5">
            <p className="text-base text-[#7A2438] font-medium">{t.admin.accessDenied}</p>
            <p className="text-xs text-[#524448]" dir="ltr">
              {user.email}
            </p>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="px-5 py-2.5 border border-[#2A1118] text-sm cursor-pointer"
            >
              {t.admin.signOut}
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Sub-navigation Tabs */}
            <div className="bg-[#F1EAE0] border-b border-[#2A1118]/15 px-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { key: 'reservations', label: t.admin.tabs.reservations, icon: Calendar },
                    { key: 'menu', label: t.admin.tabs.menu, icon: UtensilsCrossed },
                    { key: 'gallery', label: t.admin.tabs.gallery, icon: ImageIcon },
                    { key: 'settings', label: t.admin.tabs.settings, icon: Settings },
                  ] as const
                ).map(({ key, label, icon: Icon }) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm border-b-2 cursor-pointer transition-colors ${
                      tab === key
                        ? 'border-[#D49B4B] text-[#2A1118] font-semibold bg-[#FAF6F0]'
                        : 'border-transparent text-[#524448] hover:text-[#2A1118]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {feedbackMsg && (
                <span className="text-xs font-medium text-[#2A1118] flex items-center gap-1 py-1">
                  <Check className="w-3.5 h-3.5 text-[#D49B4B]" />
                  {feedbackMsg}
                </span>
              )}
            </div>

            {/* Tab Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* TAB 1: RESERVATIONS */}
              {tab === 'reservations' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search name, phone, RES-..."
                      className="border border-[#2A1118]/20 bg-white px-3.5 py-2 text-sm flex-1 min-w-[200px]"
                    />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as 'all' | ReservationStatus)}
                      className="border border-[#2A1118]/20 bg-white px-3.5 py-2 text-sm"
                    >
                      <option value="all">All ({reservations.length})</option>
                      <option value="pending_confirmation">pending_confirmation</option>
                      <option value="confirmed">confirmed</option>
                      <option value="seated">seated</option>
                      <option value="completed">completed</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </div>

                  {filteredReservations.length === 0 ? (
                    <p className="text-sm text-[#524448] py-8 text-center">
                      No table reservations match this filter.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {filteredReservations.map((res) => (
                        <div
                          key={res.id}
                          className="bg-white border border-[#2A1118]/15 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                        >
                          <div className="lg:col-span-4 space-y-1">
                            <p dir="ltr" className="font-mono text-xs text-[#D49B4B] font-semibold">
                              {res.referenceCode}
                            </p>
                            <p className="font-semibold text-[#2A1118]">{res.customerName}</p>
                            <p dir="ltr" className="text-xs font-mono text-[#524448] tabular-nums">
                              {res.phone}
                            </p>
                          </div>

                          <div className="lg:col-span-3 text-xs space-y-1 tabular-nums">
                            <p className="font-semibold text-[#2A1118]">
                              {res.date} · {res.timeSlot}
                            </p>
                            <p className="text-[#524448]">
                              {res.guests} guests · {res.seatingArea}
                            </p>
                            {res.notes && <p className="text-[#524448] italic">{res.notes}</p>}
                          </div>

                          <div className="lg:col-span-4 flex flex-col gap-2">
                            <select
                              value={res.status}
                              onChange={async (e) => {
                                await updateReservationStatus(
                                  res.id,
                                  e.target.value as ReservationStatus,
                                  staffNotesDraft[res.id] ?? res.staffNotes
                                );
                                notify('Status updated.');
                              }}
                              className="border border-[#2A1118]/20 bg-[#FAF6F0] px-2.5 py-1.5 text-xs font-medium"
                            >
                              <option value="pending_confirmation">pending_confirmation</option>
                              <option value="confirmed">confirmed</option>
                              <option value="seated">seated</option>
                              <option value="completed">completed</option>
                              <option value="cancelled">cancelled</option>
                            </select>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                placeholder="Staff notes..."
                                value={staffNotesDraft[res.id] ?? res.staffNotes ?? ''}
                                onChange={(e) =>
                                  setStaffNotesDraft((prev) => ({
                                    ...prev,
                                    [res.id]: e.target.value,
                                  }))
                                }
                                className="border border-[#2A1118]/20 px-2.5 py-1 text-xs flex-1"
                              />
                              <button
                                type="button"
                                onClick={async () => {
                                  await updateReservationStatus(
                                    res.id,
                                    res.status,
                                    staffNotesDraft[res.id] ?? res.staffNotes ?? ''
                                  );
                                  notify('Notes saved.');
                                }}
                                className="px-2.5 py-1 bg-[#2A1118] text-[#FAF6F0] text-xs cursor-pointer"
                              >
                                <Save className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="lg:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteReservation(res.id);
                                notify('Deleted.');
                              }}
                              className="p-2 text-[#7A2438] hover:bg-[#7A2438]/10 cursor-pointer"
                              aria-label="Delete reservation"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: MENU & PRICES */}
              {tab === 'menu' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl text-[#2A1118]">
                      {t.admin.tabs.menu} ({menuItems.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingDish({
                          id: `dish-${Date.now()}`,
                          category: 'mains',
                          nameAr: '',
                          nameFr: '',
                          nameEn: '',
                          descriptionAr: '',
                          descriptionFr: '',
                          descriptionEn: '',
                          price: 34,
                          currency: 'USD',
                          dietary: [],
                          available: true,
                          featured: false,
                          imageUrl: RESTAURANT_IMAGES.lamb,
                          sortOrder: menuItems.length + 1,
                        })
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#2A1118] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4 text-[#E8B86D]" />
                      <span>Add Dish</span>
                    </button>
                  </div>

                  {editingDish && (
                    <form
                      onSubmit={handleSaveDish}
                      className="bg-white border-2 border-[#D49B4B] p-5 space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Category
                          <select
                            value={editingDish.category}
                            onChange={(e) =>
                              setEditingDish({
                                ...editingDish,
                                category: e.target.value as MenuCategory,
                              })
                            }
                            className="border border-[#2A1118]/20 px-2.5 py-2 text-sm font-normal"
                          >
                            <option value="starters">starters</option>
                            <option value="mains">mains</option>
                            <option value="grill">grill</option>
                            <option value="desserts">desserts</option>
                            <option value="beverages">beverages</option>
                          </select>
                        </label>
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Price
                          <input
                            type="number"
                            min={0}
                            value={editingDish.price}
                            onChange={(e) =>
                              setEditingDish({ ...editingDish, price: Number(e.target.value) || 0 })
                            }
                            className="border border-[#2A1118]/20 px-2.5 py-2 text-sm font-normal tabular-nums"
                          />
                        </label>
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Currency
                          <select
                            value={editingDish.currency}
                            onChange={(e) =>
                              setEditingDish({
                                ...editingDish,
                                currency: e.target.value as CurrencyCode,
                              })
                            }
                            className="border border-[#2A1118]/20 px-2.5 py-2 text-sm font-normal"
                          >
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                            <option value="DZD">DZD</option>
                          </select>
                        </label>
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Sort Order
                          <input
                            type="number"
                            value={editingDish.sortOrder}
                            onChange={(e) =>
                              setEditingDish({
                                ...editingDish,
                                sortOrder: Number(e.target.value) || 0,
                              })
                            }
                            className="border border-[#2A1118]/20 px-2.5 py-2 text-sm font-normal tabular-nums"
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Dish Name
                          <input
                            type="text"
                            required
                            placeholder="e.g. Saffron-Braised Lamb Shank"
                            value={editingDish.nameEn}
                            onChange={(e) =>
                              setEditingDish({
                                ...editingDish,
                                nameEn: e.target.value,
                                nameAr: e.target.value,
                                nameFr: e.target.value,
                              })
                            }
                            className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                          />
                        </label>
                        <label className="text-xs font-semibold flex flex-col gap-1">
                          Description
                          <textarea
                            rows={3}
                            required
                            placeholder="Ingredients, cooking method, and accompaniments..."
                            value={editingDish.descriptionEn}
                            onChange={(e) =>
                              setEditingDish({
                                ...editingDish,
                                descriptionEn: e.target.value,
                                descriptionAr: e.target.value,
                                descriptionFr: e.target.value,
                              })
                            }
                            className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                          />
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <label className="flex items-center gap-2 text-xs font-medium">
                          <input
                            type="checkbox"
                            checked={editingDish.available}
                            onChange={(e) =>
                              setEditingDish({ ...editingDish, available: e.target.checked })
                            }
                          />
                          Available
                        </label>
                        <label className="flex items-center gap-2 text-xs font-medium">
                          <input
                            type="checkbox"
                            checked={editingDish.featured}
                            onChange={(e) =>
                              setEditingDish({ ...editingDish, featured: e.target.checked })
                            }
                          />
                          Featured
                        </label>
                        <label className="text-xs font-medium cursor-pointer underline">
                          Upload Photo
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleDishImageUpload(e.target.files?.[0])}
                          />
                        </label>
                      </div>

                      <div className="flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => setEditingDish(null)}
                          className="px-4 py-2 border border-[#2A1118]/25 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={savingDish}
                          className="px-5 py-2 bg-[#2A1118] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                        >
                          {savingDish ? 'Saving...' : 'Save Dish'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {menuItems.map((dish) => (
                      <div
                        key={dish.id}
                        className="bg-white border border-[#2A1118]/15 p-4 flex gap-4 items-center justify-between"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-16 h-16 shrink-0 bg-[#2A1118] overflow-hidden">
                            <SafeImage src={dish.imageUrl} alt={dish.nameEn} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-[#2A1118] truncate">
                              {dish.nameEn || dish.nameFr || dish.nameAr}
                            </p>
                            <p className="text-xs font-mono text-[#D49B4B] tabular-nums">
                              {dish.price} {dish.currency} · {dish.category}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setEditingDish(dish)}
                            className="px-3 py-1.5 border border-[#2A1118]/20 text-xs hover:border-[#D49B4B] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteMenuItem(dish.id);
                              notify('Dish removed.');
                            }}
                            className="p-1.5 text-[#7A2438] cursor-pointer"
                            aria-label="Delete dish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: GALLERY */}
              {tab === 'gallery' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleSaveGalleryItem}
                    className="bg-white border border-[#2A1118]/15 p-5 space-y-4"
                  >
                    <h3 className="font-display text-lg text-[#2A1118]">Add Photo</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={newGallery.category}
                        onChange={(e) =>
                          setNewGallery({ ...newGallery, category: e.target.value as GalleryCategory })
                        }
                        className="border border-[#2A1118]/20 px-3 py-2 text-sm"
                      >
                        <option value="dining_room">dining_room</option>
                        <option value="dishes">dishes</option>
                        <option value="terrace">terrace</option>
                        <option value="desserts">desserts</option>
                        <option value="kitchen">kitchen</option>
                      </select>
                      <input
                        type="text"
                        required
                        placeholder="Photo Title"
                        value={newGallery.titleEn}
                        onChange={(e) =>
                          setNewGallery({
                            ...newGallery,
                            titleEn: e.target.value,
                            titleFr: e.target.value,
                            titleAr: e.target.value,
                          })
                        }
                        className="border border-[#2A1118]/20 px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Caption"
                        value={newGallery.captionEn}
                        onChange={(e) =>
                          setNewGallery({
                            ...newGallery,
                            captionEn: e.target.value,
                            captionFr: e.target.value,
                            captionAr: e.target.value,
                          })
                        }
                        className="border border-[#2A1118]/20 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="px-4 py-2 border border-[#2A1118]/25 text-xs font-medium cursor-pointer">
                        Upload Image File
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleGalleryImageUpload(e.target.files?.[0])}
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={savingGallery}
                        className="px-5 py-2 bg-[#2A1118] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                      >
                        {savingGallery ? 'Adding...' : 'Add to Gallery'}
                      </button>
                    </div>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {gallery.map((g) => (
                      <div key={g.id} className="bg-white border border-[#2A1118]/15 overflow-hidden">
                        <div className="aspect-[16/10] bg-[#2A1118]">
                          <SafeImage src={g.imageUrl} alt={g.titleEn} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-medium truncate">
                            {g.titleEn || g.titleFr || g.titleAr}
                          </span>
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteRestaurantGalleryItem(g.id);
                              notify('Photo removed.');
                            }}
                            className="p-1 text-[#7A2438] cursor-pointer"
                            aria-label="Delete photo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: SETTINGS & HOTLINE + INQUIRIES */}
              {tab === 'settings' && (
                <div className="space-y-8">
                  <form
                    onSubmit={handleSaveSettings}
                    className="bg-white border border-[#2A1118]/15 p-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Restaurant Name
                        <input
                          type="text"
                          required
                          value={settingsDraft.restaurantName}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, restaurantName: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1 text-[#D49B4B]">
                        Direct Reservation Phone Number
                        <input
                          type="text"
                          required
                          dir="ltr"
                          value={settingsDraft.reservationPhone}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, reservationPhone: e.target.value })
                          }
                          className="border-2 border-[#D49B4B] px-3 py-2 text-sm font-mono font-semibold text-[#2A1118] tabular-nums"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        WhatsApp Number
                        <input
                          type="text"
                          dir="ltr"
                          value={settingsDraft.whatsapp}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, whatsapp: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-mono font-normal tabular-nums"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Email
                        <input
                          type="email"
                          dir="ltr"
                          value={settingsDraft.email}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, email: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Address
                        <input
                          type="text"
                          value={settingsDraft.address}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, address: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Opening Hours
                        <input
                          type="text"
                          value={settingsDraft.openingHours}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, openingHours: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Latitude
                        <input
                          type="number"
                          step="any"
                          dir="ltr"
                          value={settingsDraft.lat}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, lat: Number(e.target.value) })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-mono font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Longitude
                        <input
                          type="number"
                          step="any"
                          dir="ltr"
                          value={settingsDraft.lng}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, lng: Number(e.target.value) })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-mono font-normal"
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Hero Tagline
                        <input
                          type="text"
                          value={settingsDraft.taglineEn}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, taglineEn: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                      <label className="text-xs font-semibold flex flex-col gap-1">
                        Culinary Story
                        <textarea
                          rows={3}
                          value={settingsDraft.storyEn}
                          onChange={(e) =>
                            setSettingsDraft({ ...settingsDraft, storyEn: e.target.value })
                          }
                          className="border border-[#2A1118]/20 px-3 py-2 text-sm font-normal"
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="px-6 py-2.5 bg-[#2A1118] hover:bg-[#3B1822] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
                    >
                      {savingSettings ? 'Saving...' : 'Save Info & Hotline'}
                    </button>
                  </form>

                  {/* Customer Inquiries List */}
                  <div className="space-y-3">
                    <h3 className="font-display text-lg text-[#2A1118]">
                      Inquiries ({inquiries.length})
                    </h3>
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="bg-white border border-[#2A1118]/15 p-4 flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="font-semibold text-sm text-[#2A1118]">
                            {inq.name} — {inq.subject || 'Inquiry'}
                          </p>
                          <p className="text-xs text-[#524448]">{inq.message}</p>
                          <p dir="ltr" className="text-xs font-mono text-[#D49B4B]">
                            {inq.phone} · {inq.email}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await markRestaurantInquiryReviewed(
                              inq.id,
                              inq.status === 'new' ? 'reviewed' : 'new'
                            );
                          }}
                          className={`px-3 py-1.5 text-xs font-medium cursor-pointer border ${
                            inq.status === 'reviewed'
                              ? 'border-[#2A1118]/20 text-[#524448]'
                              : 'bg-[#2A1118] text-[#FAF6F0] border-[#2A1118]'
                          }`}
                        >
                          {inq.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
