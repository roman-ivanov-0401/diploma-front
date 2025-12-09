'use client';

import { ReactNode } from 'react';

import styles from './page.module.scss';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import { Button, Card, Flex, Image } from 'antd';

import PodsWebp from './pods.webp';
import PrinterJpg from './printer.jpg';
import { ShopOutlined } from '@ant-design/icons';
import { useAuthStore } from '../auth/model/store';
import { useRouter } from 'next/navigation';

function Page(): ReactNode {
	const token = useAuthStore((state) => state.accessToken);
	const router = useRouter();

	return (
		<div className={styles['page']}>
			<div className={`${styles['blob']} ${styles['blob1']}`} />
			<div className={`${styles['blob']} ${styles['blob2']}`} />
			<div className={`${styles['blob']} ${styles['blob3']}`} />
			<div className={`${styles['blob']} ${styles['blob4']}`} />
			<div className={`${styles['blob']} ${styles['blob5']}`} />
			<Flex
				style={{ height: 500, marginBottom: 300 }}
				vertical
				align="center"
				justify="end"
			>
				<Title
					level={1}
					className={styles['main-title-top']}
				>
					PrintCraft
				</Title>
				<Title
					className={styles['main-title']}
					level={1}
				>
					услуги 3D-печати и кастомизации устройств
				</Title>
				<Button
					className={styles['order-button']}
					icon={<ShopOutlined />}
					shape="round"
					onClick={() => router.push('/my-order')}
				>
					Сделать заказ
				</Button>
			</Flex>
			<Flex
				gap={60}
				vertical
				style={{ padding: '16px 0' }}
			>
				<Card
					rootClassName={styles['left-card']}
					classNames={{ body: styles['left-card__body'] }}
				>
					<Flex gap={16}>
						<Image
							src={PrinterJpg.src}
							alt="printer"
							preview={false}
							wrapperClassName={styles['left-card__image-wrapper']}
						/>
						<Flex
							vertical
							style={{ padding: '8px 8px 8px 0' }}
						>
							<Title level={2}>3D-печать</Title>
							<Text>
								3D‑печать — это технология, при которой специальный принтер создает объемный объект,
								послойно накладывая материал по цифровой 3D‑модели. В отличие от классического
								производства, где деталь вытачивают или льют в форму, здесь материал как бы
								«наращивается», что позволяет делать очень сложные по геометрии вещи. С помощью
								3D‑печати можно быстро получать прототипы изделий, уникальные детали и корпуса под
								конкретные задачи. Эта технология уже активно используется в промышленности, медицине,
								архитектуре, образовании и для бытовых нужд — от запчастей до декоративных фигурок.
							</Text>
						</Flex>
					</Flex>
				</Card>
				<Card
					rootClassName={styles['right-card']}
					classNames={{ body: styles['right-card__body'] }}
				>
					<Flex gap={16}>
						<Image
							src={PodsWebp.src}
							preview={false}
							alt="pods"
							wrapperClassName={styles['right-card__image-wrapper']}
						/>
						<Flex
							vertical
							style={{ padding: '8px 8px 8px 0' }}
						>
							<Title level={2}>Кастомизация устройств</Title>
							<Text>
								Кастомизация устройств — это творческое изменение внешнего вида или отдельных элементов
								гаджетов, чтобы сделать их более личными и уникальными. Она может включать смену
								корпусов и панелей, нанесение рисунков, использование наклеек и чехлов, замену подсветки
								или декоративных деталей. Наушники можно превратить в яркий аксессуар с помощью
								раскраски, декоративных элементов или уникальных насадок, а ноутбук — изменить с помощью
								виниловых наклеек, росписи или необычного оформления корпуса. Такая персонализация не
								только выделяет устройство из множества похожих моделей, но и позволяет подчеркнуть
								вкусы, увлечения и стиль владельца.
							</Text>
						</Flex>
					</Flex>
				</Card>
			</Flex>
		</div>
	);
}

export default Page;
