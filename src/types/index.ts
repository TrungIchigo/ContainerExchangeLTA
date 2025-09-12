// User and Authentication Types
export interface User {
  id: string;
  email: string;
  fullName?: string;
  companyName?: string;
  phone?: string;
  kycStatus: 'pending' | 'approved' | 'rejected' | 'requires_documents';
  userType: 'buyer' | 'seller' | 'both';
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  contactPerson?: string;
  phone?: string;
  phoneNumber?: string;
  address?: string;
  businessAddress?: string;
  businessLicense?: string;
  taxId?: string;
  taxCode?: string;
  kycStatus: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  initialized: boolean;
}

// Container and Listing Types
export interface ContainerListing {
  id: string;
  sellerId: string;
  containerNumber: string;
  containerType: string;
  size: '20ft' | '40ft' | '45ft';
  condition: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
  location: string;
  price: number;
  currency: 'USD' | 'VND';
  description?: string;
  images: string[];
  status: 'active' | 'sold' | 'reserved' | 'inactive';
  createdAt: string;
  updatedAt: string;
  seller?: User;
}

export interface CreateListingData {
  containerNumber: string;
  containerType: string;
  size: '20ft' | '40ft' | '45ft';
  condition: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
  location: string;
  price: number;
  currency: 'USD' | 'VND';
  description?: string;
  images: string[];
}

// Transaction Types
export interface Transaction {
  id: string;
  listingId: string;
  buyerId: string;
  sellerId: string;
  amount: number;
  currency: 'USD' | 'VND';
  status: 'pending' | 'escrow_funded' | 'completed' | 'cancelled' | 'disputed';
  escrowReference?: string;
  createdAt: string;
  updatedAt: string;
  listing?: ContainerListing;
  buyer?: User;
  seller?: User;
}

export interface CreateTransactionData {
  listingId: string;
  amount: number;
  currency: 'USD' | 'VND';
}

// Search and Filter Types
export interface SearchFilters {
  containerType?: string;
  size?: '20ft' | '40ft' | '45ft';
  condition?: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  currency?: 'USD' | 'VND';
  status?: 'active' | 'sold' | 'reserved' | 'inactive';
}

export interface SearchParams {
  query?: string;
  filters?: SearchFilters;
  sortBy?: 'price' | 'created_at' | 'updated_at';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  success: boolean;
  message?: string;
  error?: string;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  companyName?: string;
  phone?: string;
  userType: 'buyer' | 'seller' | 'both';
}

export interface ProfileUpdateData {
  fullName?: string;
  companyName?: string;
  phone?: string;
  userType?: 'buyer' | 'seller' | 'both';
}

// KYC Types
export interface KycDocument {
  id: string;
  userId: string;
  documentType: 'passport' | 'national_id' | 'business_license' | 'tax_certificate';
  documentUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  uploadedAt: string;
  reviewedAt?: string;
}

export interface KycSubmissionData {
  documentType: 'passport' | 'national_id' | 'business_license' | 'tax_certificate';
  documentFile: File;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'transaction' | 'kyc' | 'listing' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

// Component Props Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface PageProps {
  params: { [key: string]: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// Utility Types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export type SortDirection = 'asc' | 'desc';

export type Currency = 'USD' | 'VND';

export type ContainerSize = '20ft' | '40ft' | '45ft';

export type ContainerCondition = 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';

export type UserType = 'buyer' | 'seller' | 'both';

export type KycStatus = 'pending' | 'approved' | 'rejected' | 'requires_documents';

export type ListingStatus = 'active' | 'sold' | 'reserved' | 'inactive';

export type TransactionStatus = 'pending' | 'escrow_funded' | 'completed' | 'cancelled' | 'disputed';