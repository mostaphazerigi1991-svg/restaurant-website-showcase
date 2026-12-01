import { Language } from '../types/restaurant';

export interface RestaurantTranslation {
  dir: 'rtl' | 'ltr';
  nav: {
    menu: string;
    story: string;
    gallery: string;
    location: string;
    staff: string;
    reserve: string;
  };
  hero: {
    reservationLabel: string;
    callToReserve: string;
    ctaBook: string;
    ctaMenu: string;
    date: string;
    time: string;
    guests: string;
    area: string;
    quickSubmit: string;
  };
  story: {
    kicker: string;
    heading: string;
    hoursLabel: string;
    phoneLabel: string;
    seatingLabel: string;
    cuisineLabel: string;
  };
  menu: {
    kicker: string;
    heading: string;
    subtitle: string;
    all: string;
    categories: {
      starters: string;
      mains: string;
      grill: string;
      desserts: string;
      beverages: string;
    };
    unavailable: string;
    priceOnRequest: string;
    orderReserve: string;
  };
  gallery: {
    kicker: string;
    heading: string;
    subtitle: string;
    all: string;
    categories: {
      dining_room: string;
      dishes: string;
      terrace: string;
      desserts: string;
      kitchen: string;
    };
  };
  reservation: {
    kicker: string;
    heading: string;
    subtitle: string;
    hotlineTitle: string;
    hotlineDesc: string;
    callNow: string;
    whatsappBtn: string;
    date: string;
    timeSlot: string;
    guests: string;
    seatingArea: string;
    areas: {
      indoor: string;
      terrace: string;
      vip: string;
    };
    customerName: string;
    phone: string;
    email: string;
    notes: string;
    notesPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBadge: string;
    successBody: string;
    refLabel: string;
    sendWhatsApp: string;
    newBooking: string;
    errRequired: string;
  };
  contact: {
    kicker: string;
    heading: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    emailLabel: string;
    directions: string;
    formTitle: string;
    formName: string;
    formEmail: string;
    formPhone: string;
    formSubject: string;
    formMessage: string;
    formSubmit: string;
    formSuccess: string;
  };
  admin: {
    title: string;
    signInPrompt: string;
    signInBtn: string;
    signOut: string;
    accessDenied: string;
    tabs: {
      reservations: string;
      menu: string;
      gallery: string;
      settings: string;
    };
  };
  footer: {
    reservationNumber: string;
    rights: string;
    mapsNote: string;
    staffPortal: string;
  };
}

