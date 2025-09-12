// Supported locales
export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];

// Default locale
export const defaultLocale: Locale = 'vi';

/**
 * Gets dictionary for specified locale
 * @description Loads translation dictionary for the given locale
 * @param locale Locale to load dictionary for
 * @returns Promise resolving to dictionary object
 */
export async function getDictionary(locale: Locale) {
  try {
    const dictionary = await import(`../locales/${locale}/common.json`);
    return dictionary.default;
  } catch (error) {
    console.error(`Failed to load dictionary for locale: ${locale}`, error);
    // Fallback to default locale
    if (locale !== defaultLocale) {
      return getDictionary(defaultLocale);
    }
    throw error;
  }
}

/**
 * Validates if locale is supported
 * @description Checks if the provided locale is in the supported locales list
 * @param locale Locale to validate
 * @returns True if locale is supported
 */
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

/**
 * Gets locale from pathname
 * @description Extracts locale from URL pathname
 * @param pathname URL pathname
 * @returns Extracted locale or default locale
 */
export function getLocaleFromPathname(pathname: string): Locale {
  const segments = pathname.split('/');
  const potentialLocale = segments[1];
  
  if (isValidLocale(potentialLocale)) {
    return potentialLocale;
  }
  
  return defaultLocale;
}

/**
 * Removes locale from pathname
 * @description Strips locale prefix from pathname
 * @param pathname URL pathname
 * @returns Pathname without locale prefix
 */
export function removeLocaleFromPathname(pathname: string): string {
  const segments = pathname.split('/');
  const potentialLocale = segments[1];
  
  if (isValidLocale(potentialLocale)) {
    return '/' + segments.slice(2).join('/');
  }
  
  return pathname;
}

/**
 * Adds locale to pathname
 * @description Adds locale prefix to pathname
 * @param pathname URL pathname
 * @param locale Locale to add
 * @returns Pathname with locale prefix
 */
export function addLocaleToPathname(pathname: string, locale: Locale): string {
  const cleanPathname = removeLocaleFromPathname(pathname);
  return `/${locale}${cleanPathname === '/' ? '' : cleanPathname}`;
}

/**
 * Gets browser locale
 * @description Detects user's preferred locale from browser
 * @returns Detected locale or default locale
 */
export function getBrowserLocale(): Locale {
  if (typeof window === 'undefined') {
    return defaultLocale;
  }
  
  const browserLocale = navigator.language.split('-')[0];
  
  if (isValidLocale(browserLocale)) {
    return browserLocale;
  }
  
  return defaultLocale;
}

/**
 * Translation helper type
 */
export type Dictionary = {
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    confirm: string;
    save: string;
    delete: string;
    edit: string;
    create: string;
    update: string;
    search: string;
    filter: string;
    sort: string;
    next: string;
    previous: string;
    page: string;
    of: string;
    showing: string;
    results: string;
    noResults: string;
    selectAll: string;
    clearAll: string;
  };
  navigation: {
    home: string;
    listings: string;
    transactions: string;
    profile: string;
    dashboard: string;
    admin: string;
    login: string;
    register: string;
    logout: string;
  };
  auth: {
    login: string;
    register: string;
    logout: string;
    email: string;
    password: string;
    confirmPassword: string;
    fullName: string;
    companyName: string;
    phone: string;
    userType: string;
    buyer: string;
    seller: string;
    both: string;
    forgotPassword: string;
    resetPassword: string;
    loginSuccess: string;
    registerSuccess: string;
    logoutSuccess: string;
    invalidCredentials: string;
    emailRequired: string;
    passwordRequired: string;
    passwordMismatch: string;
  };
  listings: {
    title: string;
    createListing: string;
    editListing: string;
    containerNumber: string;
    containerType: string;
    size: string;
    condition: string;
    location: string;
    price: string;
    currency: string;
    description: string;
    images: string;
    status: string;
    active: string;
    sold: string;
    reserved: string;
    inactive: string;
    new: string;
    cargoWorthy: string;
    windWaterTight: string;
    asIs: string;
    '20ft': string;
    '40ft': string;
    '45ft': string;
  };
  transactions: {
    title: string;
    amount: string;
    status: string;
    pending: string;
    escrowFunded: string;
    completed: string;
    cancelled: string;
    disputed: string;
    buyer: string;
    seller: string;
    createdAt: string;
    updatedAt: string;
  };
  profile: {
    title: string;
    personalInfo: string;
    businessInfo: string;
    kycStatus: string;
    kycPending: string;
    kycApproved: string;
    kycRejected: string;
    kycRequiresDocuments: string;
    uploadDocuments: string;
    updateProfile: string;
  };
  errors: {
    generic: string;
    networkError: string;
    unauthorized: string;
    forbidden: string;
    notFound: string;
    validationError: string;
    serverError: string;
  };
};