import { cache } from "react";
import type { Car, Content, Review, Settings, SheetData } from "@/types";

function parseSheetData(raw: unknown): SheetData | null {
  if (!raw || typeof raw !== "object") return null;
  const d = raw as Record<string, unknown>;
  try {
    return {
      cars: (d.cars as Car[]) ?? [],
      content: d.content as Content ?? getFallbackContent(),
      reviews: (d.reviews as Review[]) ?? [],
      settings: d.settings as Settings ?? getFallbackSettings(),
    };
  } catch {
    return null;
  }
}

export const fetchSheetData = cache(async (): Promise<SheetData> => {
  try {
    const url = process.env.SHEETS_URL;
    if (!url) throw new Error("No SHEETS_URL");
    const res = await fetch(url, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();
    const data = parseSheetData(raw);
    if (!data) throw new Error("Invalid data");
    return data;
  } catch {
    return {
      cars: getFallbackCars(),
      content: getFallbackContent(),
      reviews: getFallbackReviews(),
      settings: getFallbackSettings(),
    };
  }
});

export const fetchCars = cache(async (): Promise<Car[]> => {
  const data = await fetchSheetData();
  return data.cars;
});

export const fetchContent = cache(async (): Promise<Content> => {
  const data = await fetchSheetData();
  return data.content;
});

export const fetchReviews = cache(async (): Promise<Review[]> => {
  const data = await fetchSheetData();
  return data.reviews;
});

export const fetchSettings = cache(async (): Promise<Settings> => {
  const data = await fetchSheetData();
  return data.settings;
});

function getFallbackCars(): Car[] {
  return [
    { id: "1", name: "Toyota Yaris", pricePerDay: 120, description: "Compact and fuel-efficient — perfect for city driving.", image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&q=85" },
    { id: "2", name: "Honda Civic", pricePerDay: 160, description: "Reliable sedan with a smooth ride and modern features.", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=85" },
    { id: "3", name: "Nissan Altima", pricePerDay: 180, description: "Spacious midsize sedan, ideal for business trips.", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=85" },
    { id: "4", name: "Toyota Fortuner", pricePerDay: 280, description: "Rugged SUV for family adventures and off-road exploring.", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=85" },
    { id: "5", name: "Mercedes C-Class", pricePerDay: 350, description: "Luxury sedan with premium comfort and style.", image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&q=85" },
  ];
}

function getFallbackContent(): Content {
  return {
    heroTitle: "Need a car? I've got you covered.",
    heroSubtitle: "Hassle-free car rental in Dubai. Pick your car, send a message, and drive away.",
    heroCta: "View Available Cars",
    aboutName: "Ahmed Al Kamali",
    aboutTitle: "Owner, Keyline Rentals",
    aboutText: "With over 12 years in the Dubai car rental industry, I started Keyline to offer something simpler — fair prices, no hidden fees, and a personal touch. Every car is checked by me before it goes out. When you message, you're talking to the person who runs the business.",
    aboutImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=85",
    aboutYears: "12+ years serving Dubai",
  };
}

function getFallbackReviews(): Review[] {
  return [
    { id: "1", name: "Mona S.", text: "Best car rental experience in Dubai. No waiting, no paperwork drama. The car was spotless." },
    { id: "2", name: "Rashed A.", text: "Booked a car for a week. Price was exactly what was quoted — no surprises. Will definitely use again." },
    { id: "3", name: "Clara D.", text: "Ahmed made the whole process so easy. Sent a WhatsApp and had the car within the hour." },
  ];
}

function getFallbackSettings(): Settings {
  return {
    whatsapp: "+971501234567",
    phone: "+971 4 123 4567",
    email: "info@keyline-rentals.com",
    address: "Al Khaleej Road, Deira, Dubai, UAE",
    hours: "Sat–Thu 8:00–22:00, Fri 14:00–21:00",
    mapSrc: "https://www.google.com/maps?q=25.2769,55.3208&output=embed",
    reviewNotes: "See what guests say about us",
  };
}
