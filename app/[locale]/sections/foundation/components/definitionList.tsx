'use client'

import { type FC } from 'react'
import styles from '../styles.module.css'
import { useTranslations } from 'next-intl'

const DefinitionList: FC = () => {
	const t = useTranslations('foundation')

	const items = [
		{ id: 'sync', titleKey: 'syncEngine.title', descKey: 'syncEngine.description' },
		{ id: 'security', titleKey: 'security.title', descKey: 'security.description' },
		{ id: 'scale', titleKey: 'scale.title', descKey: 'scale.description' },
	]

	return (
		<dl className={styles.list}>
			{items.map(({ id, titleKey, descKey }) => (
				<div key={id} className={styles.list__item}>
					<dt className={styles.item__label}>{t(titleKey)}</dt>
					<dd className={styles.item__value}>{t(descKey)}</dd>
				</div>
			))}
		</dl>
	)
}

export default DefinitionList
