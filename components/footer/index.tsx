'use client'

import { type FC } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FaXTwitter } from 'react-icons/fa6'
import { FaGithub, FaSlack, FaYoutube } from 'react-icons/fa'
import Logo from './logo.svg'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'

type FooterLinkItem = {
	key: string
	link: string
}

type FooterSectionData = {
	titleKey: string
	items: FooterLinkItem[]
}

const footerSectionsData: FooterSectionData[] = [
	{
		titleKey: 'features.title',
		items: [
			{ key: 'features.integrations', link: '#' },
			{ key: 'features.pricing', link: '#' },
			{ key: 'features.changelog', link: '#' },
			{ key: 'features.docs', link: '#' },
			{ key: 'features.linearMethod', link: '#' },
			{ key: 'features.download', link: '#' },
		],
	},
	{
		titleKey: 'company.title',
		items: [
			{ key: 'company.aboutUs', link: '#' },
			{ key: 'company.blog', link: '#' },
			{ key: 'company.careers', link: '#' },
			{ key: 'company.customers', link: '#' },
			{ key: 'company.brand', link: '#' },
		],
	},
	{
		titleKey: 'resources.title',
		items: [
			{ key: 'resources.startupProgram', link: '#' },
			{ key: 'resources.community', link: '#' },
			{ key: 'resources.contact', link: '#' },
			{ key: 'resources.dpa', link: '#' },
			{ key: 'resources.privacyPolicy', link: '#' },
			{ key: 'resources.termsOfService', link: '#' },
			{ key: 'resources.reportVulnerability', link: '#' },
		],
	},
	{
		titleKey: 'developers.title',
		items: [
			{ key: 'developers.api', link: '#' },
			{ key: 'developers.status', link: '#' },
			{ key: 'developers.github', link: '#' },
			{ key: 'developers.readme', link: '#' },
		],
	},
]

const FooterSection: FC<{ section: FooterSectionData }> = ({ section }) => {
	const t = useTranslations('footer.sections')

	return (
		<div className={styles.footer__section}>
			<h3 className={styles.footer__section__title}>{t(section.titleKey)}</h3>
			<ul className={styles.footer__section__list}>
				{section.items.map((item, idx) => (
					<li key={idx} className={styles.item}>
						<Link href={item.link}>{t(item.key)}</Link>
					</li>
				))}
			</ul>
		</div>
	)
}

const Footer: FC = () => {
	const t = useTranslations('footer')
	const pathname = usePathname()
	const currentLocale = pathname.split('/')[1] || 'fa'

	return (
		<footer className={styles.container}>
			<div className={styles.inner__container}>
				<div className={styles.left__container}>
					<Link className={styles.logo__link} href={`/${currentLocale}`}>
						<span className={styles.logo}>
							<Logo />
						</span>
						<span>{t('brand')}</span>
						<span className={styles.hide__mobile}>{t('tagline')}</span>
					</Link>

					<div className={styles.social__icons}>
						<Link href='#'>
							<FaXTwitter />
						</Link>
						<Link href='#'>
							<FaGithub />
						</Link>

						<Link href='#'>
							<FaSlack />
						</Link>

						<Link href='#'>
							<FaYoutube />
						</Link>
					</div>
				</div>

				{footerSectionsData.map((section, idx) => (
					<FooterSection key={idx} section={section} />
				))}
			</div>
		</footer>
	)
}

export default Footer
