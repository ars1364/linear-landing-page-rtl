'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'

const SectionHeading: FC = () => {
	const t = useTranslations('modernProductTeams')

	return (
		<div className={styles.top__container}>
			<div className={styles.heading}>
				<h2>{t('heading')}</h2>
			</div>

			<div className={styles.description}>
				<p>{t('description')}</p>
			</div>
		</div>
	)
}

export default SectionHeading
