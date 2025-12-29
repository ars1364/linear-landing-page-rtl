'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'
import Image from 'next/image'
import { Plus } from 'lucide-react'

const CarouselCard: FC = () => {
	const t = useTranslations('collaborate')

	return (
		<div className={styles.card}>
			<div className={styles.img__container}>
				<div className={styles.img__wrapper}>
					<Image src='/collaborate-img1.avif' alt='' width={336} height={469} />
				</div>
			</div>

			<div className={styles.content__container}>
				<div className={styles.card__heading__container}>
					<h3>{t('gitTitle')}</h3>
					<p>{t('gitDescription')}</p>
				</div>

				<button className={styles.icon__button}>
					<Plus />
				</button>
			</div>
		</div>
	)
}

export default CarouselCard
