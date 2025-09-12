// apps/web/src/i18n.ts
import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// Danh sách ngôn ngữ hỗ trợ và ngôn ngữ mặc định
export const locales = ['en', 'vi'] as const;
export const defaultLocale = 'vi';

export default getRequestConfig(async ({ locale }) => {
  const effectiveLocale = locale ?? defaultLocale;

  // Nếu locale không hợp lệ => trả về 404 (hoặc có thể redirect về default tùy yêu cầu)
  if (!locales.includes(effectiveLocale as typeof locales[number])) {
    notFound();
  }

  // Chú ý: đường dẫn import tuỳ thuộc nơi đặt file messages
  const messages = (await import(`../messages/${effectiveLocale}.json`)).default;

  // Trả về cả locale và messages để khớp kiểu RequestConfig của next-intl
  return {
    locale: effectiveLocale,
    messages
  };
});
