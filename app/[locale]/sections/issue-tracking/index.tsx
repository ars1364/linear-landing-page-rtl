'use client'

import { type FC } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import SectionHeading from '@/components/sectionHeading'
import {
	BentoGrid,
	BentoGridFeatureLookupWrapper,
	BentoGridSeperator,
	BentoGridTopLayer,
	BentoGridWideCardWrapper,
} from '@/components/bento-grid'
import styles from './styles.module.css'
import BentoCardLeft from '@/components/bento-grid/components/bento-grid-card-left'
import BentoGridCardRight from '@/components/bento-grid/components/bento-grid-card-right'
import FirstCard from './components/first-card'
import SecondCard from './components/second-card'
import WideCard from './components/wide-card'
import BentoGridFeatureLookUpCard from '@/components/bento-grid/components/bento-grid-feature-lookup-card'
import LayoutWrapper from '@/components/layout-wrapper'

const IssueTracking: FC = () => {
	const t = useTranslations('issueTracking')

	const featureLookup = [
		{ id: 'feature-1', title: t('features.workflows.title'), description: t('features.workflows.description') },
		{ id: 'feature-2', title: t('features.views.title'), description: t('features.views.description') },
		{ id: 'feature-3', title: t('features.filters.title'), description: t('features.filters.description') },
		{ id: 'feature-4', title: t('features.slas.title'), description: t('features.slas.description') },
	]

	return (
		<section className={styles.issue__tracking}>
			<LayoutWrapper>
				<div className={styles.heading__container}>
					<div className={styles.heading__inner__container}>
						<SectionHeading
							heading={t('heading')}
							badgeText={t('badge')}
							badgeStyle='bg-[#D4B144] border-none'
						/>

						<div>
							<p>
								<span>{t('highlightText')}</span> {t('description')}
							</p>
						</div>
					</div>
				</div>
			</LayoutWrapper>

			<div className={styles.hero__img__wrapper}>
				<Image
					src='/issue-tracking-hero.png'
					alt=''
					width={3200}
					height={1620}
				/>
			</div>

			<LayoutWrapper>
				<BentoGrid>
					<BentoGridTopLayer>
						<BentoCardLeft
							title={t('cycleTitle')}
							description={t('cycleDescription')}>
							<FirstCard />
						</BentoCardLeft>
						<BentoGridCardRight
							title={t('triageTitle')}
							description={t('triageDescription')}>
							<SecondCard />
						</BentoGridCardRight>
					</BentoGridTopLayer>

					<BentoGridWideCardWrapper>
						<WideCard />
					</BentoGridWideCardWrapper>

					<BentoGridSeperator />

					<BentoGridFeatureLookupWrapper>
						{featureLookup.map((feature) => (
							<BentoGridFeatureLookUpCard
								key={feature.id}
								{...feature}
							/>
						))}
					</BentoGridFeatureLookupWrapper>
				</BentoGrid>
			</LayoutWrapper>
		</section>
	)
}

export default IssueTracking
