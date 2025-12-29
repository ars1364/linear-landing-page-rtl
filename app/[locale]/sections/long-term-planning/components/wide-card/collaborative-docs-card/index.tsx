'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import People from '@/assets/people.svg'
import Placeholder from '@/assets/placeholder-1.svg'
import styles from './styles.module.css'

const CollaborativeDocsCard: FC = () => {
	const t = useTranslations('longTermPlanning')

	return (
		<div className={styles.collaborative__docs}>
			<div className={styles.icons__container}>
				<People />
			</div>
			<span className={styles.heading}>
				<span className={styles.editor__remote__selection}>
					{' '}
					{t('collaborateOn')}
				</span>
				<span className={styles.remote__selection__cursor}>
					<span className={styles.editor__remote__label}>
						<span className={styles.editor__remote__name}>Zoe</span>
					</span>
				</span>
				{'    '}
				{t('ideas')}
			</span>

			<span className={styles.paragraph}>
				{t('collaborateDesc')}
				<span className={styles.remote__cursor}>
					<span className={styles.remote__label}>
						<span className={styles.remote__name}> quinn </span>
					</span>
				</span>
				{' '}<span className={styles.hightlight}>**</span>{t('addStyle')}
				<span className={styles.hightlight}>**</span> {' '}
				<span className={styles.hightlight}>##</span>
				{t('andStructure')}
			</span>
			<Placeholder />
		</div>
	)
}

export default CollaborativeDocsCard
