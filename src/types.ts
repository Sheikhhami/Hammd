export interface Destination {
  id: string;
  name: string;
  category: "Peaks" | "Lakes" | "Meadows" | "Towns";
  tagline: string;
  description: string;
  imageUrl: string;
  badge?: string;
  stats?: string;
  features?: string[];
}

export interface Package {
  id: string;
  name: string;
  duration: string;
  price: number;
  rating: number;
  imageUrl: string;
  badge?: string;
  category: "Family Tours" | "Honeymoon" | "Adventure & Trekking" | "Short Getaways";
  tags: string[];
  days: {
    day: number;
    title: string;
    description: string;
  }[];
}

export interface Booking {
  id: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  travelerName: string;
  travelerEmail: string;
  travelerPhone: string;
  departureDate: string;
  numberOfTravelers: number;
  addons: {
    id: string;
    name: string;
    price: number;
  }[];
  totalPrice: number;
  status: "Confirmed" | "Pending" | "Cancelled";
  bookingDate: string;
  notes?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  packageId?: string;
  packageName: string;
  travelerName: string;
  rating: number;
  comment: string;
  reviewDate: string;
}

export interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

