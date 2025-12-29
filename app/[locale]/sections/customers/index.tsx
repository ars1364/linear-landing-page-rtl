'use client'

import { type FC } from 'react'
import styles from './styles.module.css'
import LayoutWrapper from '@/components/layout-wrapper'
import CustomerList from './components/customer-list'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import CustomerMarquee from './components/customer-marquee'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

const Customers: FC = () => {
	const t = useTranslations('customers')
	const params = useParams()
	const isRtl = params.locale === 'fa'

	return (
		<section className={styles.customers}>
			<LayoutWrapper>
				<p className={styles.description__large__screen}>
					<span className={styles.highlight}>
						{t('headingDesktop')}
					</span>
					<br />
					{t('subheadingDesktop')}
				</p>

				<p className={styles.description__small__screen}>
					{t('headingMobile')}
				</p>

				<div className={styles.customer__list__container}>
					<CustomerList />

					<div className={styles.link__container}>
						<Link href='/' className={styles.link}>
							<span className={styles.link__text}>{t('meetCustomers')}</span>
							{isRtl ? <ChevronLeft /> : <ChevronRight />}
						</Link>
					</div>
				</div>
			</LayoutWrapper>
			<div className={styles.customer__marquee__container}>
				<CustomerMarquee />
			</div>
		</section>
	)
}

export default Customers
