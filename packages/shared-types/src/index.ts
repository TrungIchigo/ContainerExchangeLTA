// User and Authentication Types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  companyName?: string;
  kycStatus: KycStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type KycStatus = 'pending' | 'approved' | 'rejected' | 'not_started';

export interface AuthSession {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
}

// Container Types
export interface Container {
  id: string;
  containerNumber: string;
  containerType: ContainerType;
  size: ContainerSize;
  condition: ContainerCondition;
  location: Location;
  ownerId: string;
  isAvailable: boolean;
  dailyRate: number;
  currency: string;
  description?: string;
  images: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type ContainerType = 'dry' | 'refrigerated' | 'open_top' | 'flat_rack' | 'tank';
export type ContainerSize = '20ft' | '40ft' | '40ft_hc' | '45ft';
export type ContainerCondition = 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';

// Location Types
export interface Location {
  id: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  latitude?: number;
  longitude?: number;
}

// Listing Types
export interface ContainerListing {
  id: string;
  containerId: string;
  container: Container;
  title: string;
  description: string;
  pricePerDay: number;
  currency: string;
  availableFrom: Date;
  availableTo?: Date;
  minRentalDays: number;
  maxRentalDays?: number;
  status: ListingStatus;
  createdAt: Date;
  updatedAt: Date;
}

export type ListingStatus = 'active' | 'inactive' | 'rented' | 'maintenance';

// Transaction Types
export interface ContainerRequest {
  id: string;
  listingId: string;
  listing: ContainerListing;
  requesterId: string;
  requester: User;
  startDate: Date;
  endDate: Date;
  totalAmount: number;
  currency: string;
  status: RequestStatus;
  message?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'cancelled' | 'completed';

export interface Transaction {
  id: string;
  requestId: string;
  request: ContainerRequest;
  paymentMethod: PaymentMethod;
  amount: number;
  currency: string;
  status: TransactionStatus;
  paymentIntentId?: string;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type PaymentMethod = 'stripe' | 'bank_transfer' | 'escrow';
export type TransactionStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface CreateListingForm {
  containerId: string;
  title: string;
  description: string;
  pricePerDay: number;
  availableFrom: string;
  availableTo?: string;
  minRentalDays: number;
  maxRentalDays?: number;
}

export interface CreateRequestForm {
  listingId: string;
  startDate: string;
  endDate: string;
  message?: string;
}

// Search and Filter Types
export interface SearchFilters {
  location?: string;
  containerType?: ContainerType[];
  containerSize?: ContainerSize[];
  priceMin?: number;
  priceMax?: number;
  availableFrom?: string;
  availableTo?: string;
}

export interface SortOptions {
  field: 'price' | 'location' | 'createdAt' | 'rating';
  direction: 'asc' | 'desc';
}