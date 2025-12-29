'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'
import LayoutWrapper from '@/components/layout-wrapper'
import SectionHeading from '@/components/sectionHeading'
import Link from 'next/link'
import Image from 'next/image'
import {
	BentoGrid,
	BentoGridFeatureLookupWrapper,
	BentoGridSeperator,
	BentoGridTopLayer,
	BentoGridWideCardWrapper,
} from '@/components/bento-grid'
import BentoCardLeft from '@/components/bento-grid/components/bento-grid-card-left'
import BentoGridCardRight from '@/components/bento-grid/components/bento-grid-card-right'
import BentoGridFeatureLookUpCard from '@/components/bento-grid/components/bento-grid-feature-lookup-card'
import FirstCard from './components/first-card'
import SecondCard from './components/second-card'
import WideCard from './components/wide-card'

const LongTermPlanning: FC = () => {
	const t = useTranslations('longTermPlanning')

	const featureLookup = [
		{ id: 'feature-1', title: t('features.initiatives.title'), description: t('features.initiatives.description') },
		{ id: 'feature-2', title: t('features.crossTeam.title'), description: t('features.crossTeam.description') },
		{ id: 'feature-3', title: t('features.milestones.title'), description: t('features.milestones.description') },
		{ id: 'feature-4', title: t('features.insights.title'), description: t('features.insights.description') },
	]

	return (
		<section className={styles.long__term__planning}>
			<LayoutWrapper>
				<div className={styles.heading__container}>
					<div className={styles.heading__inner__container}>
						<Link href='/'>
							<SectionHeading
								heading={t('heading')}
								badgeText={t('badge')}
								badgeStyle='bg-[#68CC58] border-none'
							/>
						</Link>
					</div>
					<div className={styles.description__container}>
						<p>
							<span>{t('highlightText')}</span>{' '}
							{t('description')}
						</p>
					</div>
				</div>
			</LayoutWrapper>

			<div className={styles.hero__img__wrapper}>
				<Image src='/roadmap.png' alt='' width={3200} height={1620} />
			</div>

			<LayoutWrapper>
				<BentoGrid>
					<BentoGridTopLayer>
						<BentoCardLeft
							title={t('projectTitle')}
							description={t('projectDescription')}>
							<FirstCard />
						</BentoCardLeft>
						<BentoGridCardRight
							title={t('updatesTitle')}
							description={t('updatesDescription')}>
							<SecondCard />
						</BentoGridCardRight>
					</BentoGridTopLayer>

					<div className='h-6'></div>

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

export default LongTermPlanning
