'use client'

import { type FC } from 'react'
import SectionHeading from '@/components/sectionHeading'
import DefinitionList from './components/definitionList'
import FeatureList from './components/featureList'
import UnderTheHood from '@/assets/underToHood.svg'
import styles from './styles.module.css'
import LayoutWrapper from '@/components/layout-wrapper'
import { useTranslations } from 'next-intl'

const Foundation: FC = () => {
	const t = useTranslations('foundation')

	return (
		<section className={styles.foundation}>
			<LayoutWrapper>
				<div className={styles.inner__container}>
					<div className={styles.heading__container}>
						<SectionHeading
							badgeText={t('badge')}
							heading={t('heading')}
						/>

						<p>{t('description')}</p>
					</div>

					<div className={styles.list__container}>
						<div className={styles.seperator} />

						<DefinitionList />
					</div>

					<div className={styles.feature__list__container}>
						<div className={styles.seperator} />
						<FeatureList />
					</div>
				</div>

				<div className={styles.under__the__hood}>
					<UnderTheHood />
				</div>
			</LayoutWrapper>
		</section>
	)
}

export default Foundation
