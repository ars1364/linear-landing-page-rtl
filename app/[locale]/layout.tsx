import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { locales, isRtlLocale, type Locale } from '@/i18n/request'
import '../globals.css'

export const metadata: Metadata = {
	title: 'Linear App - Landing Page Clone',
	description: 'Plan and build your product with Linear',
}

type Props = {
	children: React.ReactNode
	params: { locale: string }
}

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
	const { locale } = params

	if (!locales.includes(locale as Locale)) {
		notFound()
	}

	const messages = await getMessages()
	const isRtl = isRtlLocale(locale as Locale)
	const dir = isRtl ? 'rtl' : 'ltr'

	return (
		<html lang={locale} dir={dir}>
			<body className={isRtl ? 'rtl' : 'ltr'}>
				<NextIntlClientProvider messages={messages}>
					<Header />
					{children}
					<Footer />
				</NextIntlClientProvider>
			</body>
		</html>
	)
}
