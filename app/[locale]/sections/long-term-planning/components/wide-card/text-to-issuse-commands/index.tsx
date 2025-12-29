'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'
import Convert from '@/assets/convert.svg'
import Placeholder from '@/assets/placeholder-1.svg'

const TextToIssueCommands: FC = () => {
	const t = useTranslations('longTermPlanning')

	return (
		<div className={styles.test__to__issue__commands}>
			<div className={styles.icon__container}>
				<Convert />
			</div>
			<div className={styles.heading}>{t('convertToIssues')}</div>

			<div className={styles.description}>
				{t('convertToIssuesDesc')}
			</div>
			<div className='mb-6'></div>
			<Placeholder />
		</div>
	)
}

export default TextToIssueCommands
