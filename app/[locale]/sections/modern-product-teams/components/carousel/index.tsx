'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'
import CarouselCard from '../carousel-card'

const carouselCards = [
	{ id: 'modern-carousel-card-1', img: '/product-development.jpeg', titleKey: 'card1Title' },
	{ id: 'modern-carousel-card-2', img: '/fast-moving.avif', titleKey: 'card2Title' },
	{ id: 'modern-carousel-card-3', img: '/perfection.avif', titleKey: 'card3Title' },
]

const Carousel: FC = () => {
	const t = useTranslations('modernProductTeams')

	return (
		<div>
			<div className={styles.carousel__container}>
				<div className={styles.carousel__inner__container}>
					{carouselCards.map((card) => (
						<CarouselCard key={card.id} id={card.id} img={card.img} title={t(card.titleKey)} />
					))}
				</div>
			</div>
		</div>
	)
}

export default Carousel
