export type UserRole = 'customer' | 'provider' | 'admin';

export type ServiceCategory =
  | 'cleaning'
  | 'plumbing'
  | 'electrical'
  | 'ac'
  | 'doctor'
  | 'tutoring';

export type BookingStatus =
  | 'Requested'
  | 'Accepted'
  | 'On the way'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export type VerificationStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  city: string;
  providerId?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorArea: string;
  rating: number;
  date: string;
  comment: string;
  commentUr: string;
  serviceTitle: string;
}

export interface Provider {
  id: string;
  name: string;
  nameUr: string;
  category: ServiceCategory;
  specialty: string;
  specialtyUr: string;
  city: 'Lahore' | 'Karachi' | 'Islamabad' | 'Rawalpindi' | 'Multan';
  area: string;
  pricePkr: number;
  visitFeePkr: number;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  experienceYears: number;
  verified: boolean;
  verificationStatus: VerificationStatus;
  cnicMasked: string;
  photoUrl?: string;
  showcaseImageUrl: string;
  bio: string;
  bioUr: string;
  highlights: string[];
  highlightsUr: string[];
  reviews: Review[];
}

export interface BookingTimelineStep {
  status: Exclude<BookingStatus, 'Cancelled'>;
  timestamp?: string;
  completed: boolean;
}

export interface Booking {
  id: string;
  trackingNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  providerId: string;
  providerName: string;
  providerCategory: ServiceCategory;
  serviceTitle: string;
  city: string;
  area: string;
  address: string;
  date: string;
  timeSlot: '9:00 AM' | '11:00 AM' | '2:00 PM' | '5:00 PM';
  notes: string;
  pricePkr: number;
  status: BookingStatus;
  createdAt: string;
  timeline: BookingTimelineStep[];
}

export interface PublicTrackingInfo {
  trackingNumber: string;
  serviceTitle: string;
  category: ServiceCategory;
  status: BookingStatus;
  providerName: string;
  city: string;
  scheduledDate: string;
  timeSlot: string;
  timeline: BookingTimelineStep[];
}
