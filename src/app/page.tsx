import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default async function RootPage() {
  const headersList = await headers();
  const acceptLanguage = headersList.get('accept-language') || '';
  
  // Simple language detection from accept-language header
  const preferredLocale = acceptLanguage.toLowerCase().includes('es') ? 'es' : 'en';
  
  redirect(`/${preferredLocale}`);
}
