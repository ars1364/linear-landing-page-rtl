'use client'

import { type FC } from 'react'
import styles from './styles.module.css'
import Link from 'next/link'
import LayoutWrapper from '@/components/layout-wrapper'
import { useTranslations } from 'next-intl'

const PreFooter: FC = () => {
	const t = useTranslations('prefooter')

	return (
		<section className={styles.prefooter}>
			<LayoutWrapper>
				<div className={styles.grid__container}>
					<div className=''>
						<h3 className={styles.heading}>
							{t('line1')}
							<br />
							{t('line2')}
						</h3>
					</div>

					<div className={styles.links__outter__container}>
						<div className={styles.links__inner__container}>
							<Link className={styles.get__started__link} href='/'>
								{t('getStarted')}
							</Link>
							<Link className={styles.talk__to__sales} href='/'>
								{t('talkToSales')}
							</Link>
						</div>
					</div>
				</div>
			</LayoutWrapper>
		</section>
	)
}

export default PreFooter
