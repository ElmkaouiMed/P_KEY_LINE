export type Locale = "en" | "fr" | "ar";

export interface Car {
  id: string;
  name: string;
  pricePerDay: number;
  description: string;
  image: string;
}

export interface Content {
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  aboutName: string;
  aboutTitle: string;
  aboutText: string;
  aboutImage: string;
  aboutYears: string;
}

export interface Review {
  id: string;
  name: string;
  text: string;
}

export interface Settings {
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  mapSrc: string;
  reviewNotes: string;
}

export interface SheetData {
  cars: Car[];
  content: Content;
  reviews: Review[];
  settings: Settings;
}