export const RESTAURANT_TRANSLATIONS: Record<Language, RestaurantTranslation> = {
  ar: {
    dir: 'rtl',
    nav: {
      menu: 'قائمة الطعام',
      story: 'عن المطعم',
      gallery: 'الأجواء والصور',
      location: 'الموقع والحجز',
      staff: 'إدارة المطعم',
      reserve: 'احجز طاولة',
    },
    hero: {
      reservationLabel: 'رقم الحجز المباشر',
      callToReserve: 'اتصل للحجز',
      ctaBook: 'احجز طاولتك الآن',
      ctaMenu: 'تصفح قائمة الطعام',
      date: 'التاريخ',
      time: 'الوقت',
      guests: 'عدد الأشخاص',
      area: 'منطقة الجلوس',
      quickSubmit: 'تأكيد الطلب',
    },
    story: {
      kicker: 'قصتنا وفلسفة المطبخ',
      heading: 'نكهات متوازنة وأجواء دافئة تليق بضيوفنا',
      hoursLabel: 'ساعات العمل',
      phoneLabel: 'رقم الحجز المباشر',
      seatingLabel: 'أماكن الجلوس',
      cuisineLabel: 'نوع المطبخ',
    },
    menu: {
      kicker: 'القائمة المختارة',
      heading: 'أطباقنا المميزة',
      subtitle: 'تشكيلة يومية محضرة من أجود المكونات الطازجة، مع إمكانية تحديث الأسعار والتوفر من لوحة الإدارة.',
      all: 'جميع الأطباق',
      categories: {
        starters: 'المقبلات',
        mains: 'الأطباق الرئيسية',
        grill: 'المشويات والبحريات',
        desserts: 'الحلويات',
        beverages: 'المشروبات',
      },
      unavailable: 'غير متوفر حالياً',
      priceOnRequest: 'حسب الطلب',
      orderReserve: 'احجز لتجربة الطبق',
    },
    gallery: {
      kicker: 'معرض الصور',
      heading: 'أجواء الصالة والأطباق',
      subtitle: 'لمحة عن قاعة الطعام الزمردية، تراس الزيتون المسائي، وتفاصيل التقديم.',
      all: 'الكل',
      categories: {
        dining_room: 'صالة الطعام',
        dishes: 'الأطباق',
        terrace: 'التراس',
        desserts: 'الحلويات',
        kitchen: 'المطبخ',
      },
    },
    reservation: {
      kicker: 'حجز الطاولات',
      heading: 'احجز طاولتك بسهولة',
      subtitle: 'سجّل طلب حجزك إلكترونياً أو تواصل معنا مباشرة عبر رقم الحجز لتأكيد طاولتك.',
      hotlineTitle: 'رقم الحجز المباشر والواتساب',
      hotlineDesc: 'للمجموعات الكبيرة أو الحجز الفوري لنفس اليوم، يسعد فريق الاستقبال بالرد عليكم مباشرة.',
      callNow: 'اتصال مباشر للحجز',
      whatsappBtn: 'حجز عبر واتساب',
      date: 'تاريخ الحجز',
      timeSlot: 'موعد الحضور',
      guests: 'عدد الضيوف',
      seatingArea: 'المكان المفضل',
      areas: {
        indoor: 'الصالة الداخلية الزمردية',
        terrace: 'تراس حديقة الزيتون',
        vip: 'طاولة خاصة (VIP)',
      },
      customerName: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      email: 'البريد الإلكتروني (اختياري)',
      notes: 'ملاحظات أو مناسبة خاصة',
      notesPlaceholder: 'مثال: عيد ميلاد، عشاء عائلي، حساسية غذائية...',
      submit: 'إرسال طلب الحجز',
      submitting: 'جاري تسجيل الحجز...',
      successTitle: 'تم استلام طلب حجز الطاولة',
      successBadge: 'الحالة: بانتظار تأكيد المطعم',
      successBody: 'تم حفظ طلبك برقم المرجع أدناه. سيتواصل معك فريق الاستقبال لتأكيد الطاولة.',
      refLabel: 'رقم مرجع الحجز',
      sendWhatsApp: 'إرسال المرجع عبر واتساب',
      newBooking: 'حجز طاولة أخرى',
      errRequired: 'يرجى إدخال الاسم الكامل ورقم الهاتف وتاريخ الحجز.',
    },
    contact: {
      kicker: 'الموقع والتواصل',
      heading: 'زورونا في المطعم',
      subtitle: 'يسعدنا استقبالكم يومياً مع خدمة صف السيارات وسهولة الوصول عبر الخريطة.',
      addressLabel: 'العنوان',
      phoneLabel: 'رقم الحجز',
      hoursLabel: 'أوقات الاستقبال',
      emailLabel: 'البريد الإلكتروني',
      directions: 'فتح الاتجاهات في خرائط جوجل',
      formTitle: 'أرسل استفساراً أو طلب فعالية خاصة',
      formName: 'الاسم الكامل',
      formEmail: 'البريد الإلكتروني',
      formPhone: 'رقم الهاتف',
      formSubject: 'الموضوع',
      formMessage: 'الرسالة',
      formSubmit: 'إرسال الرسالة',
      formSuccess: 'شكراً لتواصلك معنا. تم استلام رسالتك بنجاح.',
    },
    admin: {
      title: 'لوحة إدارة المطعم',
      signInPrompt: 'سجّل الدخول بحساب Google المصرح به لإدارة حجوزات الطاولات، قائمة الطعام والأسعار، رقم الحجز، والصور.',
      signInBtn: 'تسجيل الدخول عبر Google',
      signOut: 'تسجيل الخروج',
      accessDenied: 'هذا الحساب غير مصرح له بالدخول إلى لوحة إدارة المطعم.',
      tabs: {
        reservations: 'الحجوزات',
        menu: 'قائمة الطعام والأسعار',
        gallery: 'معرض الصور',
        settings: 'بيانات المطعم ورقم الحجز',
      },
    },
    footer: {
      reservationNumber: 'رقم الحجز',
      rights: 'جميع الحقوق محفوظة.',
      mapsNote: 'الخريطة التفاعلية عبر Google Maps Platform.',
      staffPortal: 'لوحة الإدارة',
    },
  },
  fr: {
    dir: 'ltr',
    nav: {
      menu: 'La Carte',
      story: 'Le Restaurant',
      gallery: 'Galerie',
      location: 'Accès & Contact',
      staff: 'Gestion',
      reserve: 'Réserver',
    },
    hero: {
      reservationLabel: 'Numéro de Réservation',
      callToReserve: 'Appeler pour réserver',
      ctaBook: 'Réserver une table',
      ctaMenu: 'Découvrir la carte',
      date: 'Date',
      time: 'Heure',
      guests: 'Personnes',
      area: 'Espace',
      quickSubmit: 'Demander',
    },
    story: {
      kicker: 'Notre Savoir-Faire',
      heading: 'Une cuisine méditerranéenne raffinée dans un écrin émeraude',
      hoursLabel: 'Horaires',
      phoneLabel: 'Téléphone Réservation',
      seatingLabel: 'Espaces',
      cuisineLabel: 'Cuisine',
    },
    menu: {
      kicker: 'La Carte du Chef',
      heading: 'Nos Plats Signatures',
      subtitle: 'Préparés chaque jour avec des produits frais du marché et des grillades au feu de bois.',
      all: 'Tout voir',
      categories: {
        starters: 'Entrées',
        mains: 'Plats',
        grill: 'Grill & Mer',
        desserts: 'Desserts',
        beverages: 'Boissons',
      },
      unavailable: 'Épuisé',
      priceOnRequest: 'Sur demande',
      orderReserve: 'Réserver une table',
    },
    gallery: {
      kicker: 'Atmosphère',
      heading: 'Salles & Assiettes',
      subtitle: 'Découvrez notre salon émeraude, la terrasse des oliviers et nos créations culinaires.',
      all: 'Tout',
      categories: {
        dining_room: 'Salle',
        dishes: 'Plats',
        terrace: 'Terrasse',
        desserts: 'Desserts',
        kitchen: 'Cuisine',
      },
    },
    reservation: {
      kicker: 'Réservations',
      heading: 'Réserver Votre Table',
      subtitle: 'Envoyez votre demande en ligne ou appelez directement notre ligne de réservation.',
      hotlineTitle: 'Ligne Directe de Réservation',
      hotlineDesc: 'Pour les tables de groupe ou réservations immédiates, appelez notre accueil.',
      callNow: 'Appeler maintenant',
      whatsappBtn: 'Réserver via WhatsApp',
      date: 'Date',
      timeSlot: 'Heure',
      guests: 'Convives',
      seatingArea: 'Emplacement',
      areas: {
        indoor: 'Salle Intérieure Émeraude',
        terrace: 'Terrasse des Oliviers',
        vip: 'Salon Privé VIP',
      },
      customerName: 'Nom complet',
      phone: 'Téléphone',
      email: 'E-mail (Optionnel)',
      notes: 'Demandes particulières / Occasion',
      notesPlaceholder: 'Anniversaire, allergie, chaise bébé...',
      submit: 'Confirmer la demande',
      submitting: 'Envoi...',
      successTitle: 'Demande de table enregistrée',
      successBadge: 'Statut : En attente de confirmation',
      successBody: 'Votre demande est transmise à notre équipe qui vous confirmera votre table.',
      refLabel: 'Référence',
      sendWhatsApp: 'Envoyer sur WhatsApp',
      newBooking: 'Nouvelle réservation',
      errRequired: 'Veuillez saisir votre nom, téléphone et date.',
    },
    contact: {
      kicker: 'Localisation',
      heading: 'Nous Trouver',
      subtitle: 'Ouvert tous les jours avec accueil attentif et accès facile.',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone Réservation',
      hoursLabel: 'Horaires',
      emailLabel: 'E-mail',
      directions: 'Itinéraire Google Maps',
      formTitle: 'Événements Privés & Contact',
      formName: 'Nom',
      formEmail: 'E-mail',
      formPhone: 'Téléphone',
      formSubject: 'Objet',
      formMessage: 'Message',
      formSubmit: 'Envoyer',
      formSuccess: 'Merci, votre message a bien été transmis.',
    },
    admin: {
      title: 'Portail Gestion Restaurant',
      signInPrompt: 'Connectez-vous avec un compte Google autorisé pour gérer les réservations, la carte, les photos et le numéro de réservation.',
      signInBtn: 'Connexion Google',
      signOut: 'Déconnexion',
      accessDenied: 'Compte non autorisé.',
      tabs: {
        reservations: 'Réservations',
        menu: 'La Carte & Prix',
        gallery: 'Galerie',
        settings: 'Infos & Téléphone',
      },
    },
    footer: {
      reservationNumber: 'Réservation',
      rights: 'Tous droits réservés.',
      mapsNote: 'Carte via Google Maps Platform.',
      staffPortal: 'Gestion Staff',
    },
  },
  en: {
    dir: 'ltr',
    nav: {
      menu: 'Menu',
      story: 'Our Story',
      gallery: 'Gallery',
      location: 'Location',
      staff: 'Staff Portal',
      reserve: 'Book a Table',
    },
    hero: {
      reservationLabel: 'Direct Reservation Line',
      callToReserve: 'Call to Reserve',
      ctaBook: 'Reserve a Table',
      ctaMenu: 'Explore Menu',
      date: 'Date',
      time: 'Time',
      guests: 'Guests',
      area: 'Seating',
      quickSubmit: 'Request Table',
    },
    story: {
      kicker: 'Culinary Philosophy',
      heading: 'Balanced Mediterranean flavors in an intimate emerald dining room',
      hoursLabel: 'Opening Hours',
      phoneLabel: 'Reservation Number',
      seatingLabel: 'Dining Spaces',
      cuisineLabel: 'Cuisine',
    },
    menu: {
      kicker: 'Curated Kitchen',
      heading: 'Signature Menu',
      subtitle: 'Prepared daily with fresh market ingredients and wood-fired embers. Fully editable from the Staff Portal.',
      all: 'All Dishes',
      categories: {
        starters: 'Starters',
        mains: 'Main Courses',
        grill: 'Grill & Seafood',
        desserts: 'Desserts',
        beverages: 'Beverages',
      },
      unavailable: 'Sold Out',
      priceOnRequest: 'On Request',
      orderReserve: 'Reserve for This Dish',
    },
    gallery: {
      kicker: 'Visual Portfolio',
      heading: 'Dining Room & Dishes',
      subtitle: 'Inside our emerald salon, lantern-lit olive courtyard terrace, and seasonal plating.',
      all: 'All',
      categories: {
        dining_room: 'Dining Room',
        dishes: 'Dishes',
        terrace: 'Terrace',
        desserts: 'Desserts',
        kitchen: 'Kitchen',
      },
    },
    reservation: {
      kicker: 'Table Reservations',
      heading: 'Reserve Your Table',
      subtitle: 'Submit your table request online or call our reservation hotline directly.',
      hotlineTitle: 'Direct Reservation & WhatsApp Line',
      hotlineDesc: 'For large parties or same-day seating, call our reception desk directly.',
      callNow: 'Call Reservation Line',
      whatsappBtn: 'Reserve via WhatsApp',
      date: 'Reservation Date',
      timeSlot: 'Seating Time',
      guests: 'Number of Guests',
      seatingArea: 'Preferred Area',
      areas: {
        indoor: 'Emerald Indoor Salon',
        terrace: 'Olive Courtyard Terrace',
        vip: 'Private VIP Table',
      },
      customerName: 'Full Name',
      phone: 'Phone Number',
      email: 'Email (Optional)',
      notes: 'Special Requests / Occasion',
      notesPlaceholder: 'Birthday, anniversary, dietary preferences...',
      submit: 'Submit Table Request',
      submitting: 'Submitting...',
      successTitle: 'Table Request Received',
      successBadge: 'Status: Pending Restaurant Confirmation',
      successBody: 'Your request has been saved under the reference below. Our host team will confirm shortly.',
      refLabel: 'Reservation Reference',
      sendWhatsApp: 'Send Reference on WhatsApp',
      newBooking: 'Book Another Table',
      errRequired: 'Please enter your name, phone number, and reservation date.',
    },
    contact: {
      kicker: 'Location & Contact',
      heading: 'Visit the Restaurant',
      subtitle: 'Open daily with attentive hospitality and convenient directions.',
      addressLabel: 'Address',
      phoneLabel: 'Reservation Phone',
      hoursLabel: 'Opening Hours',
      emailLabel: 'Email',
      directions: 'Directions in Google Maps',
      formTitle: 'Private Dining & Inquiries',
      formName: 'Your Name',
      formEmail: 'Email',
      formPhone: 'Phone',
      formSubject: 'Subject',
      formMessage: 'Message',
      formSubmit: 'Send Message',
      formSuccess: 'Thank you. Your inquiry has been received.',
    },
    admin: {
      title: 'Restaurant Staff Management',
      signInPrompt: 'Sign in with an authorized Google account to manage table reservations, menu prices, reservation phone number, and gallery.',
      signInBtn: 'Sign in with Google',
      signOut: 'Sign Out',
      accessDenied: 'This Google account is not authorized for restaurant management.',
      tabs: {
        reservations: 'Reservations',
        menu: 'Menu & Prices',
        gallery: 'Gallery',
        settings: 'Info & Hotline',
      },
    },
    footer: {
      reservationNumber: 'Reservation Line',
      rights: 'All rights reserved.',
      mapsNote: 'Interactive map powered by Google Maps Platform.',
      staffPortal: 'Staff Portal',
    },
  },
};
