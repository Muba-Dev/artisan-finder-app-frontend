export type Role = "CUSTOMER" | "ARTISAN" | "ADMIN";

export type BookingStatus = "PENDING" | "ACCEPTED" | "COMPLETED" | "CANCELLED";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string | null;
  role: Role;
  createdAt?: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string | null;
}

export interface ArtisanProfile {
  id: string;
  userId: string;
  user: Pick<User, "id" | "name" | "phone" | "email" | "avatarUrl">;
  categoryId: string;
  category: Category;
  bio: string;
  yearsOfExperience: number;
  hourlyRate: number;
  city: string;
  state: string;
  isVerified: boolean;
  rating: number;
  bookings?: Booking[];
}

export interface Booking {
  id: string;
  customerId: string;
  customer?: Pick<User, "id" | "name" | "phone" | "email" | "avatarUrl">;
  artisanId: string;
  artisan?: ArtisanProfile;
  bookingDate: string;
  jobDetails: string;
  status: BookingStatus;
  totalAmount: number;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
