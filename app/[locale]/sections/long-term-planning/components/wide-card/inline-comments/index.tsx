'use client'

import { type FC } from 'react'
import { useTranslations } from 'next-intl'
import styles from './styles.module.css'
import Comment from '@/assets/comment.svg'
import Placeholder from '@/assets/placeholder-2.svg'
import Image from 'next/image'
import More from '@/assets/more.svg'
import Tick from '@/assets/tick.svg'

const InlineComments: FC = () => {
	const t = useTranslations('longTermPlanning')

	return (
		<div className={styles.inline__comments}>
			<div className={styles.icon__container}>
				<Comment />
			</div>

			<span className={styles.heading}>{t('collectFeedback')}</span>

			<span className={styles.paragraph}>
				{t('collectFeedbackDesc')}{' '}
				<span className={styles.comment__mark}>
					{t('withInlineComments')}
					<CommentPopUp />
				</span>
			</span>
			<Placeholder />
		</div>
	)
}

const CommentPopUp: FC = () => {
	const t = useTranslations('longTermPlanning')

	return (
		<div className={styles.comment__popup}>
			<div className={styles.comment__container}>
				<div className={styles.comment__top__container}>
					<div className={styles.img__container}>
						<Image src='/user-8.png' alt='' width={16} height={16} />
					</div>
					<span className={styles.username}>julian</span>
					<span className={styles.time}>{t('justNow')}</span>
					<span className={styles.controls}>
						<button className={styles.button}>
							<More />
						</button>
						<button className={styles.button}>
							<Tick />
						</button>
					</span>
				</div>

				<span className={styles.user__comment}>{t('soundsGood')}</span>
			</div>
			<div className={styles.seperator} />

			<div className={styles.reply__container}>
				<div className={styles.reply__user__img__container}>
					<Image src='/user-9.jpg' alt='' width={14} height={14} />
				</div>

				<span className={styles.reply__user}>{t('reply')}</span>
			</div>
		</div>
	)
}

export default InlineComments
