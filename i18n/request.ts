import { getRequestConfig } from 'next-intl/server'

export const locales = ['en', 'fa'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'fa'

export const localeNames: Record<Locale, string> = {
	en: 'English',
	fa: 'فارسی',
}

export const rtlLocales: Locale[] = ['fa']

export function isRtlLocale(locale: Locale): boolean {
	return rtlLocales.includes(locale)
}

export default getRequestConfig(async ({ requestLocale }) => {
	let locale = await requestLocale

	// Ensure locale is valid
	if (!locale || !locales.includes(locale as Locale)) {
		locale = defaultLocale
	}

	return {
		locale,
		messages: (await import(`../messages/${locale}.json`)).default,
	}
})
