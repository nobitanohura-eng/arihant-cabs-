import { Vehicle } from './types';

export const LOGO_URL = "https://res.cloudinary.com/dwf8i4pmn/image/upload/v1766749269/Gemini_Generated_Image_bd075obd075obd07_ilatb0.png";

export const HERO_IMAGE_URL = "/images/hero-luxury-dusk.jpg?v=uhd2";

export const FLEET_IMAGE_MAP: Record<string, string> = {
  baleno: '/images/maruti-baleno.jpg',
  dzire: '/images/swift-dzire.jpg',
  ertiga: '/images/maruti-ertiga.jpg',
  innova: '/images/toyota-innova-crysta.jpg',
  scorpio: '/images/mahindra-scorpio-n.jpg',
  traveller: '/images/force-traveller.jpg',
};

/**
 * Resolves the accurate local vehicle photo for Arihant Cabs' 6 fleet models
 * when Supabase still holds legacy placeholder Unsplash URLs.
 */
export function resolveVehicleImage(vehicle: Pick<Vehicle, 'name' | 'image_url'>): string {
  const lowerName = vehicle.name.toLowerCase();
  const isLegacyUnsplash = !vehicle.image_url || vehicle.image_url.includes('images.unsplash.com');

  if (isLegacyUnsplash) {
    for (const [key, localPath] of Object.entries(FLEET_IMAGE_MAP)) {
      if (lowerName.includes(key)) {
        return localPath;
      }
    }
  }

  return vehicle.image_url || FLEET_IMAGE_MAP.innova;
}

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    name: 'Maruti Suzuki Baleno',
    seats: 5,
    ac: true,
    price_per_km: 11,
    image_url: '/images/maruti-baleno.jpg',
    status: 'available',
    description: 'Premium hatchback for urban luxury. Perfect for small families and smooth city cruises in Giridih.'
  },
  {
    id: 'v2',
    name: 'Swift Dzire (Sedan)',
    seats: 5,
    ac: true,
    price_per_km: 12,
    image_url: '/images/swift-dzire.jpg',
    status: 'available',
    description: 'The standard for reliable inter-city travel. Comfortable seating with massive boot space for luggage.'
  },
  {
    id: 'v3',
    name: 'Maruti Suzuki Ertiga',
    seats: 7,
    ac: true,
    price_per_km: 16,
    image_url: '/images/maruti-ertiga.jpg',
    status: 'available',
    description: 'The ultimate family MPV. Spacious 7-seater with dual AC, ideal for group trips to Ranchi or Dhanbad.'
  },
  {
    id: 'v4',
    name: 'Toyota Innova Crysta',
    seats: 7,
    ac: true,
    price_per_km: 22,
    image_url: '/images/toyota-innova-crysta.jpg',
    status: 'available',
    description: 'Gold standard of luxury travel. Captain seats and unmatched highway stability for elite travelers.'
  },
  {
    id: 'v5',
    name: 'Mahindra Scorpio-N',
    seats: 7,
    ac: true,
    price_per_km: 19,
    image_url: '/images/mahindra-scorpio-n.jpg',
    status: 'available',
    description: 'Rugged luxury for Jharkhand roads. Ideal for temple yatras and long highway runs across the state.'
  },
  {
    id: 'v6',
    name: 'Force Traveller Luxury',
    seats: 17,
    ac: true,
    price_per_km: 28,
    image_url: '/images/force-traveller.jpg',
    status: 'available',
    description: 'Spacious coach for weddings and pilgrimages. High roof and premium seating for large families.'
  }
];

export const CONTACT_INFO = {
  phone: "+91 7979852978",
  phone2: "+91 7970807245",
  whatsapp: "917979852978",
  instagram: "https://instagram.com/arihantcabs",
  upi: "arihantcabs@upi",
  location: "Savera Cinema, Barmasia, Giridih, Jharkhand – 815301",
  owner: "Pawan Kumar Dubey"
};
