import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  REAL_SALON_GALLERY,
  SALON_INFO,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/salonData';
import { type PaletteId } from '../components/PaletteSwitcher';

export interface CmsGalleryItem {
  id: string;
  title: string;
  category: string;
  group: 'coiffure' | 'salon';
  priceHint: string;
  image: string;
  note: string;
}

export interface CmsHourRow {
  days: string;
  time: string;
  open: boolean;
}

export interface CmsEssential {
  title: string;
  detail: string;
}

export interface CmsSalonInfo {
  name: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  phoneRaw: string;
  vat: string;
  salonkeeUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  mapsUrl: string;
  supplierUrl: string;
  featuredReelUrl: string;
  teamIntroReelUrl: string;
  teamPhoto: string;
  teamBio: string;
  rating: string;
  reviewCount: number;
  fiveStarCount: number;
  hours: CmsHourRow[];
  essentials: CmsEssential[];
}

export interface CmsAnnouncement {
  enabled: boolean;
  text: string;
}

export interface SalonCmsData {
  salonInfo: CmsSalonInfo;
  gallery: CmsGalleryItem[];
  serviceCategories: ServiceCategory[];
  announcement: CmsAnnouncement;
  palette: PaletteId;
  adminPin: string;
}

const STORAGE_KEY = 'le_salon_by_doriana_cms_v3';

const DEFAULT_GALLERY: CmsGalleryItem[] = [
  ...REAL_SALON_GALLERY.slice(0, 7).map((item) => ({
    ...item,
    group: 'coiffure' as const,
  })),
  {
    id: 'real-cover-card',
    title: 'Les Miroirs en Arche',
    category: 'Le Salon · Baudour',
    group: 'salon',
    priceHint: '60 Rue Chêne Hayette',
    image: 'images/real/real-cover.jpg',
    note: 'Notre écrin rose lumineux avec 3 grands miroirs en arche.',
  },
  ...REAL_SALON_GALLERY.slice(7).map((item) => ({
    ...item,
    group: 'salon' as const,
  })),
];

export const DEFAULT_CMS_DATA: SalonCmsData = {
  salonInfo: {
    name: SALON_INFO.name,
    tagline: SALON_INFO.tagline,
    addressLine1: SALON_INFO.addressLine1,
    addressLine2: SALON_INFO.addressLine2,
    phoneDisplay: SALON_INFO.phoneDisplay,
    phoneRaw: SALON_INFO.phoneRaw,
    vat: SALON_INFO.vat,
    salonkeeUrl: SALON_INFO.salonkeeUrl,
    instagramHandle: SALON_INFO.instagramHandle,
    instagramUrl: SALON_INFO.instagramUrl,
    facebookUrl: SALON_INFO.facebookUrl,
    mapsUrl: SALON_INFO.mapsUrl,
    supplierUrl: SALON_INFO.supplierUrl,
    featuredReelUrl: SALON_INFO.featuredReelUrl,
    teamIntroReelUrl: SALON_INFO.teamIntroReelUrl,
    teamPhoto: SALON_INFO.teamPhoto,
    teamBio: SALON_INFO.teamBio,
    rating: SALON_INFO.rating,
    reviewCount: SALON_INFO.reviewCount,
    fiveStarCount: SALON_INFO.fiveStarCount,
    hours: SALON_INFO.hours.map((h) => ({ ...h })),
    essentials: SALON_INFO.essentials.map((e) => ({ ...e })),
  },
  gallery: DEFAULT_GALLERY,
  serviceCategories: SERVICE_CATEGORIES.map((c) => ({
    ...c,
    items: c.items.map((it) => ({ ...it })),
  })),
  announcement: {
    enabled: false,
    text: '✨ Nouveaux créneaux Lissage Ybera Paris disponibles cette semaine — Réservez sur Salonkee !',
  },
  palette: 'noir-rose',
  adminPin: '2026',
};

/** Compress uploaded mobile photo to crisp 1080px JPEG so localStorage handles many photos effortlessly */
export function compressImageFile(file: File, maxDim = 1080, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture impossible'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Image invalide'));
      img.onload = () => {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

interface SalonCmsContextValue {
  data: SalonCmsData;
  updateData: (updater: (prev: SalonCmsData) => SalonCmsData) => void;
  setPalette: (palette: PaletteId) => void;
  addGalleryPhoto: (item: Omit<CmsGalleryItem, 'id'>) => void;
  removeGalleryPhoto: (id: string) => void;
  moveGalleryPhoto: (id: string, dir: -1 | 1) => void;
  resetDefaults: () => void;
  importJson: (jsonText: string) => boolean;
}

const SalonCmsContext = createContext<SalonCmsContextValue | null>(null);

function loadInitialCms(): SalonCmsData {
  if (typeof window === 'undefined') return DEFAULT_CMS_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CMS_DATA;
    const parsed = JSON.parse(raw) as Partial<SalonCmsData>;
    return {
      ...DEFAULT_CMS_DATA,
      ...parsed,
      salonInfo: { ...DEFAULT_CMS_DATA.salonInfo, ...(parsed.salonInfo ?? {}) },
      announcement: { ...DEFAULT_CMS_DATA.announcement, ...(parsed.announcement ?? {}) },
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : DEFAULT_CMS_DATA.gallery,
      serviceCategories:
        Array.isArray(parsed.serviceCategories) && parsed.serviceCategories.length > 0
          ? parsed.serviceCategories
          : DEFAULT_CMS_DATA.serviceCategories,
    };
  } catch {
    return DEFAULT_CMS_DATA;
  }
}

export const SalonCmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SalonCmsData>(loadInitialCms);

  useEffect(() => {
    document.documentElement.dataset.palette = data.palette;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota warning cleanly
    }
  }, [data]);

  const updateData = (updater: (prev: SalonCmsData) => SalonCmsData) => {
    setData((prev) => updater(prev));
  };

  const setPalette = (palette: PaletteId) => {
    setData((prev) => ({ ...prev, palette }));
  };

  const addGalleryPhoto = (item: Omit<CmsGalleryItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      gallery: [{ ...item, id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }, ...prev.gallery],
    }));
  };

  const removeGalleryPhoto = (id: string) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((p) => p.id !== id),
    }));
  };

  const moveGalleryPhoto = (id: string, dir: -1 | 1) => {
    setData((prev) => {
      const idx = prev.gallery.findIndex((p) => p.id === id);
      if (idx === -1) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.gallery.length) return prev;
      const next = [...prev.gallery];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return { ...prev, gallery: next };
    });
  };

  const resetDefaults = () => {
    setData(DEFAULT_CMS_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
  };

  const importJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SalonCmsData>;
      if (!parsed.salonInfo) return false;
      setData({
        ...DEFAULT_CMS_DATA,
        ...parsed,
        salonInfo: { ...DEFAULT_CMS_DATA.salonInfo, ...parsed.salonInfo },
        announcement: { ...DEFAULT_CMS_DATA.announcement, ...(parsed.announcement ?? {}) },
      });
      return true;
    } catch {
      return false;
    }
  };

  return (
    <SalonCmsContext.Provider
      value={{
        data,
        updateData,
        setPalette,
        addGalleryPhoto,
        removeGalleryPhoto,
        moveGalleryPhoto,
        resetDefaults,
        importJson,
      }}
    >
      {children}
    </SalonCmsContext.Provider>
  );
};

export function useSalonCms(): SalonCmsContextValue {
  const ctx = useContext(SalonCmsContext);
  if (!ctx) throw new Error('useSalonCms must be used within SalonCmsProvider');
  return ctx;
}
