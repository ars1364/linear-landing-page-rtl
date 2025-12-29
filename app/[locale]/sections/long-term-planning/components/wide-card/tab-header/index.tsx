'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import TabToggleButton from '../tab-toggle-button'
import styles from './styles.module.css'

export type TabHeaders = {
	id: string
	titleKey: string
}

type Props = {
	tabHeaders: TabHeaders[]
	currentTab: string
	changeTab: (id: string) => void
}

const TabHeader: FC<Props> = ({ tabHeaders, changeTab, currentTab }) => {
	const t = useTranslations('longTermPlanning')

	return (
		<div className={styles.tab__header}>
			<h3 className={styles.heading}>{t('tabs.heading')}</h3>

			<div className={styles.toggle__header}>
				{tabHeaders.map(({ id, titleKey }) => (
					<TabToggleButton
						key={id}
						isActive={currentTab === id}
						title={t(`tabs.${titleKey}`)}
						handleClick={() => changeTab(id)}
					/>
				))}
			</div>
		</div>
	)
}

export default TabHeader
