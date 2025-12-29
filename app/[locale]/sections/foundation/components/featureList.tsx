'use client'

import type { FC, ReactNode } from 'react'
import Secure from '@/assets/secure.svg'
import Complaints from '@/assets/complaints.svg'
import Support from '@/assets/support.svg'
import Control from '@/assets/control.svg'
import styles from '../styles.module.css'
import { useTranslations } from 'next-intl'

const FeatureList: FC = () => {
	const t = useTranslations('foundation.features')

	return (
		<div className={styles.feature__list}>
			<FeatureCard title={t('sso')}>
				<Secure />
			</FeatureCard>
			<FeatureCard title={t('soc2')}>
				<Complaints />
			</FeatureCard>
			<FeatureCard title={t('multiRegion')}>
				<Support />
			</FeatureCard>
			<FeatureCard title={t('adminControls')}>
				<Control />
			</FeatureCard>
		</div>
	)
}

type Props = {
	children: ReactNode
	title: string
}

const FeatureCard: FC<Props> = ({ title, children }) => {
	return (
		<div className={styles.feature__card}>
			{children}
			<span className={styles.feature__card__title}>{title}</span>
		</div>
	)
}

export default FeatureList
