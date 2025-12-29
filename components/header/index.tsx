'use client'

import { type FC } from 'react'
import Logo from '@/assets/logo.svg'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu } from 'lucide-react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'

const Header: FC = () => {
	const t = useTranslations('header')
	const pathname = usePathname()
	const router = useRouter()

	// Extract current locale from pathname
	const pathSegments = pathname.split('/')
	const currentLocale = pathSegments[1] || 'fa'

	const switchLocale = (newLocale: string) => {
		// Get the path without the locale prefix
		const pathWithoutLocale = pathSegments.slice(2).join('/')
		const newPath = `/${newLocale}${pathWithoutLocale ? '/' + pathWithoutLocale : ''}`
		router.push(newPath)
	}

	return (
		<div className={styles.header}>
			<div className={styles.header__blur__mask}></div>
			<div className={styles.header__overlay}></div>
			<header className={styles.header__wrapper}>
				<nav className={styles.header__root}>
					<div className='relative'>
						<ul className={styles.header__list}>
							<li className={cn(styles.header__logo, styles.header__item)}>
								<Link href={`/${currentLocale}`} className={styles.header__logo__link}>
									<Logo />
								</Link>
							</li>

							<li className={cn(styles.hide__mobile, styles.header__trigger)}>
								<Link className={styles.header__link} href='#'>
									{t('features')}
								</Link>
							</li>

							<li className={cn(styles.hide__laptop, styles.header__item)}>
								<Link className={styles.header__link} href='#'>
									{t('method')}
								</Link>
							</li>

							<li className={cn(styles.hide__laptop, styles.header__item)}>
								<Link className={styles.header__link} href='#'>
									{t('customers')}
								</Link>
							</li>

							<li className={cn(styles.hide__tablet, styles.header__item)}>
								<Link className={styles.header__link} href='#'>
									{t('changelog')}
								</Link>
							</li>

							<li className={cn(styles.hide__mobile, styles.header__item)}>
								<Link className={styles.header__link} href='#'>
									{t('pricing')}
								</Link>
							</li>

							<li className={cn(styles.hide__mobile, styles.header__trigger)}>
								<Link className={styles.header__link} href='#'>
									{t('company')}
								</Link>
							</li>

							<li className={cn(styles.hide__tablet, styles.header__item)}>
								<Link className={styles.header__link} href='#'>
									{t('contact')}
								</Link>
							</li>

							{/* Language Switcher */}
							<li className={cn(styles.header__item, 'hidden sm:flex items-center gap-1')}>
								<button
									onClick={() => switchLocale('en')}
									className={cn(
										styles.header__link,
										'!px-2 !text-xs cursor-pointer hover:text-white transition-colors',
										currentLocale === 'en' ? 'text-white' : 'text-[hsla(0,0%,100%,0.5)]'
									)}>
									EN
								</button>
								<span className='text-[var(--color-text-quaternary)]'>|</span>
								<button
									onClick={() => switchLocale('fa')}
									className={cn(
										styles.header__link,
										'!px-2 !text-xs cursor-pointer hover:text-white transition-colors',
										currentLocale === 'fa' ? 'text-white' : 'text-[hsla(0,0%,100%,0.5)]'
									)}>
									فا
								</button>
							</li>

							<li
								className={cn(
									styles.header__item,
									styles.header__button,
									styles.header__login,
								)}>
								<Link
									className={cn(styles.header__link, styles.button__login)}
									href='#'>
									{t('login')} <kbd className={styles.header__kbd}> L </kbd>
								</Link>
							</li>

							<li
								className={cn(
									styles.header__item,
									styles.header__button,
									styles.header__signup,
								)}>
								<Link
									className={cn(styles.header__link, styles.button__signup)}
									href='#'>
									{t('signup')}
								</Link>
							</li>

							<li
								className={cn(
									styles.header__item,
									styles.header__button,
									styles.header__menu,
								)}>
								<button>
									<Menu />
								</button>
							</li>
						</ul>
					</div>
				</nav>
			</header>
		</div>
	)
}

export default Header
