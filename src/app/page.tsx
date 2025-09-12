import { redirect } from 'next/navigation';
import { defaultLocale } from '@/lib/i18n';

/**
 * Root page redirect to default locale
 * @description Redirects users from root path to default locale path
 * @returns Never - Always redirects
 */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}